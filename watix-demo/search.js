// Единое правило поиска по каталогу. Его читают витрина (строка поиска), боты
// (поиск в админке каталога, Telegram и MAX) и тесты.
//
// Две реализации расходятся в первый же день: бот искал подстрокой по четырём
// полям в верхнем регистре, а витрина — по токенам со стеммингом, транслитом с
// кириллицы и ценовыми диапазонами. На сверке из 20 реальных запросов выдача
// различалась в 13: «гармин» — 0 позиций в боте против 259 на сайте, «эхолот» —
// 3 против 35. Владелец по такому поиску делает вывод, что товара нет.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.SEARCH = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const STOP_WORDS = new Set(['для', 'купить', 'цена', 'в', 'на', 'с', 'и', 'или', 'под', 'за']);
  // Как эту модель пишут по-русски со слуха — ищут же и так, и так.
  const TRANSLIT_MAP = [
    ['гармин', 'garmin'], ['феникс', 'fenix'], ['форераннер', 'forerunner'], ['фораннер', 'forerunner'],
    ['инстинкт', 'instinct'], ['вену', 'venu'], ['марк', 'marq'], ['десцент', 'descent'], ['тактикс', 'tactix'],
    ['эпикс', 'epix'], ['эндуро', 'enduro'], ['эпл вотч', 'apple watch'], ['эппл', 'apple'], ['айвотч', 'apple watch'],
    ['самсунг', 'samsung'], ['гэлакси', 'galaxy'], ['суунто', 'suunto'], ['полар', 'polar'], ['корос', 'coros'],
    ['пейс', 'pace'], ['хуавей', 'huawei'], ['амазфит', 'amazfit'], ['касио', 'casio'], ['джи шок', 'g-shock'],
    ['сейко', 'seiko'], ['тиссот', 'tissot'], ['тиссо', 'tissot'], ['континенталь', 'continental'],
    ['рейс', 'race'], ['ультра', 'ultra'], ['подводная охота', 'дайвинг'], ['подводная', 'дайвинг'],
    ['ситизен', 'citizen'], ['ориент', 'orient'], ['страйкер', 'striker'], ['эдж', 'edge']
  ];

  function normalize(raw) {
    return String(raw == null ? '' : raw).toLowerCase().replace(/ё/g, 'е').trim();
  }

  // Окончания срезаем, чтобы «эхолота» нашло «эхолот»: 3 буквы оставляем как есть,
  // иначе «год» превращается в пустой запрос.
  function stem(w) {
    if (w.length <= 3) return w;
    return w.replace(/(ами|ями|ов|ев|ей|ам|ям|ах|ях|ую|юю|ой|ей|ый|ий|ая|яя|ое|ее|ые|ие|а|я|у|ю|е|и|ы|о)$/, '');
  }

  // «до 30000», «от 30 000», «300 - 600», голое «76490» (±5%) — это цены, а не
  // текст; остальное разбирается по словам.
  function parseQuery(raw) {
    // Цену часто копируют с карточки вместе со знаком рубля и неразрывными пробелами.
    let q = normalize(raw).replace(/[\u00a0\u202f]/g, ' ')
      .replace(/(\d)\s*(?:₽|руб(?:лей|ля|ль|\.)?(?![а-яa-z]))/g, '$1');
    let minP = null;
    let maxP = null;
    // Пробел внутри числа — только разряд тысяч, то есть группа ровно из трёх цифр.
    // Свободный класс «цифры и пробелы где угодно» склеивает номер модели с началом
    // диапазона: «forerunner 255 3000-6000» давал окно 6000…2553000 и выбрасывал «255»
    // из запроса — покупатель, искавший 3–6 тысяч, получал всё дороже шести.
    const rangeM = q.match(/(\d+(?: \d{3})*)\s*[-–—]\s*(\d+(?: \d{3})*)/);
    if (rangeM) {
      const a = Number(rangeM[1].replace(/\s+/g, ''));
      const b = Number(rangeM[2].replace(/\s+/g, ''));
      if (a >= 1000 && b >= 1000) {
        minP = Math.min(a, b);
        maxP = Math.max(a, b);
        q = q.replace(rangeM[0], ' ').trim();
      }
    }
    const toM = q.match(/(?:(?<![\p{L}\p{N}_])(?:до|дешевле)|<=?|≤)\s*(\d+(?: \d{3})*)/u);
    if (toM) {
      maxP = Number(toM[1].replace(/\s+/g, ''));
      q = q.replace(toM[0], ' ').trim();
    }
    const fromM = q.match(/(?:(?<![\p{L}\p{N}_])(?:от|дороже)|>=?|≥)\s*(\d+(?: \d{3})*)/u);
    if (fromM) {
      minP = Number(fromM[1].replace(/\s+/g, ''));
      q = q.replace(fromM[0], ' ').trim();
    }
    // Голое число от 1000 — допуск ±5% от цены
    const bareM = minP === null && maxP === null ? q.match(/^(\d{1,3}(?:\s?\d{3})+)$|^(\d{4,7})$/) : null;
    if (bareM) {
      const val = Number(bareM[0].replace(/\s+/g, ''));
      if (val >= 1000) {
        minP = Math.floor(val * 0.95);
        maxP = Math.ceil(val * 1.05);
        q = '';
      }
    }
    for (const pair of TRANSLIT_MAP) {
      if (q.includes(pair[0])) q = q.replace(new RegExp(pair[0], 'g'), pair[1]);
    }
    const tokens = q.split(/\s+/).filter((t) => t && !STOP_WORDS.has(t));
    return { q: tokens.join(' ').trim(), tokens, minP, maxP };
  }

  // Поля, по которым ищем. Один и тот же набор у бота и у витрины — иначе одна и
  // та же фраза находит товар на сайте и не находит в боте. Кэш вешается на
  // строку-источник, чтобы правка товара не оставила старый haystack.
  function sourceKey(p) {
    return `${(p && p.name) || ''}|${(p && p.brand) || ''}|${(p && p.series) || ''}|${(p && p.category) || ''}|${(p && p.specs) || ''}`;
  }

  function haystack(p) {
    try {
      const src = sourceKey(p);
      if (p._hay !== undefined && p._haySrc === src) return p._hay;
      const h = `${(p && p.name) || ''} ${(p && p.brand) || ''} ${(p && p.series) || ''} ${(p && p.category) || ''} ${(p && p.specs) || ''}`
        .toLowerCase().replace(/ё/g, 'е');
      p._hay = h;
      p._haySrc = src;
      return h;
    } catch (e) {
      return '';
    }
  }

  function matchToken(hay, token) {
    if (hay.includes(token)) return true;
    const st = stem(token);
    return st.length >= 3 && hay.includes(st);
  }

  function matches(p, parsed) {
    const pr = typeof parsed === 'string' ? parseQuery(parsed) : parsed;
    if (!pr) return true;
    const hasWindow = (pr.minP !== null && pr.minP !== undefined) || (pr.maxP !== null && pr.maxP !== undefined);
    if (hasWindow) {
      // «Цены нет» не обязано проходить любое ценовое окно: Number(undefined) — это NaN,
      // а любое сравнение с NaN ложно, поэтому позиция без цены попадала и в «до 6000»,
      // и в «3000–6000» одновременно. Покупатель фильтрует по цене, а в выдаче видит то,
      // чего он просил исключить. Пустое поле — это «владелец не ввёл», а не «ноль».
      const raw = p && p.price;
      const pv = raw === null || raw === undefined || raw === '' ? NaN : Number(raw);
      if (!Number.isFinite(pv)) return false;
      if (pr.minP !== null && pr.minP !== undefined && pv < pr.minP) return false;
      if (pr.maxP !== null && pr.maxP !== undefined && pv > pr.maxP) return false;
    }
    const tokens = pr.tokens || [];
    if (!tokens.length) return true;
    const hay = haystack(p);
    return tokens.every((t) => matchToken(hay, t));
  }

  function filter(products, raw) {
    const parsed = parseQuery(raw);
    return (products || []).filter((p) => matches(p, parsed));
  }

  // Порядок выдачи: название важнее полки, полка важнее описания.
  function score(p, q) {
    const query = normalize(q);
    if (!query) return 0;
    const name = normalize(p && p.name);
    const brand = normalize(p && p.brand);
    const series = normalize(p && p.series);
    const cat = normalize(p && p.category);
    const specs = normalize(p && p.specs);
    const tokens = query.split(/\s+/).filter(Boolean);
    let total = 0;
    for (const t of tokens) {
      const st = stem(t);
      if (name.startsWith(t) || name.includes(' ' + t)) total += 5;
      else if (name.includes(t) || (st.length >= 3 && name.includes(st))) total += 3;
      if (brand.includes(t) || series.includes(t)) total += 3;
      if (cat.includes(t) || (st.length >= 3 && cat.includes(st))) total += 4;
      if (specs.includes(t) || (st.length >= 3 && specs.includes(st))) total += 1;
    }
    return total;
  }

  return { STOP_WORDS, TRANSLIT_MAP, normalize, stem, parseQuery, sourceKey, haystack, matchToken, matches, filter, score };
});
