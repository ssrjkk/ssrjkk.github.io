// Единый источник правил, по которым сайт описывает себя поисковику: адрес страницы,
// заголовок, description, canonical, Open Graph, JSON-LD и sitemap. Их читают сервер
// (отдаёт /p/411 и /c/sport-watches), витрина (правит head при переходе), build-sitemap.js
// и тесты. Две реализации этих правил расходятся в первый же день, когда canonical
// начнёт говорить одно, а sitemap — другое.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.SEO = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  // Вшитого адреса витрины здесь нет. Он был `DEFAULT_SITE_URL` и подставлялся,
  // когда владелец ничего не настроил, — то есть canonical, og:url, JSON-LD и весь
  // sitemap утверждали существование хоста, которого нет. Адрес магазина задаёт
  // владелец: настройкой «Адрес сайта» или `SHOP_URL`. Пока его нет, абсолютных
  // ссылок не публикуется ни одной — отсутствие тега честнее выдуманного домена.
  const ABSOLUTE_URL = /^https?:\/\//i;
  function isAbsoluteUrl(raw) { return ABSOLUTE_URL.test(String(raw == null ? '' : raw).trim()); }

  // «Все товары» — виртуальная полка: моделей с таким category в базе нет, и
  // адрес её совпадает с корнем каталога.
  const ALL_CATEGORY = 'Все товары';
  const ALL_CATEGORY_SLUG = 'all';
  // Слаг полки — часть адреса, поэтому он обязан совпадать у href в разметке,
  // в sitemap и у серверного обработчика /c/:slug.
  const CATEGORY_SLUGS = {
    [ALL_CATEGORY]: ALL_CATEGORY_SLUG,
    'Спортивные часы': 'sport-watches',
    'Эхолоты': 'fishfinders',
    'Велокомпьютеры': 'bike-computers',
    'GPS навигаторы': 'gps-navigators',
    'Фитнес-трекеры': 'fitness-trackers',
    'Дайвинг компьютеры': 'dive-computers',
    'Охота и дрессировка': 'hunting',
    'Пульсометры': 'hr-monitors',
    'Аксессуары': 'accessories',
  };

  // Служебные вкладки: у них нет отдельного документа ни на Pages, ни на сервере,
  // поэтому в sitemap они живут как hash-ссылки на корневую страницу — честно,
  // без обещания адреса, который отдаст 404.
  const TABS = ['about', 'delivery', 'warranty', 'contacts', 'offer', 'privacy'];

  // Заголовки взяты из разметки самих вкладок: страница о себе не должна
  // придумывать себе название.
  const TABS_LABELS = {
    about: 'О магазине WATIX',
    delivery: 'Доставка и оплата',
    warranty: 'Гарантия 12 месяцев',
    contacts: 'Контакты и реквизиты',
    offer: 'Публичная оферта',
    privacy: 'Политика конфиденциальности',
  };

  const CATALOG_IMAGE = 'uploads/catalog/prod-1-1.jpg';
  const CATALOG_TITLE = 'WATIX — часы Garmin, Apple Watch и Samsung, эхолоты и навигаторы с доставкой по России';
  // Семь дней на возврат при дистанционной продаже — ст. 26.1 ЗоЗПП; той же норме
  // посвящены абзац в оферте и пункт в согласиях оформления, поэтому число стоит
  // рядом с текстами, а не в каждом блоке отдельно.
  const RETURN_DAYS = 7;

  // Серия — не справочник, а то, что лежит в колонке products.series: владелец
  // пишет имя руками, поэтому отдельной таблицы с латинскими адресами для неё
  // нет и правило должно быть одним для всех имён.
  const ALL_SERIES = 'Все модели';
  const ALL_SERIES_SLUG = 'all-models';

  // Число позиций в description обязано приходить из каталога: строка, которую
  // кто-то написал руками однажды, врёт в сниппете на каждой следующей выкладке.
  function catalogDescription(n) {
    const head = 'WATIX — магазин Garmin, Apple Watch, Samsung и смарт-устройств с доставкой по всей России';
    const list = ' спортивные часы, эхолоты, велокомпьютеры, навигаторы.';
    const count = Math.trunc(Number(n));
    if (!(count > 0)) return head + ':' + list;
    return head + '. В каталоге ' + plural(count, 'позиция', 'позиции', 'позиций') + ':' + list;
  }

  function slugify(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  // Слаг полки: сначала из таблицы (её правит владелец), потом латиница из
  // имени, потом само имя: slugify кириллицу вырезает целиком, и без этого
  // шага любая новая полка получала бы адрес «all» — то есть ссылку на весь
  // каталог и дубликат адреса в sitemap.
  function categorySlugMap(known) {
    const map = {};
    const used = new Set();
    for (const name of Object.keys(CATEGORY_SLUGS)) {
      map[name] = CATEGORY_SLUGS[name];
      used.add(CATEGORY_SLUGS[name]);
    }
    for (const raw of known || []) {
      const name = String(raw || '').trim();
      if (!name || map[name]) continue;
      const base = slugify(name) || name || ALL_CATEGORY_SLUG;
      let slug = base;
      let n = 2;
      while (used.has(slug)) slug = base + '-' + n++;
      map[name] = slug;
      used.add(slug);
    }
    return map;
  }
  function catSlug(c, known) {
    if (CATEGORY_SLUGS[c]) return CATEGORY_SLUGS[c];
    if (Array.isArray(known)) return categorySlugMap(known)[c] || slugify(c) || String(c == null ? '' : c).trim() || ALL_CATEGORY_SLUG;
    return slugify(c) || String(c == null ? '' : c).trim() || ALL_CATEGORY_SLUG;
  }
  // Обратный ход: адрес -> имя полки. Таблица покрывает только то, что в неё
  // внесли руками, а владелец добавляет полки из админки, и catSlug для новой
  // выдаёт slugify(имя). Без known проиндексированный адрес живой полки
  // развернулся бы в 404, поэтому вызывающий передаёт список полок из базы.
  function slugToCat(slug, known) {
    let s = String(slug == null ? '' : slug);
    try { s = decodeURIComponent(s); } catch (e) {}
    for (const k of Object.keys(CATEGORY_SLUGS)) if (CATEGORY_SLUGS[k] === s) return k;
    // Закладки и ссылки, появившиеся до латинских адресов полок, вели на
    // русское имя полки: сервер обязан открывать и их, иначе страница с
    // проиндексированным адресом превратится в 404.
    if (Object.prototype.hasOwnProperty.call(CATEGORY_SLUGS, s)) return s;
    const slugs = categorySlugMap(known || []);
    for (const name of known || []) if (slugs[name] === s) return String(name);
    return '';
  }

  // Слаг серии — то же правило, что у полки: латиница из имени, а если её нет
  // (кириллические «Аксессуары», «Крепления», «Ошейники»), само имя. Без
  // второго шага slugify возвращает пустую строку, чип ведёт на all-models, и
  // несколько разных серий получают один адрес: в чистом режиме это 404, в
  // hash-режиме — полка «Все модели» вместо выбранной.
  function seriesSlug(s) {
    const name = String(s == null ? '' : s).trim();
    if (!name || name === ALL_SERIES) return ALL_SERIES_SLUG;
    return slugify(name) || name;
  }
  // Обратный ход адреса -> имя серии, как slugToCat: список известен только из
  // базы, поэтому вызывающий передаёт все серии каталога. Несовпавший адрес
  // возвращает пустую строку — сервер обязан отдать 404, а не молча показать
  // весь каталог под ссылкой на конкретную коллекцию.
  function slugToSeries(slug, known) {
    let s = String(slug == null ? '' : slug);
    try { s = decodeURIComponent(s); } catch (e) {}
    if (s === ALL_SERIES_SLUG || s === ALL_SERIES) return ALL_SERIES;
    for (const name of known || []) {
      const n = String(name).trim();
      // Адресом может быть и слаг, и само имя: до того как правило стало одним,
      // ссылка строилась по имени (fēnix → fenix), и закладка покупателя обязана
      // открываться той же коллекцией.
      if (seriesSlug(n) === s || n === s) return n;
    }
    return '';
  }

  // Пустое значение — адрес не настроен (не «витринный по умолчанию»), невалидное —
  // null: вызывающий код обязан показать владельцу ошибку, а не молча отдать
  // поисковику чужой адрес.
  function normalizeSiteUrl(raw) {
    const v = String(raw == null ? '' : raw).trim().replace(/\s+/g, '');
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) return null;
    let u;
    try { u = new URL(v); } catch (e) { return null; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (!u.hostname) return null;
    return u.href.replace(/\/+$/, '');
  }
  function siteUrl(cfg) {
    const c = cfg || {};
    return normalizeSiteUrl(c.site_url) || normalizeSiteUrl(c.SHOP_URL) || '';
  }
  const SAFE_LINK_PROTOCOLS = ['http:', 'https:', 'tg:', 'tel:', 'mailto:'];

  // Ссылки кнопок («Консультация», Telegram, MAX) витрина кладёт прямо в href,
  // а CSP магазина допускает 'unsafe-inline' — значит «javascript:» в такой
  // настройке исполняется на странице магазина. Разрешаем только переход по
  // адресу, deep link мессенджера, звонок и письмо. Пробелы, переводы строк и
  // NUL выбрасываются из адреса ещё до проверки схемы: их убирает и браузер,
  // иначе «java» + перевод строки + «script:» обошёл бы список.
  function safeLink(raw) {
    const v = String(raw == null ? '' : raw).replace(/\s+/g, '').split('\0').join('');
    if (!v) return '';
    let u = null;
    try { u = new URL(v); } catch (e) { return ''; }
    if (SAFE_LINK_PROTOCOLS.indexOf(u.protocol) < 0) return '';
    return u.href;
  }
  // 'clean' — /p/411 отдаёт сервер, который этот модуль и читает. 'hash' — адрес
  // живёт на одной странице: так витрина работает на GitHub Pages, где нет кода,
  // и несуществующий путь вернул бы 404.
  function routeMode(cfg) {
    const c = cfg || {};
    return String(c.seo_routes || '').trim().toLowerCase() === 'clean' ? 'clean' : 'hash';
  }

  function join(site, path) {
    const base = String(site || '').replace(/\/+$/, '');
    const p = String(path || '');
    if (!p || p === '/') return base + '/';
    if (p.charAt(0) === '#') return base + '/' + p;
    return base + (p.charAt(0) === '/' ? p : '/' + p);
  }
  function catalogUrl(site) { return join(site, '/'); }
  function productUrl(site, id, mode) { return join(site, (mode === 'clean' ? '/p/' : '#/p/') + Number(id)); }
  function categoryUrl(site, slug, mode) {
    return join(site, hrefFor('c', slug == null ? 'all' : String(slug), mode));
  }
  // Вкладки — тоже адреса: сервер отдаёт /about, Pages оставляет #/about.
  function tabUrl(site, tab, mode) { return join(site, hrefFor('t', tab, mode)); }

  // Ссылка внутри витрины: в hash-режиме остаётся '#/p/1', в clean — '/p/1'.
  function hrefFor(kind, arg, mode) {
    const clean = mode === 'clean';
    if (kind === 'p') return (clean ? '/p/' : '#/p/') + Number(arg);
    if (kind === 'c') return (clean ? '/c/' : '#/c/') + encodeURIComponent(String(arg || 'all'));
    if (kind === 's') return (clean ? '/s/' : '#/s/') + encodeURIComponent(String(arg || 'all-models'));
    if (kind === 't') return (clean ? '/' : '#/') + encodeURIComponent(String(arg || 'catalog'));
    if (kind === 'catalog') return clean ? '/' : '#/catalog';
    return clean ? '/' : '#/c/all';
  }

  // Корень сайта внутри домена: '/shopwatch' для Pages, '' для домена в корень.
  function trimRoot(p) {
    let v = String(p || '/');
    while (v.length > 1 && v.endsWith('/')) v = v.slice(0, -1);
    return v === '/' ? '' : v;
  }
  function sitePath(site) {
    let p = '/';
    try { p = new URL(String(site || '')).pathname; } catch (e) {}
    return trimRoot(p);
  }
  // Корень витрины там, где она лежит: документ знает своё монтирование лучше
  // настройки. site_url задаёт публичный адрес (canonical, sitemap) и вправе
  // смотреть в другой путь — ссылка по нему ведёт на 404, а <base> по такому
  // пути отрезает css и шрифты. Чтение адреса подчинено тому же источнику:
  // seoPathRoute в index.html тоже считает путь от document.baseURI.
  function mountPath(cfg) {
    const c = cfg || {};
    const doc = (typeof document !== 'undefined' && document) ? document : null;
    const loc = (typeof location !== 'undefined' && location) ? location : null;
    try {
      if (doc && doc.baseURI) {
        const root = new URL(String(doc.baseURI));
        const here = loc && loc.href ? new URL(String(loc.href)) : root;
        if (root.origin === here.origin) return trimRoot(root.pathname);
      }
    } catch (e) {}
    return sitePath(c.site || siteUrl(c));
  }
  // Адрес для ссылки в DOM и для History API: в чистом режиме это путь от
  // корня витрины, поэтому витрина на /shopwatch/ не выбрасывает покупателя за
  // его пределы, а canonical и sitemap остаются полными URL.
  function navHref(kind, arg, cfg) {
    const c = cfg || {};
    const mode = c.mode || routeMode(c);
    const h = hrefFor(kind, arg, mode);
    return mode === 'clean' ? mountPath(c) + h : h;
  }

  // «1 моделей» читается как техническая ошибка, а поисковик показывает именно
  // эту строку: склонение считаем по числу, а не оставляем один вариант.
  function plural(n, one, few, many) {
    const v = Math.abs(Math.trunc(Number(n)) || 0);
    const m10 = v % 10;
    const m100 = v % 100;
    const word = m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
    return v.toLocaleString('ru-RU') + ' ' + word;
  }

  function money(n) {
    return (Math.trunc(Number(n)) || 0).toLocaleString('ru-RU');
  }

  // Остаток, который никто не вводил, — не «4 штуки из дефолта схемы». Google
  // не надо заверять в складе там, где склад не считали.
  function availability(stockRaw) {
    if (stockRaw === undefined || stockRaw === null || stockRaw === '') return undefined;
    const st = Math.trunc(Number(stockRaw));
    if (!Number.isFinite(st) || st < 0) return undefined;
    return st <= 0 ? 'https://schema.org/BackOrder' : 'https://schema.org/InStock';
  }

  function safeImageSrc(u) {
    const s = String(u == null ? '' : u).trim();
    if (!s) return '';
    if (/^(javascript|data|vbscript):/i.test(s)) return '';
    return s;
  }

  // Кадры товара: файл каталога хранит их в images, база — в JSON-колонке gallery.
  function photos(p) {
    const out = [];
    if (!p) return out;
    const primary = String(p.image || '');
    if (primary && safeImageSrc(primary)) out.push(primary);
    let extra = [];
    try {
      if (Array.isArray(p.images)) extra = p.images;
      else if (Array.isArray(p.gallery)) extra = p.gallery;
      else if (typeof p.gallery === 'string' && p.gallery.trim()) {
        const parsed = JSON.parse(p.gallery);
        if (Array.isArray(parsed)) extra = parsed;
      }
    } catch (e) { extra = []; }
    for (const u of extra) {
      const s = String(u == null ? '' : u).trim();
      if (!s || out.includes(s) || !safeImageSrc(s) || /^https?:\/\//i.test(s)) continue;
      out.push(s);
      if (out.length >= 5) break;
    }
    return out;
  }

  function productDescription(p) {
    const spec = String(p.specs || '').trim() || 'гарантия продавца 12 месяцев.';
    const brand = String(p.brand || '').trim();
    // Бренд в скобках нужен, только если его нет в названии: иначе описание
    // открывается как «Garmin Fenix 8 (GARMIN, арт. REF-0001)» — тот же дубль,
    // который снят с заголовка, и поисковик показывает его в сниппете.
    const ref = (hasBrandWord(p.name, brand) ? '' : (brand || 'WATIX') + ', ') + 'арт. REF-' + String(Number(p.id) || 0).padStart(4, '0');
    return `${modelLabel(p)} (${ref}) — ${spec} Цена: ${money(p.price)} ₽. Доставка СДЭК, Почтой России и Яндекс Доставкой.`;
  }

  // Студийные кадры каталога — все 900x900 (проверяется тестом), поэтому их
  // размеры можно объявить и без декодирования файла. Фото, загруженное из
  // админки, обязано пройти настоящий decode: врать про og:image:width нельзя.
  function knownDims(rel) {
    return /^uploads\/catalog\/prod-\d+-\d\.jpg$/.test(String(rel || '')) ? { width: 900, height: 900 } : null;
  }

  // og:image всегда едет вместе с настоящими размерами: без них поиск сам
  // измерит картинку, с неверными — не покажет превью вообще.
  function imageFields(site, rel, override) {
    const d = override || knownDims(rel);
    return { image: join(site, rel || ''), imageWidth: d ? d.width : 0, imageHeight: d ? d.height : 0 };
  }

  // Предзагрузка главного кадра модели. На /p/411 адрес фотографии известен только
  // после того, как разобрался index.html, поднялся products-data.js и JS собрал
  // блок карточки: LCP-кадр 60-90 КБ стартует на полсекунды позже документа. Ссылка
  // обязана совпасть с тем же путём, который печатает витрина: imgSrc снимает
  // ведущий слэш, а <base> отсчитывает относительный путь от корня витрины. Разошлись
  // — и браузер качает кадр дважды вместо того, чтобы один раз раньше.
  const PRELOAD_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
  function preloadImageHref(rel) {
    const s = String(rel == null ? '' : rel).trim();
    if (!s) return '';
    if (/^[a-z][a-z0-9+.-]*:/i.test(s) || s.indexOf('//') === 0) return '';
    if (s.indexOf('\\') >= 0 || s.indexOf('..') >= 0 || /[?#]/.test(s)) return '';
    const out = s.replace(/^\/+/, '');
    return out && PRELOAD_EXT.test(out) ? out : '';
  }

  // MIME превью поиск читает до скачивания файла: без og:image:type соцсеть
  // держит карточку незакрытой, а без og:image:alt альтернативы у картинки нет
  // вообще — ни у скринридера, ни у поиска по картинкам.
  const IMAGE_TYPES = {
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
    avif: 'image/avif', gif: 'image/gif', svg: 'image/svg+xml',
  };
  function imageType(rel) {
    const ext = String(rel == null ? '' : rel).split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i);
    return ext ? (IMAGE_TYPES[ext[1].toLowerCase()] || '') : '';
  }

  // Настоящие размеры картинки по байтам файла. Нужны для фото, загруженных из
  // админки: их габариты никто не знает заранее, а соврать в og:image:width
  // значит остаться без превью в соцсетях.
  function imageSize(buf) {
    if (!buf || buf.length < 24 || typeof buf.readUInt32BE !== 'function') return null;
    if (buf[0] === 0x89 && buf.slice(1, 4).toString('ascii') === 'PNG') {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      // SOF0..SOF3 и SOF5..SOF7: в них лежат высота и ширина кадра.
      if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7)) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return null;
  }

  function productJsonLd(p, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    const id = Number(p.id) || 0;
    const page = productUrl(site, id, mode);
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      sku: 'REF-' + String(id).padStart(4, '0'),
      name: String(p.name || ''),
      brand: { '@type': 'Brand', name: String(p.brand || '') },
      category: String(p.category || ''),
      description: productDescription(p),
    };
    // Артикул модели отдельным полем: sku у нас внутренний REF-####, а поиск по
    // названию модели сверяет именно mpn.
    const mpn = modelLabel(p);
    if (mpn) data.mpn = mpn;
    // Фото и адрес модели публикуются только полными URL: без настройки адреса
    // Search-разметка осталась бы ссылкой на чужой домен или на несуществующий.
    const pageUrl = isAbsoluteUrl(page) ? page : '';
    const imgs = photos(p).map((u) => join(site, u)).filter((u) => u && isAbsoluteUrl(u));
    if (imgs.length > 1) data.image = imgs;
    else if (imgs.length) data.image = imgs[0];
    if (pageUrl) data.url = pageUrl;
    const offers = {
      '@type': 'Offer',
      price: Number(p.price) || 0,
      priceCurrency: 'RUB',
      itemCondition: 'https://schema.org/NewCondition',
    };
    if (pageUrl) offers.url = pageUrl;
    const av = availability(p.stock);
    if (av) offers.availability = av;
    data.offers = offers;
    // Гарантия и возврат берутся из текстов самих вкладок, а не из вшитых чисел:
    // «Гарантия 12 месяцев» — заголовок вкладки warranty, семидневное окно —
    // ст. 26.1 ЗоЗПП, которой посвящён абзац в оферте. Число, живущее отдельно от
    // copy, разошлось бы с тем, что читает покупатель, при первой же правке текста.
    const months = Number((String(TABS_LABELS.warranty).match(/(\d+)\s*меся/) || [])[1]);
    if (months > 0) {
      data.warranty = {
        '@type': 'WarrantyPromise',
        name: String(TABS_LABELS.warranty),
        duration: { '@type': 'QuantitativeValue', value: months, unitCode: 'MTH', unitText: plural(months, 'месяц', 'месяца', 'месяцев') },
      };
    }
    data.hasMerchantReturnPolicy = {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'RU',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: RETURN_DAYS,
      returnFees: 'https://schema.org/UnknownReturnFees',
    };
    return data;
  }

  function collectionJsonLd(name, rows, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: String(name || ''),
      numberOfItems: (rows || []).length,
      itemListElement: (rows || []).slice(0, 50).map((p, i) => {
        const url = productUrl(site, p.id, mode);
        const item = { '@type': 'ListItem', position: i + 1, name: String(p.name || '') };
        if (isAbsoluteUrl(url)) item.url = url;
        return item;
      }),
    };
  }

  // Цепочка вверх от каталога к текущей странице. Адреса передаёт вызывающий, и
  // теми же функциями, что рисуют canonical: своя сборка адреса разошлась бы с ним
  // в первый же день, как только режим ссылок сменился бы на чистый, а крошки,
  // ведущие не туда, поисковая консоль считает ошибкой разметки, а не мелочью.
  // Один элемент — не цепочка: на главной и на служебных вкладках блока нет.
  function breadcrumbJsonLd(trail) {
    const items = (trail || []).filter((x) => x && String(x.name || '').trim() && isAbsoluteUrl(x.url));
    if (items.length < 2) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((x, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: String(x.name).trim(),
        item: String(x.url).trim(),
      })),
    };
  }

  // Разделение на слова нужно именно для проверки бренда: «G-Shock» — это два
  // слова, а «CasiOak» не содержит бренда «Casio», хотя подстрока в нём есть.
  function wordTokens(s) {
    return String(s || '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  }

  function hasBrandWord(name, brand) {
    const b = String(brand || '').trim().toLowerCase();
    return !!b && wordTokens(name).includes(b);
  }

  // Название модели для заголовка, описания и последней крошки: бренд называется
  // один раз. В выгрузке 348 из 391 моделей имя уже начинается с бренда («Garmin
  // Fenix 8 — 51 мм …»), ещё у 43 оно стоит в середине («Дайвинг компьютер Garmin
  // Descent Mk3i»), и простая склейка «бренд + имя» давала в <title> и в og:title
  // «GARMIN Garmin Fenix 8» — поисковая выдача показывает этот дубль целиком.
  function modelLabel(p) {
    const brand = String((p && p.brand) || '').trim();
    const name = String((p && p.name) || '').trim();
    if (!brand) return name;
    if (!name) return brand;
    return hasBrandWord(name, brand) ? name : brand + ' ' + name;
  }

  function productTrail(p, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    return [
      { name: 'Каталог', url: catalogUrl(site) },
      { name: String(p.category || '').trim(), url: categoryUrl(site, catSlug(p.category), mode) },
      { name: modelLabel(p), url: productUrl(site, p.id, mode) },
    ];
  }

  function categoryTrail(name, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    return [
      { name: 'Каталог', url: catalogUrl(site) },
      { name: String(name || '').trim(), url: categoryUrl(site, catSlug(name), mode) },
    ];
  }

  // Всё, что поисковик считывает с адреса до исполнения JS. robots: 'noindex'
  // для несуществующей модели — пустая страница, ставшая «страницей товара»,
  // хуже, чем 404: она уводит из индекса настоящие карточки.
  function productHead(p, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    const url = productUrl(site, p.id, mode);
    const title = `${modelLabel(p)} — ${money(p.price)} ₽, купить с доставкой по России | WATIX`;
    const img = imageFields(site, photos(p)[0], c.imageWidth ? { width: c.imageWidth, height: c.imageHeight } : null);
    return {
      title: clip(title, 120),
      description: clip(productDescription(p), 220),
      canonical: url,
      ogType: 'website',
      ogUrl: url,
      image: img.image,
      imageWidth: img.imageWidth,
      imageHeight: img.imageHeight,
      imageAlt: modelLabel(p) || String(p.name || ''),
      preloadImage: photos(p)[0] || '',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd: productJsonLd(p, Object.assign({}, c, { site, mode })),
      breadcrumb: breadcrumbJsonLd(productTrail(p, { site, mode })),
    };
  }

  function categoryHead(name, rows, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    const slug = catSlug(name);
    const url = categoryUrl(site, slug, mode);
    const brands = Array.from(new Set((rows || []).map((p) => String(p.brand || '')).filter(Boolean))).slice(0, 8).join(', ');
    const title = `${name} — ${plural(rows.length, 'модель', 'модели', 'моделей')} в каталоге WATIX: купить с доставкой по России`;
    const description = `${name} WATIX: ${plural(rows.length, 'модель', 'модели', 'моделей')} (${brands}). Гарантия продавца 12 месяцев, доставка СДЭК, Почтой России и Яндекс Доставкой по всей России.`;
    const first = imageFields(site, rows && rows.length ? photos(rows[0])[0] : CATALOG_IMAGE);
    return {
      title: clip(title, 120),
      description: clip(description, 220),
      canonical: url,
      ogType: 'website',
      ogUrl: url,
      image: first.image,
      imageWidth: first.imageWidth,
      imageHeight: first.imageHeight,
      imageAlt: String(name || '') + ' — каталог WATIX',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd: collectionJsonLd(name, rows, Object.assign({}, c, { site, mode })),
      breadcrumb: breadcrumbJsonLd(categoryTrail(name, { site, mode })),
    };
  }

  // Коллекция по серии — срез той же полки, а не отдельная страница: адрес live
  // в меню витрины, поэтому и заголовок у него свой. В индекс он не едет
  // (noindex, follow, canonical на каталог), иначе 52 коллекции удвоили бы
  // проиндексированный каталог.
  function seriesHead(name, rows, cfg) {
    const c = cfg || {};
    const n = (rows || []).length;
    return Object.assign(catalogHead(c), {
      title: clip(`${name} — ${plural(n, 'модель', 'модели', 'моделей')} в каталоге WATIX`, 120),
      description: clip(`${name}: ${plural(n, 'модель', 'модели', 'моделей')} WATIX с доставкой по России и гарантией продавца 12 месяцев.`, 220),
      robots: 'noindex, follow',
    });
  }

  function catalogHead(cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const url = catalogUrl(site);
    return {
      title: CATALOG_TITLE,
      description: clip(catalogDescription(c.count), 220),
      canonical: url,
      ogType: 'website',
      ogUrl: url,
      ...imageFields(site, CATALOG_IMAGE),
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd: null,
    };
  }

  // Служебная вкладка на сервере — настоящая страница со своим адресом,
  // поэтому и описание у неё своё, а не переписанный заголовок каталога.
  function tabHead(tab, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    const label = TABS_LABELS[tab] || String(tab || '');
    const url = tabUrl(site, tab, mode);
    return Object.assign(catalogHead({ site }), {
      title: clip(`${label} — WATIX`, 120),
      description: clip(`${label}: условия магазина WATIX. Наличие подтверждает менеджер, доставка по всей России.`, 220),
      canonical: url,
      ogUrl: url,
    });
  }
  // Служебные состояния витрины: адрес существует, но это не контент, а
  // корзина или закладки покупателя. Индексу они не нужны, зато без ответа
  // на такой путь чистый режим вернул бы 404 на живую кнопку меню — а кнопки
  // «Оформить заявку» и «Заявка принята» тоже ведут по адресу.
  const SHELL_TABS = {
    catalog: 'Каталог моделей',
    favorites: 'Избранное',
    cart: 'Корзина',
    orders: 'Статус заказа',
    checkout: 'Оформление заявки',
    'order-success': 'Заявка принята',
  };

  function shellHead(tab, cfg) {
    const c = cfg || {};
    const label = SHELL_TABS[tab] || String(tab || '');
    const head = catalogHead(c);
    return Object.assign(head, {
      title: clip(`${label} — WATIX`, 120),
      description: clip(`${label} витрины WATIX. Полный каталог часов, эхолотов и навигаторов — на главной странице.`, 220),
      robots: tab === 'catalog' ? head.robots : 'noindex, follow',
    });
  }
  function notFoundHead(cfg, label) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    return {
      title: `${label || 'Страница не найдена'} — WATIX`,
      description: `Такой страницы нет: ${label || '404'}. Полный каталог часов, эхолотов и навигаторов — на главной WATIX.`,
      // У мёртвого адреса своего канона нет, и указывать его на каталог — значит
      // объявить каталог дубликатом несуществующей страницы. Практический вред не в
      // этом: страница с canonical на корень перестаёт отдавать 404 краулеру как
      // битый адрес, и в отчёте покрытия Search Console владелец больше не видит
      // ни одной битой ссылки на товар. noindex остаётся — он и есть ответ.
      canonical: '',
      ogType: 'website',
      ogUrl: catalogUrl(site),
      ...imageFields(site, CATALOG_IMAGE),
      robots: 'noindex, follow',
      jsonLd: null,
    };
  }

  function catalogImage(site) { return join(site, CATALOG_IMAGE); }

  // Store- и SearchAction-разметка лежит в тексте страницы (её поля правит
  // владелец), но адреса и контакты внутри неё обязаны совпадать с витриной.
  function storeSchema(raw, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    const mode = c.mode || routeMode(c);
    let obj = null;
    try { obj = JSON.parse(String(raw == null ? '' : raw)); } catch (e) { return null; }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
    // Адрес магазина в разметке — тот же настроенный адрес, что у canonical. Без
    // настройки поля с URL снимаются целиком: относительный «url» в JSON-LD не имеет
    // базы для разрешения, а SearchAction без полного target — битая разметка.
    const configured = isAbsoluteUrl(site);
    if (configured) {
      obj.url = catalogUrl(site);
      obj.image = join(site, CATALOG_IMAGE);
    } else {
      delete obj.url;
      delete obj.image;
    }
    for (const key of ['telephone', 'email']) {
      if (!(key in c)) continue;
      const value = String(c[key] == null ? '' : c[key]).trim();
      if (value) obj[key] = value;
      else delete obj[key];
    }
    // Действие поиска — часть той же настройки: в статичном зеркале блока нет
    // (адреса тогда не было), а у сервера и витрины он обязан появиться вместе
    // с адресом. Правка существующего target не спасала: блок без potentialAction
    // так и оставался без разметки поиска, даже когда владелец адрес настроил.
    const hasAction = obj.potentialAction && typeof obj.potentialAction === 'object';
    if (!configured) {
      delete obj.potentialAction;
    } else {
      // Каталог в чистом режиме живёт в корне сайта: '/catalog' сервер не
      // отдаёт, поэтому и поиск магазина описан по тому же адресу, что и canonical.
      const cat = hrefFor('catalog', null, mode);
      const target = (cat === '/' ? catalogUrl(site) : join(site, cat)) + '?q={search_term_string}';
      if (hasAction) obj.potentialAction.target = target;
      else obj.potentialAction = {
        '@type': 'SearchAction', target, 'query-input': 'required name=search_term_string',
      };
    }
    return obj;
  }

  // Title и description режут публичные поискники, а не мы: обрезаем сами,
  // чтобы в сниппете не осталось «Garmin Fenix 8, Forerunner, In…».
  function clip(s, max) {
    const v = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    if (v.length <= max) return v;
    const cut = v.slice(0, max - 1);
    return cut.slice(0, cut.lastIndexOf(' ') > 40 ? cut.lastIndexOf(' ') : max - 4) + '…';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Разметка блока head между маркерами <!--seo:begin-->/<!--seo:end-->: сервер
  // подставляет её на каждый адрес, витрина правит те же значения при переходе.
  function renderHead(f) {
    // Теги, которые обещают краулеру целый адрес, печатаются только при полном
    // https-адресе: относительный canonical поисковик разрешает от своего URL, а
    // og:url соцсеть — от адреса шарящей страницы. Без настройки адреса их нет вовсе.
    const canonical = isAbsoluteUrl(f.canonical) ? String(f.canonical).trim() : '';
    const ogUrl = isAbsoluteUrl(f.ogUrl) ? String(f.ogUrl).trim() : '';
    const ogImage = isAbsoluteUrl(f.image) ? String(f.image).trim() : '';
    const dims = [];
    if (ogImage) {
      if (f.imageWidth && f.imageHeight) {
        dims.push(`<meta property="og:image:width" content="${Number(f.imageWidth)}" />`);
        dims.push(`<meta property="og:image:height" content="${Number(f.imageHeight)}" />`);
      }
      const imgType = imageType(ogImage);
      if (imgType) dims.push(`<meta property="og:image:type" content="${imgType}" />`);
      const imgAlt = clip(f.imageAlt || f.title || '', 120);
      if (imgAlt) dims.push(`<meta property="og:image:alt" content="${esc(imgAlt)}" />`);
    }
    const preload = preloadImageHref(f.preloadImage);
    const lines = [
      ...(preload ? [`<link rel="preload" as="image" href="${esc(preload)}" fetchpriority="high" />`] : []),
      `<title>${esc(f.title)}</title>`,
      `<meta name="description" content="${esc(f.description)}" />`,
      // Пустой canonical — это не «канон на пустоту», а отсутствие канона: тег с
      // href="" поисковик читает как ссылку на сам адрес страницы.
      ...(canonical ? [`<link rel="canonical" href="${esc(canonical)}" />`] : []),
      `<meta name="robots" content="${esc(f.robots)}" />`,
      `<meta property="og:title" content="${esc(f.title)}" />`,
      `<meta property="og:type" content="${esc(f.ogType)}" />`,
      ...(ogUrl ? [`<meta property="og:url" content="${esc(ogUrl)}" />`] : []),
      ...(ogImage ? [`<meta property="og:image" content="${esc(ogImage)}" />`] : []),
    ].concat(dims).concat([
      `<meta property="og:description" content="${esc(f.description)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      ...(ogUrl ? [`<meta name="twitter:url" content="${esc(ogUrl)}" />`] : []),
      `<meta name="twitter:title" content="${esc(f.title)}" />`,
      `<meta name="twitter:description" content="${esc(f.description)}" />`,
      ...(ogImage ? [`<meta name="twitter:image" content="${esc(ogImage)}" />`] : []),
    ]);
    return lines.join('\n');
  }

  // Sitemap без настроенного адреса не строится: `<loc>` по схеме обязан быть
  // абсолютным URL, а выдуманный хост перечислять в 407 записях значит отправить
  // краулера на 404. Файл остаётся корректным пустым `<urlset>` с объяснением —
  // сервер в этом состоянии отвечает на /sitemap.xml не файлом, а 503.
  const SITEMAP_UNCONFIGURED = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<!-- Адрес витрины не настроен: задайте «Адрес сайта» в админке бота или SHOP_URL\n'
    + '     в .env и перезапустите сервер. Карта сайта перечисляет полные URL, а выдуманный\n'
    + '     домен ведёт в никуда — вместе с адресом не публикуются canonical и og:url. -->\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n';

  function sitemapConfigured(cfg) {
    const c = cfg || {};
    return isAbsoluteUrl(c.site || siteUrl(c));
  }

  function sitemapXml(rows, cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    if (!isAbsoluteUrl(site)) return SITEMAP_UNCONFIGURED;
    const mode = c.mode || routeMode(c);
    const byCat = new Map();
    for (const p of rows || []) {
      const k = String(p.category || '');
      byCat.set(k, (byCat.get(k) || 0) + 1);
    }
    const urls = [catalogUrl(site)];
    const slugs = categorySlugMap([...byCat.keys()]);
    for (const [name, n] of byCat) {
      if (!n) continue;
      urls.push(categoryUrl(site, slugs[name], mode));
    }
    for (const t of TABS) urls.push(tabUrl(site, t, mode));
    for (const p of rows || []) urls.push(productUrl(site, p.id, mode));
    // lastmod, changefreq и priority мы не заполняем: у моделей нет колонки
    // изменения, а дата публикации всего файла — не дата каждой страницы.
    // Выдуманная дата в 407 записях обнуляет доверие к sitemap целиком.
    const body = urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n');
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '\n</urlset>\n';
  }

  function robotsTxt(cfg) {
    const c = cfg || {};
    const site = c.site || siteUrl(c);
    // Строка Sitemap указывает на файл, который без адреса витрины нечем наполнить,
    // поэтому в этом состоянии её просто нет — как и на /sitemap.xml, где сервер
    // отвечает 503, а не пустой список.
    const sitemap = isAbsoluteUrl(site) ? `\nSitemap: ${join(site, '/sitemap.xml')}\n` : '';
    return `User-agent: *\nAllow: /\n\n# Заявки покупателя лежат в /api/*, а не в HTML: в индекс им не надо.\nDisallow: /api/\nDisallow: /healthz\nDisallow: /health\n${sitemap}`;
  }

  return {
    CATEGORY_SLUGS, ALL_CATEGORY, ALL_CATEGORY_SLUG, ALL_SERIES, ALL_SERIES_SLUG, TABS, CATALOG_IMAGE, plural, CATALOG_TITLE, catalogDescription,
    slugify, catSlug, slugToCat, seriesSlug, slugToSeries, normalizeSiteUrl, siteUrl, isAbsoluteUrl, safeLink, routeMode, join,
    sitePath, navHref,
    catalogUrl, productUrl, categoryUrl, tabUrl, hrefFor, money, availability,
    safeImageSrc, photos, knownDims, imageFields, imageType, imageSize, modelLabel, productDescription, productJsonLd, collectionJsonLd, breadcrumbJsonLd, preloadImageHref,
    productHead, categoryHead, seriesHead, catalogHead, notFoundHead, catalogImage, clip, esc,
    renderHead, storeSchema, sitemapXml, sitemapConfigured, SITEMAP_UNCONFIGURED, robotsTxt, tabHead, TABS_LABELS, SHELL_TABS, shellHead,
  };
});
