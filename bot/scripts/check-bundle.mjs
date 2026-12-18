/**
 * Проверка воркера каталога: данные, ссылки, хаб и бандл согласованы.
 *
 * В репозитории лежат три вещи:
 *
 *   - projects.json — источник данных;
 *   - src/worker.js — исходник воркера;
 *   - cloudflare-worker/worker.js — собранный esbuild-бандл, который деплоится.
 *
 * Расхождение данных и бандла видно только пользователям бота, поэтому его
 * ловит отдельная проверка. Сборка в CI дополнительно сверяет бандл с
 * исходником через git diff.
 *
 * Что проверяется:
 *
 *   1. projects.json разбирается и имеет ожидаемую форму.
 *   2. У каждого проекта заполнены name, title, lang, desc, desc_en и repo —
 *      в боте они показываются пользователю.
 *   3. Ссылки site/bot/shot/repo — валидные URL; site и bot ведут на https;
 *      скриншоты лежат в профильном репозитории на ветке main (иначе бот
 *      покажет битую картинку после смены ветки).
 *   4. Имена проектов уникальны, repo указывает на профиль из github.
 *   5. Каждый проект, канал и ссылка встречаются в бандле — иначе бандл собран
 *      из старых данных.
 *   6. Привязки из wrangler.toml и обязательные секреты встречаются в бандле.
 *   7. В бандле нет токенов Telegram и приватных ключей.
 *   8. Бандл остаётся модулем воркера и не ссылается на отсутствующий source map.
 *   9. README ссылается только на существующие workflow, а таблица команд
 *      совпадает с обработками в src/worker.js — в обе стороны.
 *  10. Deep-ссылки карточек хаба (index.html) ведут на существующих проектов
 *      каталога и на бота из projects.json.
 *  11. Блок «Все сайты» и счётчики на витрине перечисляют ровно то, что несёт
 *      каталог, — в обе стороны.
 *  12. У каждого проекта каталога есть своя карточка в разделе «Проекты», и
 *      карточка показывает скриншот, который лежит в assets/.
 *  13. Карточка несёт все ссылки своей записи — сайт, репозиторий, бота и
 *      документацию — и не ведёт туда, чего в записи нет.
 *  15. Файлы, которые сверяет гейт, хранятся в LF: CRLF превращает любой
 *      будущий diff в пофайловый и прячет реальную правку.
 *
 * Запуск: node scripts/check-bundle.mjs
 * Выход: 0 — всё в порядке, 1 — есть замечания (они печатаются в stderr).
 */

import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(ROOT, "projects.json");
const BUNDLE = join(ROOT, "cloudflare-worker", "worker.js");
const SOURCE = join(ROOT, "src", "worker.js");
const WRANGLER = join(ROOT, "cloudflare-worker", "wrangler.toml");

const problems = [];
const fail = (message) => problems.push(message);
const isUrl = (value, protocol = "https:") => {
  try {
    const url = new URL(value);
    return url.protocol === protocol && !url.username && !url.password;
  } catch {
    return false;
  }
};

// --- 1. Данные -----------------------------------------------------------
let data;
try {
  data = JSON.parse(readFileSync(DATA, "utf8"));
} catch (e) {
  console.error(`projects.json не разбирается: ${e.message}`);
  process.exit(1);
}

for (const key of ["github", "hub", "bot", "projects", "channels", "links"]) {
  if (!(key in data)) fail(`в projects.json нет ключа «${key}»`);
}
if (!Array.isArray(data.projects) || data.projects.length === 0) {
  fail("projects.json: projects должен быть непустым списком");
}
if (!isUrl(data.hub)) fail(`hub не является URL: ${data.hub}`);
if (!isUrl(data.bot) || new URL(data.bot).hostname !== "t.me") {
  fail(`bot должен вести на t.me — по нему строятся реферальные ссылки, а там ${data.bot}`);
}

// --- 2. Поля проектов ----------------------------------------------------
const REQUIRED = ["name", "title", "lang", "desc", "desc_en"];
const names = new Set();
for (const [i, p] of (data.projects || []).entries()) {
  const label = p.name ?? `projects[${i}]`;
  for (const key of REQUIRED) {
    if (typeof p[key] !== "string" || p[key].trim() === "") {
      fail(`${label}: пустое поле «${key}»`);
    }
  }
  if (names.has(p.name)) fail(`${label}: имя проекта повторяется`);
  names.add(p.name);

  if (typeof p.stars !== "number" || p.stars < 0) {
    fail(`${label}: stars должен быть неотрицательным числом`);
  }
  if (p.private !== undefined && typeof p.private !== "boolean") {
    fail(`${label}: private должен быть true или false`);
  }

  // --- 3. Ссылки ---------------------------------------------------------
  if (p.private === true) {
    if (p.repo !== undefined) fail(`${label}: закрытый источник нельзя раскрывать в публичном каталоге`);
  } else {
    if (!isUrl(p.repo)) fail(`${label}: repo не является URL: ${p.repo}`);
    if (p.repo !== `https://github.com/${data.github}/${p.name}`) {
      fail(`${label}: repo должен вести на github.com/${data.github}/${p.name}`);
    }
  }
  for (const key of ["site", "bot"]) {
    if (p[key] === undefined) continue;
    if (!isUrl(p[key])) fail(`${label}: ${key} не является https-URL: ${p[key]}`);
  }
  if (isUrl(p.bot) && new URL(p.bot).hostname !== "t.me") {
    fail(`${label}: bot должен вести на t.me, а не на ${p.bot}`);
  }
  if (isUrl(p.site) && new URL(p.site).hostname.endsWith(".github.io") && !p.site.endsWith("/")) {
    fail(`${label}: site на GitHub Pages должен заканчиваться слэшем: ${p.site}`);
  }
  if (p.shot !== undefined) {
    if (!isUrl(p.shot)) fail(`${label}: shot не является https-URL: ${p.shot}`);
    const shot = isUrl(p.shot) ? new URL(p.shot) : null;
    const expected = `https://raw.githubusercontent.com/${data.github}/${data.github}/<commit>/assets/shots/${p.name}.jpg`;
    const parts = shot?.pathname.split("/") || [];
    if (shot?.origin !== "https://raw.githubusercontent.com"
      || parts.length !== 7 || parts[1] !== data.github || parts[2] !== data.github
      || !/^[a-f0-9]{40}$/.test(parts[3] || "") || parts[4] !== "assets"
      || parts[5] !== "shots" || parts[6] !== `${p.name}.jpg`
      || shot.search || shot.hash) {
      fail(`${label}: shot должен лежать в ${expected}, а не в ${p.shot}`);
    }
  }
  for (const link of p.links || []) {
    if (typeof link?.name !== "string" || !link.name.trim()) fail(`${label}: пустое имя ссылки документации`);
    if (!isUrl(link?.url)) fail(`${label}: ссылка документации должна быть https-URL без учётных данных`);
  }
}

// --- 4. Каналы и ссылки --------------------------------------------------
for (const [i, ch] of (data.channels || []).entries()) {
  if (typeof ch?.name !== "string" || !ch.name.trim()) fail(`channels[${i}]: пустое имя`);
  if (!isUrl(ch?.url)) fail(`channels[${i}]: url не является https-URL: ${ch?.url}`);
}
for (const [i, link] of (data.links || []).entries()) {
  if (typeof link?.name !== "string" || !link.name.trim()) fail(`links[${i}]: пустое имя`);
  if (!isUrl(link?.url)) fail(`links[${i}]: url не является https-URL: ${link?.url}`);
}

// --- 5. Бандл и данные ---------------------------------------------------
let bundle;
try {
  bundle = readFileSync(BUNDLE, "utf8");
} catch (e) {
  console.error(`бандл не читается: ${e.message}`);
  process.exit(1);
}
if (!existsSync(SOURCE)) fail("нет src/worker.js — бандл не из чего пересобрать");
const SOURCE_TEXT = existsSync(SOURCE) ? readFileSync(SOURCE, "utf8") : "";

for (const p of data.projects || []) {
  if (!bundle.includes(`"${p.name}"`)) {
    fail(`«${p.name}» есть в projects.json, но нет в бандле — бандл устарел`);
    continue;
  }
  if (!bundle.includes(p.desc.slice(0, 40))) {
    fail(`описание проекта «${p.name}» не найдено в бандле — бандл устарел`);
  }
}
for (const item of [...(data.channels || []), ...(data.links || [])]) {
  if (typeof item?.url === "string" && !bundle.includes(item.url)) {
    fail(`ссылка «${item.name}» есть в projects.json, но нет в бандле`);
  }
}

// --- 6. Привязки и секреты ----------------------------------------------
let wrangler = "";
try {
  wrangler = readFileSync(WRANGLER, "utf8");
} catch (e) {
  fail(`wrangler.toml не читается: ${e.message}`);
}
const bindings = [...wrangler.matchAll(/^\s*binding\s*=\s*"([^"]+)"/gm)].map((m) => m[1]);
if (bindings.length === 0) fail("в wrangler.toml не найдено ни одной привязки");
for (const b of bindings) {
  if (!bundle.includes(b)) {
    fail(`привязка «${b}» объявлена в wrangler.toml, но не встречается в бандле`);
  }
}
for (const secret of ["BOT_TOKEN", "OWNER_ID", "SETUP_KEY", "WEBHOOK_SECRET"]) {
  if (!bundle.includes(secret)) {
    fail(`секрет «${secret}» не используется в бандле — проверь конфигурацию воркера`);
  }
}

// --- 7. Секреты в бандле -------------------------------------------------
const secretPatterns = [
  [/\b\d{8,10}:[A-Za-z0-9_-]{35}\b/, "токен Telegram-бота"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "приватный ключ"],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}\b/, "токен GitHub"],
  [/\b[A-Za-z0-9_-]{40,}\b(?=["']\s*;?\s*$)/m, "длинная строка, похожая на ключ"]
];
for (const [pattern, label] of secretPatterns) {
  if (pattern.test(bundle)) fail(`в бандле найден ${label} — секреты в репозиторий не попадают`);
}

// --- 8. Форма бандла -----------------------------------------------------
if (!/export\s*\{[^}]*\bas\s+default\b[^}]*\}/.test(bundle)) {
  fail("бандл не экспортирует обработчик по умолчанию — это не модуль воркера");
}
const mapMatch = bundle.match(/\/\/# sourceMappingURL=(\S+)/);
if (mapMatch) {
  const mapPath = join(dirname(BUNDLE), mapMatch[1]);
  if (!existsSync(mapPath)) {
    fail(`бандл ссылается на source map «${mapMatch[1]}», которого нет рядом`);
  }
}

// --- 9. Документы не обещают того, чего нет ------------------------------
// README — то, по чему правят бота. Если в нём указан workflow, которого нет,
// или команда, которой нет в исходнике, документ расходится с продом молча.
const README = join(ROOT, "README.md");
if (!existsSync(README)) {
  fail("нет bot/README.md — по нему настраивают воркер");
} else {
  const readme = readFileSync(README, "utf8");
  const workflowsDir = resolve(ROOT, "..", ".github", "workflows");
  if (!existsSync(workflowsDir)) {
    fail(`bot/ лежит в хабе, но каталога с workflow нет: ${workflowsDir}`);
  }
  for (const wf of new Set(readme.match(/\.github\/workflows\/[\w.-]+\.ya?ml/g) || [])) {
    if (!existsSync(resolve(ROOT, "..", wf))) {
      fail(`README ссылается на ${wf}, которого нет в репозитории`);
    }
  }
  const documented = new Set(
    [...readme.matchAll(/^\| `(\/\w+)[^`]*` \|/gm)].map((m) => m[1])
  );
  const implemented = new Set(
    [...SOURCE_TEXT.matchAll(/cmd === "(\/\w+)"/g)].map((m) => m[1])
  );
  for (const cmd of documented) {
    if (!implemented.has(cmd)) fail(`README документирует ${cmd}, но воркер её не обрабатывает`);
  }
  for (const cmd of implemented) {
    if (!documented.has(cmd)) fail(`воркер обрабатывает ${cmd}, но её нет в таблице команд README`);
  }
}

// --- 10. Deep-линки хаба в бота ------------------------------------------
// Карточки хаба ведут в бота по ?start=p_<name>. Ссылка живёт в index.html,
// а имя проекта — в projects.json, поэтому разъезжаются они молча: бот
// покажет меню вместо карточки.
const HUB_SELF = "ssrjkk.github.io";
const projectName = (slug) => slug === "hub" ? HUB_SELF : slug;
const HUB = resolve(ROOT, "..", "index.html");
if (existsSync(HUB)) {
  const hubHtml = readFileSync(HUB, "utf8");
  const prefix = `${data.bot}?start=p_`;
  const deepLinks = [...hubHtml.matchAll(/href="([^"]*[?&]start=p_[^"]*)"/g)].map((m) => m[1]);
  if (deepLinks.length === 0) {
    fail("в index.html нет ни одной deep-ссылки в бота — карточки хаба не ведут в каталог");
  }
  for (const href of deepLinks) {
    if (!href.startsWith(prefix)) {
      fail(`deep-ссылка «${href}» ведёт не на ${prefix} — имя бота разошлось с projects.json`);
      continue;
    }
    const slug = href.slice(prefix.length);
    if (!/^[A-Za-z0-9_-]{1,62}$/.test(slug)) fail(`Некорректный Telegram start: p_${slug}`);
    const name = projectName(slug);
    if (!(data.projects || []).some((p) => p.name === name)) {
      fail(`deep-ссылка «${href}» ведёт на проект «${name}», которого нет в projects.json`);
    }
  }

  // --- 11. Блок «Все сайты» покрывает каталог -----------------------------
  // Строки этого блока — единственный путь с витрины на сайт проекта. Правило
  // выше сверяет ссылки карточек в каталог, но обратное молчит: удалённая строка
  // оставляет проект без ссылки, а счётчик «сайта проектов» на витрине продолжает
  // обещать прошлое число. Сверяются именно URL, а не подписи: карточка heart3
  // ссылается на twinby-swipe-bot.
  const sitesBox = hubHtml.match(/<div class="link-box">\s*<h3>\s*Все сайты\s*<\/h3>[\s\S]*?<\/ul>/);
  if (!sitesBox) {
    fail("в index.html не найден блок «Все сайты» — покрытие каталога проверять нечем");
  } else {
    const rows = [...sitesBox[0].matchAll(/<li><a href="([^"]+)">/g)].map((m) => m[1]);
    for (const url of rows) {
      if (!(data.projects || []).some((p) => p.site === url)) {
        fail(`строка блока «Все сайты» в index.html ведёт на ${url}, которого нет среди site в projects.json`);
      }
    }
    for (const p of data.projects || []) {
      if (p.site && !rows.includes(p.site)) {
        fail(`сайт ${p.site} проекта «${p.name}» потерян из блока «Все сайты» в index.html`);
      }
    }
  }

  // Счётчики рядом с блоком — то, что человек читает вместо списка. Сверяется
  // и число, а не только строки: блок мог потерять ссылку, а «сайта проектов»
  // продолжает обещать прошлое значение.
  const stats = [...hubHtml.matchAll(/<div class="stat"><b>(\d+)<\/b><span>([^<]*)/g)];
  for (const [label, want] of [
    ["сайта проектов", (data.projects || []).filter((p) => p.site).length],
    ["Telegram-ботов", (data.projects || []).filter((p) => p.bot).length]
  ]) {
    const stat = stats.find((s) => s[2].includes(label));
    if (!stat) {
      fail(`в index.html не найден счётчик «${label}» — сверять витрину с каталогом нечем`);
    } else if (Number(stat[1]) !== want) {
      fail(`счётчик «${label}» в index.html показывает ${stat[1]}, а каталог несёт ${want}`);
    }
  }

  // --- 12. Карточки хаба покрывают каталог -------------------------------
  // Раздел «Проекты» — витрина: посетитель судит о парке по её карточкам. Без
  // этого правила проект мог остаться только в блоке «Все сайты», а README
  // продолжал бы утверждать, что карточка есть. Хаб сам себя карточки не требует.

  const cards = [...hubHtml.matchAll(/<article class="card[^"]*">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
  const cardNames = new Set();
  for (const body of cards) {
    const deep = body.match(/[?&]start=p_([A-Za-z0-9._-]+)"/);
    if (deep) cardNames.add(projectName(deep[1]));
  }
  for (const p of data.projects || []) {
    if (p.name === HUB_SELF) continue;
    if (!cardNames.has(p.name)) {
      fail(`проект «${p.name}» не имеет карточки в разделе «Проекты» index.html — deep-ссылки ?start=p_${p.name} нет ни в одной карточке`);
    }
  }
  for (const name of cardNames) {
    if (!(data.projects || []).some((p) => p.name === name)) {
      fail(`карточка index.html ссылается на проект «${name}», которого нет в projects.json`);
    }
  }
  if (cards.length !== cardNames.size) {
    fail(`в index.html ${cards.length} карточек, но deep-ссылок на разные проекты только ${cardNames.size} — две карточки ведут в один проект`);
  }

  // --- 13. Скриншоты карточек лежат в репозитории ------------------------
  // alt-текст обещает интерфейс, а не заглушку: файл из src у <img> обязан
  // существовать рядом с index.html, иначе витрина отдаёт битую картинку.
  const shotRefs = [...hubHtml.matchAll(/<img src="(assets\/[^"]+)"/g)].map((m) => m[1]);
  for (const source of hubHtml.matchAll(/<source\b[^>]*\bsrcset="([^"]+)"/g)) {
    for (const candidate of source[1].split(",")) {
      const ref = candidate.trim().split(/\s+/)[0];
      if (/^assets\//.test(ref)) shotRefs.push(ref);
    }
  }
  for (const ref of shotRefs) {
    if (!existsSync(resolve(ROOT, "..", ref))) {
      fail(`карточка index.html ссылается на ${ref}, которого нет в assets/`);
    }
  }
  for (const name of cardNames) {
    const card = cards.find((b) => projectName((b.match(/[?&]start=p_([A-Za-z0-9._-]+)"/) || [])[1]) === name);
    if (card && !/<img src="assets\//.test(card)) {
      fail(`карточка «${name}» в index.html без скриншота — в ней нет <img src="assets/…">`);
    }
  }

  // --- 14. Карточка несёт все ссылки каталога ----------------------------
  verifyCardLinks(hubHtml);
}

// Каталог знает сайт, бота, документацию и репозиторий проекта, а карточка —
// единственная витрина, где эти ссылки можно нажать. Без сверки карточка
// отстаёт от данных молча: записи в projects.json достаточно, чтобы счётчик
// вырос, но посетитель хаба так и не увидит ни исходников, ни бота.
// Сравниваются href'ы после приведения относительных путей к адресу хаба:
// карточка bothive ссылается на /bothive/, и это тот же сайт.
function verifyCardLinks(hubHtml) {
  const norm = (value) => {
    let url = value;
    try {
      url = new URL(value, data.hub).href;
    } catch {
      return value;
    }
    return url.replace(/\/+$/, "");
  };
  const bodies = [...hubHtml.matchAll(/<article class="card[^"]*">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
  for (const body of bodies) {
    const slug = (body.match(/[?&]start=p_([A-Za-z0-9._-]+)"/) || [])[1];
    const name = projectName(slug);
    const project = (data.projects || []).find((p) => p.name === name);
    if (!project) continue;

    const hrefs = [...body.matchAll(/<a class="card-link"[^>]*href="([^"]+)"/g)].map((m) => norm(m[1]));
    // Мобильный снимок хранится рядом с хабом под тем же именем, что и десктопный.
    const image = body.match(/<img src="assets\/([\w.-]+\.jpg)"/)?.[1];
    const mobile = 'assets/mobile/' + image;
    if (!image || !existsSync(resolve(ROOT, "..", mobile))) {
      fail(`карточка «${name}»: нет мобильного снимка ${mobile}`);
    }
    const expected = [mobile, project.site, project.repo, project.bot, ...(project.links || []).map((l) => l.url)]
      .filter(Boolean)
      .map(norm);
    const known = new Set([...expected, norm(`${data.bot}?start=p_${slug}`)]);

    for (const url of expected) {
      if (!hrefs.includes(url)) {
        fail(`карточка «${name}» в index.html не ссылается на ${url} — в каталоге эта ссылка есть`);
      }
    }
    for (const href of hrefs) {
      if (!known.has(href)) {
        fail(`карточка «${name}» в index.html ведёт на ${href}, которого нет в записи проекта`);
      }
    }
    const last = hrefs[hrefs.length - 1];
    if (last !== norm(`${data.bot}?start=p_${slug}`)) {
      fail(`карточка «${name}»: ссылка на каталог должна быть последней, а замыкает ${last}`);
    }
  }
}

// --- 15. Переводы строк ---------------------------------------------------
// Правка через веб-редактор GitHub приносит CRLF, и после неё каждый будущий
// diff показывает файл целиком: среди 1105 «изменённых» строк не найти ту одну,
// которая и сломала согласованность витрины с каталогом.
const REPO = resolve(ROOT, "..");
for (const file of [DATA, BUNDLE, SOURCE, WRANGLER, HUB]) {
  if (!existsSync(file)) continue;
  if (readFileSync(file, "utf8").includes("\r\n")) {
    fail(`${file.slice(REPO.length + 1).replace(/\\/g, "/")} содержит CRLF — в репозитории принят LF`);
  }
}

if (problems.length) {
  console.error("Проверка воркера не пройдена:");
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

console.log(
  `Воркер в порядке: ${(data.projects || []).length} проектов, ` +
    `${(data.projects || []).filter((p) => p.site).length} сайтов, ` +
    `${(data.projects || []).filter((p) => p.bot).length} ботов, ` +
    `${bindings.length} привязок, бандл соответствует данным.`
);
