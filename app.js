// ponytail: gid'ы листов захардкожены — если лист пересоздать, поменять тут (книга 13 — копия книги 15, gid'ы общие, у «Трасс» тоже; «Команды» добавлены в каждую отдельно)
const GIDS = { results: 0, points: 1648388688, charters: 2087979315, drivers: 714264185, stages: 194630197, penalties: 807303105, tracks: 1227202601 };
// Чемпионаты: у каждого своя книга, статистика не смешивается.
// numbers — есть рисованные номера: numbers/<чемпионат>/<номер>.webp
// logos — папка с логотипами команд этого сезона: logos/<logos>/
// cars — спонсорские названия машин, подпись на снимке вместе с маркой: «M&M's Toyota»; номера нет в списке (машина без спонсора) — название команды
// carPics — есть снимки машин: cars/<чемпионат>/<номер>.webp
// yearDates — даты в книге с годом (ДД/ММ/ГГГГ): колонки чартеров без года — остатки старой книги, не сезоны
const CHAMPS = {
  13: { title: 'NASCAR 13', sheet: '17L0NPGkDfsw8gcdUOJYMxr9E9AZLnsYIZ2iqaxjtf48', gids: { ...GIDS, teams: 780066787 }, yearDates: true, numbers: true, logos: 2013, carPics: true, cars: {
    '07': 'Speed Energy', 1: "McDonald's", 2: 'Miller Lite', 5: 'Farmers Insurance', 6: 'EcoBoost', 7: 'Florida Lottery', 9: 'DeWalt',
    10: 'GoDaddy', 11: 'FedEx Express', 12: 'SKF', 13: 'GEICO', 14: 'Bass Pro Shops / Mobil 1', 15: 'Peak / 5-hour Energy', 16: '3M',
    17: 'Best Buy', 18: "M&M's", 20: 'Dollar General', 21: 'Motorcraft / Quick Lane', 22: 'Shell / Pennzoil', 24: 'Drive to End Hunger', 27: 'Menards',
    29: 'Budweiser / Rheem', 30: 'Lean1', 31: 'Caterpillar', 33: 'Honey Nut Cheerios', 34: 'Detail Doctor', 38: "Love's Travel Stops",
    39: 'Quicken Loans', 42: 'Target / Axe', 43: 'Smithfield', 47: 'USO Honoring Our Heroes', 48: "Lowe's", 51: 'Guy Roofing', 55: "Aaron's Dream Machine",
    56: 'NAPA Auto Parts', 78: 'Furniture Row / Denver Mattress', 83: 'Burger King / Dr Pepper', 88: 'National Guard', 93: 'Burger King / Dr Pepper',
    95: 'Dish', 98: 'K-Love', 99: 'Fastenal',
  } },
  15: { title: 'NASCAR 15', sheet: '1tU9nmUWE7VytROzZ7hfFBosGr688D_T6j00x1pvEHC8', gids: { ...GIDS, teams: 1973256295 }, numbers: true, logos: 2015, cars: {
    1: "McDonald's", 2: 'Miller Lite', 3: 'Dow', 4: "Jimmy John's", 5: 'Farmers Insurance', 6: 'AdvoCare', 7: 'Nikko / Toy State', 9: 'Medallion Bank',
    10: 'GoDaddy', 11: 'FedEx', 13: 'GEICO', 14: 'Bass Pro Shops / Mobil 1', 15: '5-hour Energy', 16: 'Ortho', 17: 'Zest', 18: "M&M's Crispy", 19: 'Arris',
    20: 'Dollar General', 21: 'Motorcraft / Quick Lane', 22: 'Shell / Pennzoil', 23: 'Dr Pepper', 24: '3M', 25: 'NAPA Auto Parts', 26: 'Maxim Fantasy Sports',
    27: 'Menards', 31: 'Caterpillar', 32: 'CorvetteParts.net', 33: 'Cheerios', 34: 'CSX Play It Safe', 35: 'Rinnai', 38: "Love's Travel Stops",
    41: 'Haas Automation', 42: 'Target', 43: 'Smithfield', 46: 'Pilot Flying J', 47: "Kingsford / Bush's Beans", 48: "Lowe's", 51: 'Brandt',
    55: "Aaron's Dream Machine", 66: 'LandCastle Title', 78: 'Furniture Row / Denver Mattress', 88: 'Nationwide', 95: 'Thrivent Financial', 98: 'Curb Records',
  } },
};
const DEFAULT_CHAMP = '13', LEGACY_CHAMP = '15'; // ссылки без «c» сделаны, когда был только NASCAR 15
// Тип и длина круга (мили) — по «Названию трассы» из листа «Трассы»; новая трасса без записи здесь покажется без типа
const TRACK_TYPES = { ss: ['Суперспидвей', 'Суперспидвеи'], big: ['Большой овал', 'Большие овалы'], mid: ['Средний овал', 'Средние овалы'], short: ['Короткий овал', 'Короткие овалы'], road: ['Дорожная', 'Дорожные'] };
const TRACK_INFO = {
  'Daytona': ['ss', 2.5], 'Talladega': ['ss', 2.66],
  'Pocono': ['big', 2.5], 'Indianapolis': ['big', 2.5], 'Michigan': ['big', 2], 'Auto Club': ['big', 2],
  'Charlotte': ['mid', 1.5], 'Texas': ['mid', 1.5], 'Kansas': ['mid', 1.5], 'Atlanta': ['mid', 1.54], 'Las Vegas': ['mid', 1.5],
  'Chicagoland': ['mid', 1.5], 'Homestead-Miami': ['mid', 1.5], 'Kentucky': ['mid', 1.5], 'Darlington': ['mid', 1.366],
  'Phoenix': ['short', 1], 'Dover': ['short', 1], 'New Hampshire': ['short', 1.058], 'Richmond': ['short', 0.75], 'Bristol': ['short', 0.533], 'Martinsville': ['short', 0.526],
  'Sonoma': ['road', 1.99], 'Watkins Glen': ['road', 2.45],
};
const SLOTS = 8;
const NEXT = 'next';
// Запасные короткие имена и цвета — когда в листе «Команды» они не заполнены
const TEAM_STYLE = {
  'Team Penske': ['Penske', '#ffd23f'], 'Roush Fenway Racing': ['Roush Fenway', '#4fb477'],
  'JTG Daugherty Racing': ['JTG', '#ff9a3c'], 'Wood Brothers Racing': ['Wood Bros', '#e8e2cf'],
  'Furniture Row': ['Furniture Row', '#d98a5b'], 'Leavine Family': ['Leavine', '#9ad0f5'],
  'Chip Ganassi Racing': ['Ganassi', '#ff7aa8'], 'Stewart-Haas Racing': ['Stewart-Haas', '#c3c9d1'],
  'Michael Waltrip Racing': ['MWR', '#6fe0d0'], 'Joe Gibbs Racing': ['Joe Gibbs', '#34c77b'],
  'Hendrick Motorsports': ['Hendrick', '#5b8cff'], 'Richard Childress Racing': ['Childress', '#ff5a4e'],
  'Germain Racing': ['Germain', '#7fc4b8'], 'BK Racing': ['BK Racing', '#e0a05a'],
  'Front Row Motorsports': ['Front Row', '#3fa9f5'], 'HScott Motorsports': ['HScott', '#b89adb'],
  'Richard Petty Motorsports': ['Petty', '#35b6ff'], 'Tommy Baldwin Racing': ['Baldwin', '#d7263d'], 'Go FAS Racing': ['Go FAS', '#f2c14e'],
  // названия сезона 2013 (NASCAR 13)
  'Penske Racing': ['Penske', '#ffd23f'], 'Earnhardt Ganassi Racing': ['Ganassi', '#ff7aa8'], 'FAS Lane Racing': ['FAS Lane', '#f2c14e'],
  'Phoenix Racing': ['Phoenix', '#e8743b'], 'Swan Racing': ['Swan', '#8fb8de'], 'Circle Sport': ['Circle Sport', '#a3c644'],
  'NEMCO-Jay Robinson Racing': ['NEMCO', '#c08bd9'],
};
// Команды нет и в запасном списке: имя без «Racing»/«Motorsports», длинное — до последнего слова; цвет — постоянный оттенок из названия
const autoShort = name => { const s = name.replace(/ (Racing|Motorsports)$/, ''); return s.length > 12 ? s.split(' ').at(-1) : s; };
function autoColor(name) {
  const hue = [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 360;
  const ch = n => { const k = (n + hue / 30) % 12; return Math.round(255 * (.62 - .234 * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; // hsl(hue, 62%, 62%)
  return `#${ch(0)}${ch(8)}${ch(4)}`;
}
// Лист «Команды» → запасной список → алгоритм; каждое поле отдельно
const teamStyle = (name, info = DATA?.teamInfo) => {
  const own = info?.get(name), [short, color] = TEAM_STYLE[name] || [];
  return { short: own?.short || short || autoShort(name), color: own?.color || color || autoColor(name) };
};
// Цвет машины — из её строки в «Чартерах» (у машин одной команды разные спонсоры), иначе — цвет команды
const carColor = e => e.color || teamStyle(e.team).color;
// Цвет номера внутри команды: строка выбранного сезона, иначе — с пилотом, иначе — первая с этим номером
const numColor = (es, n, at = seasonOf()?.date ?? DATA.lastDate) => { const m = es.filter(e => e.num === n); return carColor(m.find(e => e.on[at]) || m.find(e => e.driver) || m[0]); };
// «#abc», «aabbcc» → «#aabbcc»; не цвет — пусто
const parseColor = v => { const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(String(v).trim()); return m ? '#' + (m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1]).toLowerCase() : ''; };
// Эмблемы команд (стилизация по логотипам 2015 года): аббревиатура на цвете команды с гоночной полосой
const TEAM_MONO = {
  'Hendrick Motorsports': 'HMS', 'Joe Gibbs Racing': 'JGR', 'Team Penske': 'TP', 'Richard Childress Racing': 'RCR',
  'Stewart-Haas Racing': 'SHR', 'Roush Fenway Racing': 'RFR', 'Chip Ganassi Racing': 'CGR', 'Richard Petty Motorsports': 'RPM',
  'JR Motorsports': 'JRM', 'Front Row Motorsports': 'FRM', 'Furniture Row': 'FRR', 'Michael Waltrip Racing': 'MWR',
  'Wood Brothers Racing': 'WB', 'BK Racing': 'BK', 'Germain Racing': 'GR', 'Go Green Racing': 'GGR', 'HScott Motorsports': 'HSM',
  'JTG Daugherty Racing': 'JTG', 'Leavine Family': 'LFR', 'Philipp Parsons Racing': 'PPR',
  'Tommy Baldwin Racing': 'TBR', 'Go FAS Racing': 'GFR',
  'Penske Racing': 'PR', 'Earnhardt Ganassi Racing': 'EGR', 'FAS Lane Racing': 'FAS', 'Phoenix Racing': 'PHX', 'Swan Racing': 'SW',
  'Circle Sport': 'CS', 'NEMCO-Jay Robinson Racing': 'NEM',
};
const lightHex = hex => { const n = parseInt(hex.slice(1), 16), [r, g, b] = [n >> 16, n >> 8 & 255, n & 255].map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b > .35; };
// Логотипы — имя файла в колонке «Логотип» листа «Команды» (например, Hendrick.png), сами файлы — в папке чемпионата: logos/2013/ или logos/2015/.
// Имя без расширения — пробуются .svg и .png. Пустая ячейка или файла нет — эмблема с буквами.
const logoSrcs = file => (/\.[a-z]+$/i.test(file) ? [file] : [`${file}.svg`, `${file}.png`]).map(f => `logos/${CHAMPS[champ].logos}/${encodeURIComponent(f)}`);
// Файл не нашёлся — следующий вариант из data-next; варианты кончились — буквы
function teamImgFail(img) {
  const [src, ...rest] = img.dataset.next.split('|');
  if (src) { img.dataset.next = rest.join('|'); img.src = src; }
  else img.parentNode.classList.add('noimg');
}
// Номер машины картинкой. Файла нет или он ещё не загрузился — цифры; у чемпионата нет набора — old, прежний вид.
// size: xs — списки у производителей, s — таблицы, m — списки, l — карточки, xl — шапки окон
const door = (n, color, size, old, attr = '') => CHAMPS[champ].numbers
  ? `<span class="door door-${size}" style="--c:${color}" ${attr}><img src="numbers/${champ}/${encodeURIComponent(n)}.webp" alt="#${esc(n)}" onload="this.parentNode.classList.add('ok')" onerror="this.parentNode.classList.add('noimg')"><b aria-hidden="true">#${esc(n)}</b></span>`
  : old;
// Снимок машины с раскраской в рамке, как карточка гонщика в игре. Файла нет — большая рамка убирается, маленькая остаётся с подписью.
// team — подписать команду (в окне пилота её нет в шапке)
// small — маленькая карточка, открывает окно машины; значение — подпись под снимком (сезоны, пилот)
// free — на машине никто не ездит: снимок бледнее
const carPhoto = (e, { team = false, small = '', free = false } = {}) => {
  if (!e || !CHAMPS[champ].carPics) return '';
  const sponsor = CHAMPS[champ].cars[e.num], name = `${sponsor || e.team} ${e.maker}`.trim();
  const own = team && sponsor ? e.team : ''; // без спонсора команда уже стоит в названии
  const c = carColor(e), tag = small ? 'a' : 'figure';
  return `<${tag} class="snap${small ? ' snap-s' : ''}${free ? ' snap-free' : ''}${lightHex(c) ? ' snap-lt' : ''}" style="--c:${c}"${small ? ` href="#" data-car="${esc(e.num)}"` : ''}><span class="snap-in">
    <b class="snap-name">${esc(name)}</b>
    <span class="snap-pic"><img src="cars/${champ}/${encodeURIComponent(e.num)}.webp" width="1400" height="420" alt="Машина #${esc(e.num)}, ${esc(e.team)}" onerror="${small ? "this.style.visibility = 'hidden'" : "this.closest('.snap').remove()"}"></span>
    ${small ? '' : `<img class="snap-logo" src="champs/${champ}.webp" width="480" height="260" alt="">`}${own ? `<span class="snap-team">${esc(own)}</span>` : ''}${small ? `<span class="snap-sub">${small}</span>` : ''}
  </span></${tag}>`;
};
const teamLogo = (team, color) => {
  const file = DATA.teamInfo.get(team)?.logo, [src, ...next] = file ? logoSrcs(file) : [];
  return `<span class="tl${src ? '' : ' noimg'}" title="${esc(team)}">${src ? `<img class="tl-img" src="${esc(src)}" data-next="${esc(next.join('|'))}" alt="${esc(team)}" loading="lazy" onerror="teamImgFail(this)">` : ''}${teamBadge(team, color)}</span>`;
};
const teamBadge = (team, color = teamStyle(team).color) => {
  const own = DATA?.teamInfo.get(team)?.short;
  const mono = (/^[A-ZА-Я\d]{2,4}$/.test(own) && own) || TEAM_MONO[team] || team.split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase();
  const fg = lightHex(color) ? '#141414' : '#ffffff';
  return `<svg class="tlogo" viewBox="0 0 40 40" role="img" aria-label="${esc(team)}"><title>${esc(team)}</title>` +
    `<rect width="40" height="40" fill="${color}"/><path d="M27 0h7L16 40H9z" fill="${fg}" opacity=".14"/>` +
    `<text x="20" y="${mono.length > 2 ? 25 : 26.5}" text-anchor="middle" font-family="Arimo, Helvetica, Arial, sans-serif" font-weight="700" font-size="${mono.length > 2 ? 14 : 18}" fill="${fg}">${mono}</text></svg>`;
};
const MAKER_VAR = { Ford: '--s1', Chevrolet: '--s4', Toyota: '--s8' }; // Ford синий, Chevrolet жёлтый, Toyota красный
// Логотипы марок — Simple Icons (jsdelivr), окрашиваются маской в цвет марки
const MAKER_ICON = { Ford: 'ford', Chevrolet: 'chevrolet', Toyota: 'toyota' };
const makerLogo = m => MAKER_ICON[m]
  ? `<i class="mlogo" style="--logo:url(https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${MAKER_ICON[m]}.svg);color:var(${MAKER_VAR[m]})" role="img" aria-label="${m}" title="${m}"></i>`
  : String(m ?? '—');

// ---------- загрузка ----------
function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

async function sheet(id, gid) {
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`, { cache: 'no-store' });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return parseCSV(await r.text());
}

const isTrue = v => String(v).trim().toUpperCase() === 'TRUE';
// Дата — ДД/ММ или ДД/ММ/ГГГГ. Без года все сезоны считаются одним годом
const DATE_Y = /^(\d{1,2})[./](\d{1,2})[./](\d{4}|\d{2})$/;
const dateKey = d => { const [dd, mm, yy] = String(d).split(/[./]/).map(Number); return (yy || 0) * 10000 + (mm || 0) * 100 + (dd || 0); };
// Дату с годом приводим к одному виду, чтобы «Результаты» и «Чартеры» совпали; дату без года не трогаем
const normDate = d => { const m = DATE_Y.exec(d); return m ? `${m[1].padStart(2, '0')}/${m[2].padStart(2, '0')}/${m[3].length === 2 ? '20' + m[3] : m[3]}` : d; };
// Дата без года → та же дата с годом, если в книге она одна («10/09» → «10/09/2026»); нет такой или их несколько — остаётся как есть
function yearResolver(dates) {
  const byDay = new Map(), day = d => dateKey(d) % 10000;
  for (const d of dates) if (DATE_Y.test(d)) byDay.set(day(d), (byDay.get(day(d)) || new Set()).add(d));
  return d => { const full = /^\d{1,2}[./]\d{1,2}$/.test(d) && byDay.get(day(d)); return full && full.size === 1 ? [...full][0] : d; };
}
const isToday = d => { const [dd, mm, yy] = String(d).split(/[./]/).map(Number), t = new Date(); return dd === t.getDate() && mm === t.getMonth() + 1 && (!yy || yy === t.getFullYear()); };
const dm = d => String(d).replace(DATE_Y, '$1/$2'); // на экране — без года

// ---------- расчёт ----------
// Время записано цифрами: последние 2 — сотые, перед ними 2 — секунды, остальное — минуты (123456 → 12:34.56)
function parseTime(v) {
  const d = String(v ?? '').replace(/\D/g, '');
  if (!d || !+d) return null;
  const n = d.padStart(5, '0');
  return (+n.slice(0, -4)) * 60 + (+n.slice(-4, -2)) + (+n.slice(-2)) / 100;
}
function fmtTime(t) {
  if (t == null) return '—';
  const m = Math.floor(t / 60), s = (t - m * 60).toFixed(2);
  return m ? `${m}:${s.padStart(5, '0')}` : s;
}
// Первая строка листа — заголовок; колонки ищутся по имени, поэтому их можно переставлять и вставлять новые.
// spec: { поле: /заголовок/ } (поле с «?» на конце — необязательное). Нет обязательной колонки — понятная ошибка.
function sheetRows(rows, spec, sheet) {
  const head = (rows[0] || []).map(h => String(h).trim().toLowerCase());
  const idx = {};
  for (const [key, re] of Object.entries(spec)) {
    const field = key.replace(/\?$/, ''), i = head.findIndex(h => re.test(h));
    if (i < 0 && !key.endsWith('?')) {
      const p = re.source.replace(/^\^/, '').split('|')[0].replace(/\$$/, '');
      throw new Error(`в листе «${sheet}» нет колонки «${p[0].toUpperCase() + p.slice(1)}…»`);
    }
    idx[field] = i;
  }
  const list = rows.slice(1).map(r => Object.assign(Object.fromEntries(Object.entries(idx).map(([f, i]) => [f, i < 0 ? '' : String(r[i] ?? '').trim()])), { _r: r }));
  return Object.assign(list, { head, last: Math.max(...Object.values(idx)) });
}

function parse({ results, points, charters, teams, drivers, stages, penalties, tracks: trackRows }, { yearDates } = {}) {
  const ids = {}, names = {};
  for (const { id, disp } of sheetRows(drivers, { id: /^имя/, disp: /^отображ/ }, 'Гонщики')) {
    if (!id) continue;
    const d = disp || id;
    names[id] = d;
    for (const a of [id, d, d.replace(/[()]/g, '').trim()]) ids[a.toLowerCase()] = ids[a.toLowerCase()] || id;
  }
  const resolve = n => { n = String(n || '').trim(); return n && (ids[n.toLowerCase()] || n); };

  const placePts = {}; let winBonus = 0, leadBonus = 1, mostBonus = 2;
  for (const { place, pts } of sheetRows(points, { place: /^место/, pts: /^очки/ }, 'Очковая система')) {
    const n = Number(pts.replace(',', '.')) || 0, key = place.toLowerCase();
    if (/^\d+$/.test(key)) placePts[+key] = n;
    else if (key.startsWith('побед')) winBonus = n;
    else if (key.startsWith('наиб')) mostBonus = n;
    else if (key.startsWith('лидир')) leadBonus = n;
  }

  // Всё о гонке (дата, номер, этап, зачётность) — только из «Этапов»; «Результаты» и «Штрафы» ссылаются на неё сквозным номером
  const races = new Map(), noStage = new Set(), stageDates = [];
  for (const r of sheetRows(stages, { id: /^скв/, date: /^дата/, no: /^номер/, track: /^этап/, counted: /^зач/, 'note?': /^примеч/, 'place?': /^трасса/ }, 'Этапы')) {
    if (r.date) stageDates.push(normDate(r.date)); // и у строк, где этап ещё не вписан: новая дата — прошлый сезон закончен
    if (r.track) races.set(r.id, { id: r.id, date: normDate(r.date), no: +r.no || 0, track: r.track, counted: isTrue(r.counted), place: r.place, note: r.note, penalties: [], rows: [] });
  }
  for (const r of sheetRows(results, { id: /^скв/, pos: /^место/, 'dnf?': /^dnf/, who: /^гонщ/, laps: /^лидир/, 'time?': /^общее время|^время/, 'lap?': /^лучш/ }, 'Результаты')) {
    const who = resolve(r.who);
    if (!who || !r.pos) continue;
    if (!races.has(r.id)) { noStage.add(r.id); continue; }
    const reason = /[a-zа-яё]/i.test(r.time) ? r.time : '';
    const gap = !reason && r.time.startsWith('+'); // «+0123» — отставание 1.23 с, общее время неизвестно
    races.get(r.id).rows.push({ who, pos: +r.pos, srcPos: +r.pos, dnf: isTrue(r.dnf) || !!reason, dnfReason: reason, laps: Number(r.laps.replace(',', '.')) || 0, time: reason || gap ? null : parseTime(r.time), gap: gap ? parseTime(r.time) : null, lap: parseTime(r.lap) });
  }
  if (noStage.size) console.warn('Нет в листе «Этапы»:', [...noStage]);
  for (const r of sheetRows(penalties, { id: /^скв/, who: /^винов/, 'victim?': /^пострад/, n: /^штраф/, 'note?': /^примеч/ }, 'Штрафы')) {
    const race = races.get(r.id), n = Number(r.n) || 0;
    if (race && r.who && n) race.penalties.push({ who: resolve(r.who), victim: resolve(r.victim), n, note: r.note });
  }

  const tracks = new Map();
  for (const t of sheetRows(trackRows, { no: /^номер/, name: /^название/, 'logo?': /^картинка лого/, 'map?': /^картинка трассы/ }, 'Трассы'))
    if (t.name) { const [type = '', miles = null] = TRACK_INFO[t.name] || []; tracks.set(t.name, { name: t.name, no: +t.no || 0, logo: t.logo, map: t.map, type, miles }); }

  const teamInfo = new Map();
  for (const t of sheetRows(teams, { maker: /^производ|^постав/, team: /^команд/, 'short?': /^сокращ/, 'color?': /^цвет/, 'logo?': /^логотип/ }, 'Команды'))
    if (t.team) teamInfo.set(t.team, { maker: t.maker, short: t.short, color: parseColor(t.color), logo: t.logo });

  // Чартеры: после служебных колонок идут сезоны (заголовок — дата);
  // колонка без заголовка, но с отметками — следующий сезон
  const ch = sheetRows(charters, { team: /^команд/, 'color?': /^цвет/, 'full?': /^фулл|^full/, num: /^№$/, driver: /^гонщ/ }, 'Чартеры');
  const cols = ch.head.map((h, i) => i > ch.last && ((yearDates ? DATE_Y : /^\d{1,2}[./]\d{1,2}/).test(h) ? normDate(h) : !h && ch.some(r => isTrue(r._r[i])) ? NEXT : null));
  // В «Этапах» дата может быть с годом, а в шапке «Чартеров» — без (или наоборот): это один и тот же сезон
  const withYear = yearResolver([...[...races.values()].map(s => s.date), ...cols.filter(c => c && c !== NEXT)]);
  cols.forEach((c, i) => { if (c && c !== NEXT) cols[i] = withYear(c); });
  for (const s of races.values()) s.date = withYear(s.date);
  const entries = ch.filter(r => r.num).map(r => ({
    maker: teamInfo.get(r.team)?.maker || '', team: r.team, color: parseColor(r.color), num: r.num, driver: cols.some(Boolean) ? resolve(r.driver) : '', // сезонов на листе нет — состав ещё не заполнен
    full: isTrue(r.full), // фулл-тайм: на машину выдан чартер
    on: Object.fromEntries(cols.map((c, i) => c && [c, isTrue(r._r[i])]).filter(Boolean)),
  }));
  const noTeam = [...new Set(entries.map(e => e.team))].filter(t => !teamInfo.has(t));
  if (noTeam.length) console.warn('Нет в листе «Команды»:', noTeam);
  const charterDates = [...new Set(cols.filter(c => c && c !== NEXT))].sort((a, b) => dateKey(a) - dateKey(b));
  const hasNext = cols.includes(NEXT);

  const list = [...races.values()].filter(s => s.rows.length)
    .sort((a, b) => dateKey(a.date) - dateKey(b.date) || a.no - b.no || a.id - b.id);
  const unmatched = new Set();
  for (const s of list) {
    s.rows.sort((a, b) => a.pos - b.pos);
    // Штраф: виновник опускается на n мест (не ниже последнего), обойдённые им поднимаются на одно; пропуски в протоколе остаются
    const lastPos = s.rows.at(-1).pos;
    for (const p of s.penalties) {
      const row = s.rows.find(r => r.who === p.who);
      if (!row) continue;
      const from = row.pos, to = Math.min(from + p.n, lastPos);
      for (const r of s.rows) if (r.pos > from && r.pos <= to) r.pos--;
      Object.assign(row, { pos: to, origPos: row.srcPos, penalty: p.n, penaltyNote: p.note });
      s.rows.sort((a, b) => a.pos - b.pos);
    }
    // «Лидирование» — круги: лидировал хотя бы круг → +leadBonus, больше всех кругов в гонке → +mostBonus (при равенстве — всем)
    // если все лидировавшие прошли поровну кругов (и лидеров больше одного) — «больше всех» нет ни у кого
    const leaders = s.rows.filter(r => r.laps > 0);
    const allTied = leaders.length > 1 && leaders.every(r => r.laps === leaders[0].laps);
    const maxLaps = allTied ? Infinity : Math.max(0, ...s.rows.map(r => r.laps));
    const laps = s.rows.map(r => r.lap).filter(v => v != null);
    s.fastestLap = laps.length ? Math.min(...laps) : null;
    const fin = [...s.rows].filter(r => r.time != null && !r.dnf).sort((a, b) => a.srcPos - b.srcPos); // финишный порядок до штрафов
    s.leaderTime = fin[0]?.time ?? null;
    s.gapsOnly = s.leaderTime == null && s.rows.some(r => r.gap != null); // записаны только отставания
    fin.forEach((r, i) => { r.lapsDown = i && r.time < fin[i - 1].time ? fin[i - 1].lapsDown + 1 : i ? fin[i - 1].lapsDown : 0; });
    for (const r of s.rows) {
      r.lead = r.laps > 0; r.most = r.lead && r.laps === maxLaps;
      r.bonus = r.most ? mostBonus : r.lead ? leadBonus : 0;
      r.fastest = r.lap != null && r.lap === s.fastestLap;
      r.perfect = r.pos === 1 && r.most; // идеальная гонка: победа + наибольший бонус за лидирование
      r.pts = s.counted ? round((placePts[r.pos] || 0) + (r.pos === 1 ? winBonus : 0) + r.bonus) : 0; // вне зачёта — без очков
      r.race = s;
      r.ch = entries.find(e => e.driver === r.who && e.on[s.date]) || null;
      if (!r.ch) unmatched.add(`${r.who} ${s.date}`);
    }
  }
  if (unmatched.size) console.warn('Без чартера:', [...unmatched]);
  const timed = new Set(list.filter(s => s.rows.some(r => r.time != null || r.gap != null)).map(s => s.date));
  for (const s of list) s.lapsKnown = timed.has(s.date);
  const lastStage = Math.max(0, ...stageDates.map(d => dateKey(withYear(d))));
  return { list, entries, lastStage, teamInfo, tracks, charterDates, hasNext, names, winBonus, placePts, leadBonus, mostBonus };
}

// Очки бывают дробными: убирает хвосты вида 0.30000000000000004
const round = n => Math.round(n * 100) / 100;
function statsOf(rows) {
  rows = rows.filter(r => r.race.counted);
  const best = rows.reduce((b, r) => !b || r.pos < b.pos ? r : b, null);
  return {
    starts: rows.length, pts: round(rows.reduce((a, r) => a + r.pts, 0)),
    wins: rows.filter(r => r.pos === 1).length, podiums: rows.filter(r => r.pos <= 3).length,
    dnf: rows.filter(r => r.dnf).length,
    led: rows.filter(r => r.lead).length, most: rows.filter(r => r.most).length, perfect: rows.filter(r => r.perfect).length,
    avg: rows.length ? rows.reduce((a, r) => a + r.pos, 0) / rows.length : null, best,
    bestCount: best ? rows.filter(r => r.pos === best.pos).length : 0,
    places: rows.reduce((p, r) => (p[r.pos] = (p[r.pos] || 0) + 1, p), []),
  };
}

// Очки, затем больше побед, вторых мест, третьих… Полное равенство → 0
function byStandings(a, b) {
  if (b.pts !== a.pts) return b.pts - a.pts;
  for (let p = 1, n = Math.max(a.places.length, b.places.length); p < n; p++) {
    const d = (b.places[p] || 0) - (a.places[p] || 0);
    if (d) return d;
  }
  return 0;
}
// Сортирует и проставляет rank; при полной ничьей позиция общая («1, 2, 2, 4»)
function rankAll(list, name) {
  list.sort((a, b) => byStandings(a, b) || name(a).localeCompare(name(b), 'ru'));
  list.forEach((x, i) => x.rank = i && !byStandings(list[i - 1], x) ? list[i - 1].rank : i + 1);
  return list;
}

function summarize(list) {
  const counted = list.filter(s => s.counted);
  const names = [...new Set(list.flatMap(s => s.rows.map(r => r.who)))];
  const table = (n, races = counted) => {
    const rows = races.slice(0, n).flatMap(s => s.rows);
    return rankAll(names.map(who => ({ who, ...statsOf(rows.filter(r => r.who === who)) })), x => x.who);
  };
  const now = table(counted.length);
  const progress = Object.fromEntries(names.map(n => [n, []]));
  list.forEach((_, i) => table(i + 1, list).forEach(d => progress[d.who].push(d.pts)));
  return { list, counted, standings: now, progress };
}

// Сезон = все гонки одной даты; чемпион — первый в зачёте сезона
function build(P) {
  const { list, entries } = P;
  const by = new Map();
  for (const s of list) by.has(s.date) ? by.get(s.date).push(s) : by.set(s.date, [s]);
  for (const d of P.charterDates) if (!by.has(d)) by.set(d, []); // сезон из чартеров, гонок ещё нет
  const seasons = [...by].sort(([a], [b]) => dateKey(a) - dateKey(b)).map(([date, stages], i) => ({ key: date, n: i + 1, date, ...summarize(stages) }));
  const titles = {}, rank = {};
  for (const s of seasons) {
    // Сезон длится один день. Не доигран — ещё не начатый или сегодняшний, пока в «Этапах» нет даты позже
    s.live = !s.list.length || (isToday(s.date) && P.lastStage <= dateKey(s.date));
    // без зачётных гонок у всех поровну — 0 очков, чемпиона нет
    s.champs = s.counted.length ? s.standings.filter(d => d.rank === 1).map(d => d.who) : [];
    s.champ = s.champs.length ? s.standings[0] : undefined;
    if (!s.live) for (const w of s.champs) titles[w] = (titles[w] || 0) + 1;
    rank[s.date] = Object.fromEntries(s.standings.map(d => [d.who, d]));
  }
  const rows = list.flatMap(s => s.rows);
  const all = { key: 'all', ...summarize(list) };

  const teams = new Map(), makers = new Map();
  for (const e of entries) {
    if (!teams.has(e.team)) teams.set(e.team, { name: e.team, makers: new Set(), entries: [], ...teamStyle(e.team, P.teamInfo) });
    if (e.maker) teams.get(e.team).makers.add(e.maker);
    teams.get(e.team).entries.push(e);
    if (e.maker && !makers.has(e.maker)) makers.set(e.maker, { name: e.maker });
  }
  for (const t of teams.values()) { t.rows = rows.filter(r => r.ch?.team === t.name); t.stats = statsOf(t.rows); }
  for (const m of makers.values()) { m.rows = rows.filter(r => r.ch?.maker === m.name); m.stats = statsOf(m.rows); }
  // Командный зачёт сезона — сумма очков пилотов команды
  const teamRank = {};
  for (const s of seasons) {
    const sums = [...teams.values()].map(t => ({ team: t.name, ...statsOf(t.rows.filter(r => r.race.date === s.date)) }))
      .filter(x => x.starts);
    rankAll(sums, x => x.team);
    teamRank[s.date] = Object.fromEntries(sums.map(x => [x.team, x]));
  }
  // Гонки и рекорд трассы — всегда за всё время, вместе с внезачётными
  for (const t of P.tracks.values()) {
    t.races = list.filter(s => s.place === t.name);
    t.record = t.races.filter(s => s.fastestLap != null).reduce((a, s) => !a || s.fastestLap < a.fastestLap ? s : a, null);
  }
  const noTrack = list.filter(s => !P.tracks.has(s.place));
  if (noTrack.length) console.warn('В листе «Этапы» не выбрана трасса:', noTrack.map(s => `${s.id} ${s.track}`));
  const pilots = new Map(all.standings.map(d => [d.who, d]));
  const lastDate = seasons.at(-1)?.date;
  return { ...P, seasons, titles, rank, all, rows, teams, makers, teamRank, pilots, lastDate };
}

// ---------- помощники ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
const css = v => getComputedStyle(document.querySelector('.chart-box') || document.documentElement).getPropertyValue(v).trim(); // цвета графиков — от плашки: рамка сайта тёмная в обеих темах
// Значки — символы из index.html
const ic = (id, label) => `<svg class="ic" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><use href="#i-${id}"/></svg>`;
const CUP = ic('cup', 'титул');
// Заголовок окна: название и голубая строка под ним
const h2 = (title, sub = '') => `<h2>${title}${sub ? ` <small>${sub}</small>` : ''}</h2>`;
const zero = n => n || '<span class="muted">0</span>';
const nm = id => DATA.names[id] || id;
const trackName = t => String(t).replace(/\s*\([^)]*\)/g, '').trim();
const raceName = s => `${trackName(s.track)} · ${dm(s.date)}`;
const tipAttr = lines => `data-tip="${esc(lines.filter(Boolean).join('\n'))}"`;
const plink = id => `<a class="lnk" href="#" data-pilot="${esc(id)}">${esc(nm(id))}</a>`;
const tlink = (team, label, color = teamStyle(team).color) => `<a class="lnk tl" href="#" data-team="${esc(team)}" style="--c:${color}">${label ?? esc(teamStyle(team).short)}</a>`;
const rlink = s => `<a class="lnk" href="#" data-race="${esc(s.id)}">${esc(trackName(s.track))}</a>`;
const carTag = e => e ? `${door(e.num, carColor(e), 's', `<span class="car" style="--c:${carColor(e)}">#${esc(e.num)}</span>`)} ${tlink(e.team, undefined, carColor(e))}` : '<span class="muted">без чартера</span>';
// color в tlink — если ссылка стоит при машине: подчёркивание в цвет машины
// Имя команды: полное, а на узком экране — сокращение
const teamName = team => `<span class="n-full">${esc(team)}</span><span class="n-short">${esc(teamStyle(team).short)}</span>`;
const chOf = (who, date) => DATA.entries.find(e => e.driver === who && e.on[date]) || null;
const champDoor = (who, date, size = 'l') => { const e = chOf(who, date); return e ? door(e.num, carColor(e), size, '') : ''; };
const lastCar = who => chOf(who, DATA.lastDate) || [...DATA.entries].reverse().find(e => e.driver === who && Object.values(e.on).some(Boolean)) || null;
const penText = p => `${nm(p.who)} −${p.n} ${plural(p.n, 'позиция', 'позиции', 'позиций')}${p.victim ? ` в пользу ${nm(p.victim)}` : ''}${p.note ? ` — ${p.note}` : ''}`;
// Фулл-тайм (на машину выдан чартер): метка FT справа снизу
const ftBadge = e => e?.full ? '<i class="ftb" title="Фулл-тайм: чартер выдан">FT</i>' : '';
const FT_LEGEND = '<span><i class="ftb">FT</i> фулл-тайм — на машину выдан чартер</span>';
const posCls = p => p === 1 ? 'c1' : p === 2 ? 'c2' : p === 3 ? 'c3' : p <= 5 ? 'c45' : 'c6';
const medal = rank => rank <= 3 ? ` p${rank}` : '';
const seasonOf = () => DATA.seasons.find(s => s.key === cur) || null;
const scopeRows = rows => cur === 'all' ? rows : rows.filter(r => r.race.date === cur);
const scopeLabel = () => seasonOf() ? `сезон ${seasonOf().n}` : 'все сезоны';
const emptyState = (title, hint) => `<div class="empty-state"><b>${title}</b>${hint ? `<span>${hint}</span>` : ''}</div>`;
const tile = (label, num, hint = '', lead = false, pic = '') => `<div class="card tile${lead ? ' leader' : ''}">${pic}<div class="label">${label}</div><div class="num">${num}</div><div class="hint">${hint}</div></div>`;
const winOrBest = st => st.wins ? { num: st.wins, label: 'Победы', short: plural(st.wins, 'победа', 'победы', 'побед') }
  : st.best ? { num: `P${st.best.pos} <i class="mult">(×${st.bestCount})</i>`, label: 'Лучший результат', short: 'лучший' } : { num: '—', label: 'Победы', short: 'победы' };
// ключ сравнения «победы / лучший результат»: больше побед → выше лучшее место → чаще
const wobKey = st => st.wins ? 1e6 + st.wins : st.best ? 1e3 * (100 - st.best.pos) + st.bestCount : 0;
const statTiles = (st, extra = '') => `<div class="tiles">${extra}
  ${tile(winOrBest(st).label, winOrBest(st).num, st.wins ? `подиумов ${st.podiums}` : st.best ? esc(raceName(st.best.race)) : '')}
  ${tile('Очки', st.pts, `${st.starts} ${plural(st.starts, 'старт', 'старта', 'стартов')}`)}
  ${tile('Ср. место', st.avg == null ? '—' : st.avg.toFixed(1), `сходов ${st.dnf} · лидировал ${st.led}`)}
</div>`;
// Таймлайн: ряд карточек сезонов
const timeline = items => `<div class="tl-row">${items.map(i => `<div class="tl-item${i.sel ? ' sel' : ''}${i.empty ? ' empty' : ''}"${i.at && i.at !== NEXT ? ` data-at="${esc(i.at)}" data-go-season="${esc(i.at)}"${tipAttr([i.at === cur ? 'Выбранный сезон' : 'Показать этот сезон'])}` : ''} style="--c:${i.color || 'var(--line-off)'}">
  <span class="tl-top">${i.top}</span><span class="tl-main">${i.main}</span><span class="tl-sub">${i.sub || '&nbsp;'}</span>${ftBadge(i)}</div>`).join('')}</div>`;

let champ = null, DATA, V, cur = null, tab = null, charts = [], dcharts = [], picked = new Map(), hideEmpty = true, pilotsMode = 'cards';

// ---------- таблицы: сортировка и максимум колонки ----------
const cellVal = td => td ? (td.dataset.v ?? td.textContent.trim()) : '';
const cellNum = td => { if (!td) return null; if (td.dataset.v !== undefined) { const n = td.dataset.v === '' ? NaN : Number(td.dataset.v); return Number.isFinite(n) ? n : null; } const m = td.textContent.replace('−', '-').match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : null; };
// data-move="A,B" data-after="C": колонки A и B переезжают сразу за C (по тексту заголовков).
// Так «Очки» стоят сразу за именем и видны на телефоне без прокрутки таблицы.
function moveCols(t) {
  let anchor = t.dataset.after;
  for (const name of t.dataset.move.split(',')) {
    const head = [...t.tHead.rows[t.tHead.rows.length - 1].cells].map(c => c.textContent.trim());
    const from = head.indexOf(name), to = head.indexOf(anchor);
    if (from < 0 || to < 0) continue;
    for (const r of t.rows) r.cells[to].after(r.cells[from]);
    anchor = name;
  }
}
function enhanceTables(root) {
  root.querySelectorAll('table.data[data-move]').forEach(moveCols);
  root.querySelectorAll('table.data').forEach(t => {
    const ths = [...t.tHead.rows[t.tHead.rows.length - 1].cells], rows = () => [...t.tBodies[0].rows];
    // колонка мест «#» — запоминаем исходные места, чтобы вернуть их при сортировке по «#» или тексту
    const rankCol = ths.findIndex(th => th.textContent.trim() === '#' || th.hasAttribute('data-rankcol'));
    if (rankCol >= 0) rows().forEach(r => { r.cells[rankCol].dataset.r0 = r.cells[rankCol].textContent.trim(); });
    if (!t.classList.contains('nomax')) ths.forEach((th, i) => {
      const mode = th.dataset.best || 'max';
      if (mode === 'none') return;
      const cells = rows().map(r => r.cells[i]).filter(Boolean), nums = cells.map(cellNum);
      const vals = nums.filter(n => n !== null);
      // zero — подсвечиваются только нули, max1 — максимум, если он не меньше 1; оба — даже если значение у всех одно
      if (!vals.length || (mode !== 'zero' && mode !== 'max1' && new Set(vals).size < 2)) return;
      const best = mode === 'zero' ? 0 : mode === 'min' ? Math.min(...vals) : Math.max(...vals);
      if (mode === 'max1' && best < 1) return;
      cells.forEach((c, k) => nums[k] === best && c.classList.add('best'));
    });
    ths.forEach((th, i) => {
      if (th.dataset.sort === 'off') return;
      th.classList.add('sortable');
      th.tabIndex = 0;
      th.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); th.click(); } });
      th.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        const numeric = rows().some(r => cellNum(r.cells[i]) !== null) && rows().every(r => cellNum(r.cells[i]) !== null || !cellVal(r.cells[i]) || cellVal(r.cells[i]) === '—');
        if (i === rankCol) rerank(t, rankCol, -1); // сортировка по «#» — по исходным местам
        const dir = th.dataset.dir === 'desc' ? 'asc' : th.dataset.dir === 'asc' ? 'desc' : (numeric && th.dataset.best !== 'min' && th.dataset.best !== 'none') ? 'desc' : 'asc';
        ths.forEach(x => { delete x.dataset.dir; x.removeAttribute('aria-sort'); }); th.dataset.dir = dir;
        th.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');
        const k = dir === 'asc' ? 1 : -1;
        rows().sort((a, b) => {
          if (numeric) return k * ((cellNum(a.cells[i]) ?? (k > 0 ? Infinity : -Infinity)) - (cellNum(b.cells[i]) ?? (k > 0 ? Infinity : -Infinity)));
          return k * cellVal(a.cells[i]).localeCompare(cellVal(b.cells[i]), 'ru');
        }).forEach(r => t.tBodies[0].appendChild(r));
        rerank(t, rankCol, numeric && i !== rankCol && th.dataset.rank !== 'off' ? i : -1);
      });
    });
  });
}
// Колонка «#» после сортировки: места по выбранному критерию, равные значения делят место (1-2-2-4-4).
// Сортировка по самой «#» или по тексту — исходные места из зачёта.
const shownNum = td => { const m = td.textContent.replace('−', '-').match(/-?\d+([.,]\d+)?/); return m ? Number(m[0].replace(',', '.')) : cellNum(td); };
function rerank(t, rankCol, by) {
  if (rankCol < 0) return;
  let prev, rank;
  [...t.tBodies[0].rows].forEach((r, n) => {
    const c = r.cells[rankCol];
    if (by < 0) rank = +c.dataset.r0;
    else { const v = shownNum(r.cells[by]); if (!n || v !== prev) rank = n + 1; prev = v; }
    c.textContent = rank; c.dataset.v = rank;
    c.classList.remove('p1', 'p2', 'p3');
    if (rank <= 3) c.classList.add('p' + rank);
  });
}

// ---------- подсказки ----------
const tipEl = document.getElementById('tip');
// На тач-экранах наведения нет: подсказка открывается тапом и выезжает снизу панелью
const touch = matchMedia('(hover: none)');
const hideTip = () => { tipEl.hidden = true; tipEl.classList.remove('sheet'); };
function showTip(el, x, y, sheet = false) {
  const [head, ...rest] = el.dataset.tip.split('\n');
  const race = el.dataset.tipRace;
  tipEl.innerHTML = `<b>${esc(head)}</b>${rest.map(l => `<div>${esc(l)}</div>`).join('')}`
    + (sheet ? `${race ? `<a href="#" class="tip-go" data-race="${esc(race)}">Протокол гонки ›</a>` : ''}<button class="tip-close" aria-label="Закрыть">✕</button>` : '');
  tipEl.classList.toggle('sheet', sheet);
  (el.closest('dialog') || document.body).appendChild(tipEl);
  tipEl.hidden = false;
  if (sheet) { tipEl.style.left = tipEl.style.top = ''; return; }
  if (x == null) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.bottom; }
  const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
  tipEl.style.left = Math.max(8, Math.min(innerWidth - w - 8, x + 12)) + 'px';
  tipEl.style.top = (y + 16 + h > innerHeight ? y - h - 12 : y + 16) + 'px';
}
document.addEventListener('mouseover', e => { if (touch.matches) return; const el = e.target.closest('[data-tip]'); el ? showTip(el, e.clientX, e.clientY) : hideTip(); });
document.addEventListener('mousemove', e => { if (!touch.matches && !tipEl.hidden && e.target.closest('[data-tip]')) showTip(e.target.closest('[data-tip]'), e.clientX, e.clientY); });
document.addEventListener('focusin', e => { if (touch.matches) return; const el = e.target.closest('[data-tip]'); el ? showTip(el) : hideTip(); });
document.addEventListener('scroll', e => { if (!tipEl.classList.contains('sheet') || !tipEl.contains(e.target)) hideTip(); }, true);
// тап: по элементу с подсказкой (если он сам ничего не открывает) — панель; по панели «✕» или мимо — закрыть
document.addEventListener('click', e => {
  if (e.target.closest('.tip-close')) return hideTip();
  if (!touch.matches || e.target.closest('#tip')) return;
  const el = e.target.closest('[data-tip]');
  if (el && !e.target.closest(CLICKABLE)) { e.preventDefault(); showTip(el, null, null, true); }
  else hideTip();
});

// ---------- навигация ----------
function readHash() {
  const h = new URLSearchParams(location.hash.slice(1)), c = h.get('c');
  return { c: Object.hasOwn(CHAMPS, c) ? c : c === null && [...h].length ? LEGACY_CHAMP : DEFAULT_CHAMP, tab: h.get('tab') || 'seasons', season: h.get('season'), pilot: h.get('pilot'), team: h.get('team'), car: h.get('car'), race: h.get('race'), track: h.get('track'), help: h.get('help'), cmp: h.get('cmp') };
}
const NO_MODAL = { pilot: null, team: null, car: null, race: null, track: null, help: null, cmp: null };
const MODAL_KEYS = Object.keys(NO_MODAL);
// всё кликабельное (кроме ссылок и кнопок) — доступно с клавиатуры
const CLICKABLE = '[data-pilot],[data-team],[data-car],[data-race],[data-track],[data-season],[data-help],[data-cmp],[data-go-season]';
function makeFocusable(root) {
  root.querySelectorAll(CLICKABLE).forEach(el => { if (!el.matches('a,button,select')) { el.tabIndex = 0; el.setAttribute('role', 'button'); } });
  root.querySelectorAll('[data-tip]:not([aria-label])').forEach(el => el.setAttribute('aria-label', el.dataset.tip.split('\n').join(', ')));
}
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[role=button]')) { e.preventDefault(); e.target.click(); }
});
function go(patch) {
  const h = { ...readHash(), ...patch };
  location.hash = new URLSearchParams(Object.entries(h).filter(([, v]) => v)).toString();
}
function route() {
  const h = readHash();
  if (h.c !== champ) selectChamp(h.c);
  if (!DATA) return;
  h.season = yearResolver(DATA.seasons.map(s => s.key))(h.season); // старая ссылка: дата сезона без года
  const season = h.season === 'all' || DATA.seasons.some(s => s.key === h.season) ? h.season : (DATA.seasons.findLast(s => s.list.length) || DATA.seasons.at(-1))?.key ?? 'all';
  if (h.tab !== tab || season !== cur) { tab = h.tab; cur = season; renderSeasonBar(); renderMain(); }
  if (h.pilot && (DATA.pilots.has(h.pilot) || DATA.entries.some(e => e.driver === h.pilot))) openPilot(h.pilot);
  else if (h.team && DATA.teams.has(h.team)) openTeam(h.team);
  else if (h.car && DATA.entries.some(e => e.num === h.car)) openCar(h.car);
  else if (h.race && DATA.list.some(s => s.id === h.race)) openRace(h.race);
  else if (h.track && DATA.tracks.has(h.track)) openTrack(h.track);
  else if (h.help) openHelp();
  else if (h.cmp && DATA.pilots.size > 1) openCompare(...h.cmp.split('|'));
  else if (dlg.open) dlg.close();
}
window.addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const el = e.target.closest(CLICKABLE + ',[data-tab]');
  if (!el) return;
  e.preventDefault();
  const d = el.dataset;
  if (d.tab) return go({ ...NO_MODAL, tab: d.tab });
  if (d.season) return go({ ...NO_MODAL, season: d.season });
  if (d.goSeason) return d.goSeason !== cur && go({ season: d.goSeason }); // сезон меняется, открытое окно остаётся
  // Элемент другого сезона — переключаемся на его сезон (при «Все сезоны» остаёмся во всех)
  const at = d.race ? DATA.list.find(s => s.id === d.race)?.date : el.closest('[data-at]')?.dataset.at;
  const season = at && cur !== 'all' && at !== cur && DATA.seasons.some(s => s.key === at) ? { season: at } : {};
  const key = MODAL_KEYS.find(k => d[k] !== undefined);
  if (season.season) seasonSwitched(season.season);
  if (dlg.open) backStack.push(location.hash); // переход внутри окна — запоминаем, куда возвращаться
  go({ ...NO_MODAL, ...season, [key]: d[key] || '1' });
});
const dlg = document.getElementById('dlg');
dlg.addEventListener('close', () => { backStack = []; document.title = baseTitle(); dcharts.forEach(c => c.destroy()); dcharts = []; tipEl.hidden = true; if (!DATA) return; /* смена чемпионата: окно из ссылки откроется после загрузки */ const h = readHash(); if (MODAL_KEYS.some(k => h[k])) go(NO_MODAL); });

// «← Назад» в окне: возврат к предыдущему пилоту / команде / машине / гонке
let backStack = [];
const backBtn = document.getElementById('dlg-back');
backBtn.addEventListener('click', () => {
  let h; do h = backStack.pop(); while (h === location.hash && backStack.length);
  if (h && h !== location.hash) location.hash = h;
});

// Поделиться окном: на телефоне — системное меню «Поделиться», иначе — ссылка в буфер обмена
const baseTitle = () => `OG NASCAR · ${CHAMPS[champ].title}`;
document.getElementById('dlg-share').addEventListener('click', async () => {
  const url = location.href, title = document.title;
  if (touch.matches && navigator.share) {
    try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); }
  catch { const i = Object.assign(document.createElement('input'), { value: url }); dlg.appendChild(i); i.select(); document.execCommand('copy'); i.remove(); }
  toast('Ссылка скопирована');
});

// Сезон сменился сам (клик по элементу другого сезона) — сообщаем и подсвечиваем кнопку сезона
const toastEl = document.getElementById('toast');
let toastTimer, pulseSeason = false;
function toast(msg) {
  toastEl.textContent = msg;
  (dlg.open ? dlg : document.body).appendChild(toastEl); // поверх открытого окна
  toastEl.hidden = false;
  toastEl.classList.remove('show'); void toastEl.offsetWidth; toastEl.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
}
// ---------- поиск (🔍, Ctrl+K, «/») ----------
const finder = document.getElementById('finder'), fq = document.getElementById('finder-q'), fl = document.getElementById('finder-list');
let fItems = [], fSel = 0;
const norm = s => String(s ?? '').toLowerCase().replace(/ё/g, 'е').replace(/[()#]/g, ' ').replace(/\s+/g, ' ').trim();
function finderIndex() {
  const pilots = new Set([...DATA.pilots.keys(), ...DATA.entries.filter(e => e.driver).map(e => e.driver)]);
  const nums = [...new Set(DATA.entries.filter(e => e.driver).map(e => e.num))];
  return [
    ...[...pilots].map(p => { const e = lastCar(p); return { kind: 'Пилот', ico: e ? door(e.num, carColor(e), 's', '') : '', label: nm(p), sub: [nm(p) !== p && p, e && `#${e.num} ${teamStyle(e.team).short}`].filter(Boolean).join(' · '), key: { pilot: p }, text: norm(`${nm(p)} ${p}`), color: e ? carColor(e) : '' }; }),
    ...[...DATA.teams.values()].filter(t => t.entries.some(e => e.driver)).map(t => ({ kind: 'Команда', label: t.name, ico: teamLogo(t.name), sub: '', logo: [...t.makers].map(makerLogo).join(' '), key: { team: t.name }, text: norm(`${t.name} ${t.short}`), color: t.color })),
    ...nums.map(n => { const e = DATA.entries.find(x => x.num === n && x.on[DATA.lastDate] && x.driver) || DATA.entries.find(x => x.num === n && x.driver); return { kind: 'Машина', ico: door(n, carColor(e), 's', ''), label: `#${n}`, sub: `${teamStyle(e.team).short} · ${nm(e.driver)}`, key: { car: n }, text: norm(`${n} ${e.team} ${teamStyle(e.team).short}`), color: carColor(e) }; }),
    ...[...DATA.tracks.values()].map(t => ({ kind: 'Трасса', label: t.name, sub: [trackType(t), raceCount(t)].filter(Boolean).join(' · '), key: { track: t.name }, text: norm([t.name, ...new Set(t.races.map(s => trackName(s.track)))].join(' ')) })),
  ];
}
const KIND = ['Пилот', 'Команда', 'Машина', 'Трасса'];
function renderFinder() {
  const q = norm(fq.value);
  const all = finderIndex();
  // без запроса — пилоты по алфавиту; с запросом — сначала совпадения с начала слова
  fItems = q ? all.filter(i => i.text.includes(q)).sort((a, b) => (b.text.split(' ').some(w => w.startsWith(q)) - a.text.split(' ').some(w => w.startsWith(q))) || KIND.indexOf(a.kind) - KIND.indexOf(b.kind) || a.label.localeCompare(b.label, 'ru', { numeric: true }))
    : all.filter(i => i.kind === 'Пилот').sort((a, b) => a.label.localeCompare(b.label, 'ru'));
  fItems = fItems.slice(0, 12);
  fSel = Math.min(fSel, Math.max(0, fItems.length - 1));
  fl.innerHTML = fItems.map((i, k) => `<li role="option" id="f-${k}" aria-selected="${k === fSel}" data-k="${k}" style="--c:${i.color || 'var(--line-off)'}"><span class="f-kind">${i.kind}</span><span class="f-main"><b>${i.ico || ''}${esc(i.label)}</b><span class="f-sub">${i.logo || ''}${esc(i.sub)}</span></span></li>`).join('')
    || '<li class="f-empty"><b>Ничего не нашлось</b><span>Попробуйте ник, имя из таблицы, команду или номер машины</span></li>';
  fq.setAttribute('aria-activedescendant', fItems.length ? `f-${fSel}` : '');
  fl.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
}
function openFinder() {
  if (!DATA) return;
  fq.value = ''; fSel = 0; renderFinder();
  finder.showModal(); fq.focus();
}
function pickFinder(k) {
  const i = fItems[k]; if (!i) return;
  finder.close();
  if (dlg.open) backStack.push(location.hash);
  go({ ...NO_MODAL, ...i.key });
}
fq.addEventListener('input', () => { fSel = 0; renderFinder(); });
fq.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); fSel = (fSel + (e.key === 'ArrowDown' ? 1 : -1) + fItems.length) % Math.max(1, fItems.length); renderFinder(); }
  else if (e.key === 'Enter') { e.preventDefault(); pickFinder(fSel); }
});
fl.addEventListener('click', e => { const li = e.target.closest('[data-k]'); if (li) pickFinder(+li.dataset.k); });
finder.addEventListener('click', e => { if (e.target === finder) finder.close(); });
document.getElementById('find-btn').addEventListener('click', openFinder);
document.addEventListener('keydown', e => {
  const typing = e.target.matches?.('input, textarea, select');
  if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) { e.preventDefault(); openFinder(); }
});

function seasonSwitched(key) {
  const s = DATA.seasons.find(x => x.key === key);
  pulseSeason = true;
  toast(`Переключено на сезон ${s.n} · ${dm(s.date)}`);
}
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

function showDialog(html) {
  hideTip();
  dcharts.forEach(c => c.destroy()); dcharts = [];
  const body = document.getElementById('dlg-body');
  delete body.dataset.at;
  body.innerHTML = html;
  enhanceTables(body);
  makeFocusable(body);
  const title = body.querySelector('.dtitle');
  if (title) { title.id = 'dlg-title'; dlg.setAttribute('aria-labelledby', 'dlg-title'); } else dlg.removeAttribute('aria-labelledby');
  document.title = title ? `${title.textContent.trim()} — OG ${CHAMPS[champ].title}` : baseTitle(); // вкладка, закладки и «Поделиться» с названием окна
  backBtn.hidden = !backStack.length;
  if (!dlg.open) dlg.showModal();
  if (!toastEl.hidden) dlg.appendChild(toastEl); // уведомление — поверх окна, а не под затемнением
  dlg.scrollTop = 0;
}

// ---------- каркас ----------
function renderSeasonBar() {
  requestAnimationFrame(setBarsH);
  document.querySelectorAll('#nav button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab));
  // «Сезон » прячется на телефоне: остаётся «4 · 17/09»
  const items = [{ key: 'all', label: 'Все<span class="sl"> сезоны</span>' }, ...[...DATA.seasons].reverse().map(s => ({ key: s.key, label: `<span class="sl">Сезон </span>${s.n} · ${esc(dm(s.date))}` }))];
  document.getElementById('seasonbar').classList.toggle('off', tab === 'tracks'); // трассы — всегда за всё время
  document.getElementById('seasonbar').innerHTML = items.map(i => `<button data-season="${esc(i.key)}" aria-pressed="${i.key === cur}">${i.label}</button>`).join('');
  for (const bar of document.querySelectorAll('#nav, #seasonbar')) {
    const on = bar.querySelector('[aria-pressed="true"]');
    if (on) bar.scrollLeft = on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2; // активная — в центр видимой части
    if (on && pulseSeason && bar.id === 'seasonbar') { on.classList.add('pulse'); pulseSeason = false; }
    fadeEdges(bar);
  }
}
// Затухание у края прокручиваемой вбок полосы — видно, что там есть ещё
function fadeEdges(el) {
  const max = el.scrollWidth - el.clientWidth;
  el.classList.toggle('fade-l', el.scrollLeft > 4);
  el.classList.toggle('fade-r', el.scrollLeft < max - 4);
}
for (const id of ['nav', 'seasonbar']) document.getElementById(id).addEventListener('scroll', e => fadeEdges(e.currentTarget), { passive: true });
addEventListener('resize', () => document.querySelectorAll('#nav, #seasonbar').forEach(fadeEdges));

// «К содержимому»: фокус на основную часть без смены адреса (hash занят навигацией)
document.getElementById('skip').addEventListener('click', e => { e.preventDefault(); document.getElementById('app').focus(); });

// Оглавление страницы и кнопка «наверх»
const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump]');
  if (!j) return;
  e.preventDefault();
  document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: motion() });
});
// кнопки: на широком экране в строке меню, на узком — в шапке поверх фото
const narrow = matchMedia('(max-width: 860px)');
const placeToolbar = () => document.querySelector(narrow.matches ? '#hero' : '.bar-row').append(document.querySelector('.toolbar'));
narrow.addEventListener('change', placeToolbar);
placeToolbar();
const setBarsH = () => document.documentElement.style.setProperty('--bars-h', document.querySelector('.bars').offsetHeight + 'px');
addEventListener('resize', setBarsH);
const toTop = document.getElementById('totop');
addEventListener('scroll', () => { toTop.hidden = scrollY < innerHeight * 1.5; }, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: motion() }));

function renderMain() {
  charts.forEach(c => c.destroy()); charts = [];
  V = seasonOf() || DATA.all;
  const app = document.getElementById('app');
  const views = { seasons: viewSeasons, pilots: viewPilots, teams: viewTeams, makers: viewMakers, charters: viewCharters, tracks: viewTracks };
  if (!views[tab]) tab = 'seasons';
  if (!DATA.seasons.length) { app.innerHTML = `<section class="first">${emptyState('Гонок пока нет', 'Результаты появятся здесь после первой гонки')}</section>`; return; }
  app.innerHTML = views[tab]();
  enhanceTables(app);
  makeFocusable(app);
  after[tab]?.();
}
const after = {};

// ---------- сезоны ----------
function viewSeasons() {
  const { seasons, titles } = DATA;
  const season = seasonOf(), isAll = !season;
  const { list, counted, standings: st } = V;
  if (season && !list.length) return `<section class="first">${emptyState(`Сезон ${season.n} ещё не начался`, 'Гонок пока нет — состав заявок на вкладке «Чартеры»')}</section>`;
  const tally = Object.entries(titles).sort((a, b) => b[1] - a[1]);
  const leader = st[0], second = st.find(d => d.rank > 1);
  const tops = key => { const m = Math.max(...st.map(d => d[key])); return { n: m, who: m ? st.filter(d => d[key] === m).map(d => d.who) : [] }; };
  const names = t => `<div class="num${t.who.length > 1 ? ' many' : ''}">${t.who.map(w => esc(nm(w))).join(', ')}</div>`;
  const wins = tops('wins'), most = tops('most');
  const titleLeader = tally[0];
  const sep = s => isAll && list.indexOf(s) > 0 && list[list.indexOf(s) - 1].date !== s.date ? ' sep' : '';
  const head = s => `<span class="trk-name">${esc(trackName(s.track))}</span>${s.fn ? `<sup>${s.fn}</sup>` : ''}${s.counted ? '' : '<small>вне зачёта</small>'}`;

  const scope = isAll ? `Все сезоны · ${list.length} ${plural(list.length, 'гонка', 'гонки', 'гонок')}` : `Сезон ${season.n} · ${esc(season.date)} · ${list.length} ${plural(list.length, 'гонка', 'гонки', 'гонок')}`;
  const notes = [];
  for (const s of list) {
    const lines = [...s.penalties.map(p => 'Штраф: ' + penText(p)), ...(s.note ? [s.note] : []), ...(!s.counted && !s.note ? ['Гонка вне зачёта'] : [])];
    if (lines.length) { s.fn = notes.length + 1; notes.push({ s, lines }); } else s.fn = 0;
  }

  return `<nav class="jump" aria-label="Разделы страницы">${[...(isAll ? [['s-champs', 'Чемпионы']] : []), ['s-standings', 'Зачёт'], ['s-chart', 'График'], ['s-results', 'Результаты'], ['s-races', 'Гонки']].map(([id, t]) => `<a href="#" data-jump="${id}">${t}</a>`).join('')}</nav>${isAll ? `
  <section class="first" id="s-champs">
    ${h2('Чемпионы', `${CHAMPS[champ].title} · ${seasons.length} ${plural(seasons.length, 'сезон', 'сезона', 'сезонов')}`)}
    <div class="hall">${[...seasons].reverse().map(s => {
    const r = s.standings.find(d => d.rank > 1);
    return `<button class="card champ${s.key === cur ? ' sel' : ''}" data-season="${esc(s.key)}">
        <span class="top"><span>Сезон ${s.n} · ${esc(dm(s.date))}</span><span>${s.counted.length} ${plural(s.counted.length, 'гонка', 'гонки', 'гонок')}</span></span>
        <span class="label"><span>${s.live ? 'Лидирует (сезон идёт)' : `${CUP} Чемпион`}</span>${s.champs.length === 1 ? champDoor(s.champs[0], s.date, 'm') : ''}</span>
        <span class="num">${s.champs.map(w => esc(nm(w))).join(', ') || '—'}</span>
        <span class="hint">${s.champ ? `${s.champ.pts} очк.` : ''}${r ? ` · +${round(s.champ.pts - r.pts)} к ${esc(nm(r.who))}` : ''}</span>
      </button>`;
  }).join('')}</div>
  </section>` : ''}

  <section class="${isAll ? '' : 'first'}">
  <div class="tiles">
    ${isAll ? tile('Больше всех титулов', esc(nm(titleLeader?.[0] ?? '—')), titleLeader ? `${titleLeader[1]} ${plural(titleLeader[1], 'титул', 'титула', 'титулов')}` : 'появится после первого завершённого сезона', true)
      : tile(season.live ? 'Лидер сезона' : 'Чемпион сезона', season.champs.map(w => esc(nm(w))).join(', ') || '—', !season.champ ? 'зачётных гонок не было' : `${leader.pts} очк.${second ? ` · +${round(leader.pts - second.pts)} к ${esc(nm(second.who))}` : ''}`, true, season.champs.length === 1 ? champDoor(season.champs[0], season.date) : '')}
    ${wins.n > 1 ? `<div class="card tile"><div class="label">Больше всех побед</div>${names(wins)}<div class="hint">${wins.n} ${plural(wins.n, 'победа', 'победы', 'побед')}${wins.who.length > 1 ? ' у каждого' : ''}</div></div>` : ''}
    ${most.n > 1 ? `<div class="card tile"><div class="label">Король лидирования</div>${names(most)}<div class="hint">наиб. лидирование в ${most.n} ${plural(most.n, 'гонке', 'гонках', 'гонках')}</div></div>` : ''}
    ${tile('Разных победителей', new Set(counted.map(s => s.rows[0]?.who)).size, `за ${counted.length} ${plural(counted.length, 'гонку', 'гонки', 'гонок')}`)}
  </div>
  </section>

  <section id="s-standings">
    ${h2('Личный зачёт', scope)}
    ${pilotsTable()}
  </section>

  <section id="s-chart">
    ${h2('Гонка за титул', scope)}
    <div class="card" style="padding:16px 16px 0">
      <div class="chips">${st.map(d => `<button class="chip" data-who="${esc(d.who)}"><span class="swatch" data-sw="${esc(d.who)}"></span>${esc(nm(d.who))}</button>`).join('')}</div>
      <div class="chart-box" style="padding:0 0 16px"><canvas id="chart" role="img" aria-label="График суммы очков по гонкам"></canvas></div>
    </div>
  </section>

  <section id="s-results">
    ${h2('Результаты по гонкам', scope)}
    <div class="card scroll"><table class="data nomax matrix sticky">
      <thead>${isAll ? `<tr class="grp-head"><th colspan="3"></th>${seasons.map((se, i) => `<th colspan="${se.list.length}" class="${i ? 'sep' : ''}"><a href="#" data-season="${esc(se.key)}">Сезон ${se.n} · ${esc(dm(se.date))}</a></th>`).join('')}</tr>` : ''}<tr><th data-best="none" data-rankcol>Место</th><th data-best="none">Гонщик</th><th class="r" data-best="none">Очки</th>${list.map(s => `<th class="${s.counted ? '' : 'off'}${sep(s)}" data-best="min">${head(s)}</th>`).join('')}</tr></thead>
      <tbody>${st.map(d => `<tr><td class="pos${medal(d.rank)}" data-v="${d.rank}">${d.rank}</td><td class="drv" data-v="${esc(nm(d.who))}">${plink(d.who)}</td><td class="r pts" data-v="${d.pts}">${d.pts}</td>${list.map(s => {
        const r = s.rows.find(x => x.who === d.who);
        if (!r) return `<td class="muted${sep(s)}" data-v="">·</td>`;
        const tip = [raceName(s), s.counted ? `P${r.pos} · +${r.pts} очк.` : `P${r.pos} · очки не начисляются`, r.lead && (s.lapsKnown ? `Лидирование: ${r.laps} ${plural(r.laps, 'круг', 'круга', 'кругов')} (+${r.bonus})` : `Лидирование +${r.bonus}`) + (r.most ? ' — больше всех' : ''), r.time != null && !r.lapsDown && !r.dnf && `Время: ${fmtTime(r.time)}`, r.lap != null && `Лучший круг: ${fmtTime(r.lap)}${r.fastest ? ' — быстрейший' : ''}`, r.perfect && 'Идеальная гонка', r.dnf && (r.dnfReason || 'Сход'), r.lapsDown && `Отставание: ${r.lapsDown} ${plural(r.lapsDown, 'круг', 'круга', 'кругов')}`,
        r.penalty && `Штраф −${r.penalty}${r.penaltyNote ? ': ' + r.penaltyNote : ''} (финиш ${r.origPos} → ${r.pos})`, !s.counted && 'Гонка вне зачёта'];
        return `<td class="${sep(s).trim()}" data-v="${r.pos}"><span class="cell ${posCls(r.pos)}${s.counted ? '' : ' off'}" tabindex="0" data-tip-race="${esc(s.id)}" ${tipAttr(tip)}>${r.pos}<small>${s.counted ? '+' + r.pts : 'вне з.'}</small>${r.perfect ? '<i class="mk tr perfect">✦</i>' : r.most ? '<i class="mk tr star">★</i>' : r.lead ? '<i class="mk tr led">★</i>' : ''}${r.dnf ? '<i class="mk bl dnf">✕</i>' : ''}${r.penalty ? `<i class="mk br pen">−${r.penalty}</i>` : ''}</span></td>`;
      }).join('')}</tr>`).join('')}</tbody>
    </table></div>
    <div class="legend-row">
      <span><span class="cell c1">1</span><span class="cell c2">2</span><span class="cell c3">3</span> подиум</span>
      <span><span class="cell c45">4</span> 4–5</span>
      <span><span class="cell c6">6</span> 6 и ниже</span>
      <span><i class="mk led static">★</i> лидировал</span>
      <span><i class="mk star static">★</i> наиб. лидирование</span>
      <span><i class="mk perfect static">✦</i> идеальная гонка</span>
      <span><i class="mk dnf static">✕</i> сход</span>
      <span><i class="mk pen static">−1</i> штраф</span>
    </div>
    ${notes.length ? `<ol class="notes">${notes.map(({ s, lines }) => `<li value="${s.fn}"><b>${esc(raceName(s))}</b>${s.counted ? '' : ' <span class="badge off">вне зачёта</span>'} — ${lines.map(esc).join('; ')}</li>`).join('')}</ol>` : ''}
  </section>

  <section id="s-races">
    ${h2('Гонки', scope)}
    ${(isAll ? seasons.map(se => ({ se, races: se.list })) : [{ races: list }]).map(({ se, races }) => `${se ? `<div class="season-group"><div class="season-head"><span class="sh-title">Сезон ${se.n} · ${esc(dm(se.date))}</span><span class="sh-meta">${se.counted.length} ${plural(se.counted.length, 'гонка', 'гонки', 'гонок')}${se.champs.length ? ` · ${se.live ? 'лидирует' : CUP} ${se.champs.map(plink).join(', ')}` : ''}</span></div>` : ''}
    <div class="stages">${races.map(s => {
        const most = s.rows.filter(r => r.most), perfect = s.rows.find(r => r.perfect);
        return `<div class="card stage" data-at="${esc(s.date)}" data-race="${esc(s.id)}">
        <div class="top"><span>${esc(dm(s.date))}</span><span class="badge ${s.counted ? '' : 'off'}">${s.counted ? `${s.rows.length} ${plural(s.rows.length, 'участник', 'участника', 'участников')}` : 'вне зачёта'}</span></div>
        <h3><a href="#" class="racelink" data-race="${esc(s.id)}">${esc(trackName(s.track))} ›</a></h3>
        <ol>${s.rows.slice(0, 3).map(r => `<li><span><b class="p${r.pos}">${r.pos}</b>${plink(r.who)}${r.dnf ? ' <i class="mk dnf static">✕</i>' : ''}</span><span class="muted">+${r.pts}</span></li>`).join('')}</ol>
        ${perfect ? `<div class="note perfect-note">✦ Идеальная гонка — ${plink(perfect.who)}</div>` : ''}
        ${most.filter(r => !r.perfect).map(r => `<div class="note">★ ${plink(r.who)}</div>`).join('')}
        ${s.fastestLap != null ? `<div class="note">${ic('clock')} ${s.rows.filter(r => r.fastest).map(r => plink(r.who)).join(', ')} <span class="fl">${fmtTime(s.fastestLap)}</span></div>` : ''}
        ${s.penalties.map(p => `<div class="note">Штраф: ${esc(penText(p))}</div>`).join('')}
        ${s.note ? `<div class="note">${esc(s.note)}</div>` : ''}
      </div>`;
      }).join('')}</div>${se ? '</div>' : ''}`).join('')}
  </section>`;
}
after.seasons = () => {
  document.querySelectorAll('.chip[data-who]').forEach(el => el.addEventListener('click', () => toggle(el.dataset.who)));
  drawChart();
};

// ---------- рекорды ----------
function records() {
  const st = V.standings;
  const done = (seasonOf() ? [seasonOf()] : DATA.seasons).filter(s => !s.live);
  const countBy = f => { const m = {}; done.forEach(s => s.standings.filter(d => f(d, s)).forEach(d => m[d.who] = (m[d.who] || 0) + 1)); return Object.entries(m); };
  const stat = k => st.map(d => [d.who, d[k]]);
  const firstWin = st.map(d => [d.who, V.counted.flatMap(s => s.rows.filter(r => r.who === d.who)).findIndex(r => r.pos === 1) + 1]).filter(([, n]) => n > 0);
  const top3 = st.map(d => [d.who, V.list.flatMap(s => s.rows).filter(r => r.who === d.who && r.pos <= 3).length]);
  const makers = [...DATA.makers.values()].map(m => [m.name, statsOf(scopeRows(m.rows)).wins]);
  return [
    { title: 'Титулы', rows: countBy((d, s) => s.champs.includes(d.who)), all: true },
    { title: 'Вице-чемпион', rows: countBy(d => d.rank === 2), all: true },
    { title: '3-е место', rows: countBy(d => d.rank === 3), all: true },
    { title: 'Победы', rows: stat('wins') },
    { title: 'Топ-3', rows: top3 },
    { title: 'Идеальные гонки', rows: stat('perfect') },
    { title: 'Лидер кругов', rows: stat('most'), hint: 'гонок с наибольшим лидированием' },
    { title: 'Победы марок', rows: makers, maker: true },
    { title: 'Первая победа', rows: firstWin, asc: true, all: true, wide: true, unit: n => `${n}-я гонка` },
  ];
}
function viewRecords() {
  const LIMIT = 5;
  return `<div class="lbgrid">${records().filter(b => !b.all || !seasonOf()).map(b => {
    const rows = b.rows.filter(([, v]) => b.zero ? v >= 0 : v > 0).sort((x, y) => (b.asc ? x[1] - y[1] : y[1] - x[1]) || nm(x[0]).localeCompare(nm(y[0]), 'ru'));
    rows.forEach((r, i) => r.rank = i && rows[i - 1][1] === r[1] ? rows[i - 1].rank : i + 1);
    const li = ([w, v, ...rest], i, arr) => `<li><span class="lb-rank${medal(arr[i].rank)}">${arr[i].rank}</span><span class="lb-name">${b.maker ? `${makerLogo(w)} ${esc(w)}` : plink(w)}</span><b>${b.unit ? b.unit(v) : v}</b></li>`;
    return `<div class="card lb${b.wide ? ' wide' : ''}"><div class="lb-head">${b.title}</div>
      ${rows.length ? `<ol>${rows.slice(0, LIMIT).map(li).join('')}</ol>${rows.length > LIMIT ? `<details><summary>ещё ${rows.length - LIMIT}</summary><ol>${rows.slice(LIMIT).map((r, i) => li(r, i + LIMIT, rows)).join('')}</ol></details>` : ''}` : `<p class="muted lb-empty">${seasonOf() && !seasonOf().live ? 'В этом сезоне не было' : 'Пока не было'}</p>`}
    </div>`;
  }).join('')}</div>`;
}

// ---------- таблица пилотов ----------
// Одна на «Личный зачёт» в «Сезонах» и на вкладку «Пилоты»
const carFor = who => seasonOf() ? chOf(who, seasonOf().date) : lastCar(who); // «Все сезоны» — последняя машина
function pilotsTable() {
  const season = seasonOf(), st = V.standings;
  ensurePicked();
  const R = records(), of = title => Object.fromEntries(R.find(b => b.title === title).rows);
  const t = of('Титулы'), v = of('Вице-чемпион'), third = of('3-е место'), fw = of('Первая победа');
  const top3 = who => (t[who] || 0) + (v[who] || 0) + (third[who] || 0); // сезонов, законченных в тройке
  return `<div class="card scroll"><table class="data sticky" data-move="Титулы,Топ-3,Машина" data-after="Отст.">
      <thead><tr><th data-best="none">#</th><th data-best="none">Пилот</th><th data-best="none" data-rank="off">Машина</th>${season ? '' : '<th class="r">Титулы</th><th class="r" title="Сезонов, законченных на 1–3-м месте">Топ-3</th>'}<th class="r" data-best="none">Очки</th><th class="r" data-best="none">Отст.</th><th class="r">Старты</th><th class="r">Победы</th><th class="r">Подиумы</th><th class="r" data-best="min">Ср. место</th><th class="r">Лидировал</th><th class="r">Лидер кругов</th><th class="r" data-best="max1">Идеальные</th>${season ? '' : '<th class="r" data-best="min">1-я победа</th>'}<th class="r" data-best="zero">DNF</th></tr></thead>
      <tbody>${st.map(d => `<tr><td class="pos${medal(d.rank)}" data-v="${d.rank}">${d.rank}</td><td data-v="${esc(nm(d.who))}"><span class="swatch" data-sw="${esc(d.who)}" style="background:${colorOf(d.who)}"></span>${plink(d.who)}</td><td data-v="${esc(carFor(d.who)?.num ?? '')}">${carTag(carFor(d.who))}</td>
        ${season ? '' : `<td class="r" data-v="${t[d.who] || 0}">${zero(t[d.who])}</td><td class="r" data-v="${top3(d.who)}">${zero(top3(d.who))}</td>`}<td class="r pts">${d.pts}</td><td class="r muted" data-v="${round(st[0].pts - d.pts)}">${d.rank === 1 ? '—' : '−' + round(st[0].pts - d.pts)}</td><td class="r">${d.starts}</td><td class="r">${zero(d.wins)}</td><td class="r">${zero(d.podiums)}</td>
        <td class="r" data-v="${d.avg ?? ''}">${d.avg == null ? '—' : d.avg.toFixed(1)}</td><td class="r">${d.led}</td><td class="r">${zero(d.most)}</td><td class="r">${zero(d.perfect)}</td>${season ? '' : `<td class="r" data-v="${fw[d.who] ?? ''}">${fw[d.who] ?? '<span class="muted">—</span>'}</td>`}<td class="r">${zero(d.dnf)}</td></tr>`).join('')}</tbody>
    </table></div>`;
}

// ---------- пилоты ----------
function viewPilots() {
  const { titles, entries } = DATA;
  const season = seasonOf();
  const st = V.standings;
  const extra = season ? [] : [...new Set(entries.filter(e => e.driver && !DATA.pilots.has(e.driver)).map(e => e.driver))];
  return `<section class="first">
    ${h2('Рекорды', scopeLabel())}
    ${viewRecords()}
  </section>
  <section>
    <div class="head-row">${h2('Пилоты', scopeLabel())}
      <div class="head-actions"><button class="btn-cmp" data-cmp="${esc(st[0]?.who ?? '')}|${esc(st[1]?.who ?? '')}">Сравнить</button><div class="seg"><button data-mode="cards" aria-pressed="${pilotsMode === 'cards'}">Карточки</button><button data-mode="table" aria-pressed="${pilotsMode === 'table'}">Таблица</button></div></div></div>
    ${pilotsMode === 'cards' ? `<div class="grid pgrid">${st.map(d => {
    const e = carFor(d.who), color = e ? carColor(e) : 'var(--line-off)';
    return `<a href="#" class="card pc" data-pilot="${esc(d.who)}" style="--c:${color}">
        <span class="pc-num">${e ? door(e.num, color, 'l', esc(e.num)) : '—'}</span>
        <span class="pc-mid"><span class="pc-name">${esc(nm(d.who))}${titles[d.who] ? ` <span class="pc-t">${CUP}${titles[d.who] > 1 ? '×' + titles[d.who] : ''}</span>` : ''}</span><span class="pc-team">${e ? esc(teamStyle(e.team).short) : 'без чартера'}</span></span>
        <span class="pc-right"><span class="pc-rank${medal(d.rank)}">P${d.rank}</span><span class="pc-pts">${d.pts} очк.</span></span>
      </a>`;
  }).join('')}${extra.map(w => `<a href="#" class="card pc dim" data-pilot="${esc(w)}"><span class="pc-num">—</span><span class="pc-mid"><span class="pc-name">${esc(nm(w))}</span><span class="pc-team">в заявке · дебют впереди</span></span></a>`).join('')}</div>`
      : pilotsTable()}
  </section>`;
}
after.pilots = () => document.querySelectorAll('.seg [data-mode]').forEach(b => b.addEventListener('click', () => { pilotsMode = b.dataset.mode; renderMain(); }));

// ---------- команды ----------
function teamScope() {
  const list = [...DATA.teams.values()].map(t => ({ t, team: t.name, ...statsOf(scopeRows(t.rows)) })).filter(x => x.starts);
  return rankAll(list, x => x.team);
}
function viewTeams() {
  const list = teamScope();
  const season = seasonOf();
  if (!list.length) return `<section class="first">${h2('Командный зачёт', scopeLabel())}${emptyState('Командных результатов пока нет', 'Они появятся, когда пилоты проедут гонку и будут отмечены в чартерах этого сезона')}</section>`;
  // пилоты карточки: в сезоне — числившиеся за командой в нём; во «Всех сезонах» — все, кто провёл за неё хотя бы сезон.
  // Выделены (и идут первыми) выезжавшие в выбранном сезоне, во «Всех сезонах» — в последнем; остальные серые
  const pilotsOf = t => {
    const drove = e => e.driver && (season ? e.on[season.date] : DATA.charterDates.some(d => e.on[d]));
    // выделены только те, кто в последнем сезоне реально выезжал за команду (а не просто отмечен)
    const date = season ? season.date : DATA.lastDate; // выбранный сезон или, во «Всех сезонах», последний
    const raced = new Set(t.rows.filter(r => r.race.date === date).map(r => r.who));
    return [...new Set(t.entries.filter(drove).map(e => e.driver))].map(w => ({ w, cur: raced.has(w) })).sort((a, b) => b.cur - a.cur);
  };
  return `<section class="first">
    ${h2('Командный зачёт', scopeLabel())}
    <div class="card" style="padding:16px"><div class="chart-box" style="height:${list.length * 30 + 40}px;padding:0"><canvas id="teamchart" role="img" aria-label="Очки команд по пилотам"></canvas></div></div>
  </section>
  <section>
    ${h2('Команды', scopeLabel())}
    <div class="grid tgrid">${list.map(x => {
    const { t, rank, pts } = x, wb = winOrBest(x); return `<a href="#" class="card tc" data-team="${esc(t.name)}" style="--c:${t.color}">
      <span class="tc-head"><span class="tc-rank${medal(rank)}">P${rank}</span>${teamLogo(t.name)}<span class="tc-name">${esc(t.name).replace(/\S+-\S+/g, '<span class="nobr">$&</span>')}</span><span class="tc-maker">${[...t.makers].map(makerLogo).join(' ')}</span></span>
      <span class="tc-nums">${[...new Set(t.entries.filter(e => e.driver).map(e => e.num))].map(n => door(n, numColor(t.entries, n), 'm', `<span class="car" style="--c:${numColor(t.entries, n)}">#${esc(n)}</span>`)).join(' ')}</span>
      <span class="tc-pilots">${pilotsOf(t).map(p => `<span class="pchip${p.cur ? ' cur' : ' past'}" ${tipAttr([p.cur ? (season ? 'Выезжал в этом сезоне' : 'Выезжал в последнем сезоне') : (season ? 'В этом сезоне не выезжал' : 'В последнем сезоне не выезжал')])}>${esc(nm(p.w))}</span>`).join('')}</span>
      <span class="tc-stats"><span><b>${pts}</b>очки</span><span><b>${wb.num}</b>${wb.short}</span></span>
    </a>`;
  }).join('')}</div>
  </section>
  <section>
    <div class="card scroll"><table class="data sticky" data-move="Марка" data-after="Очки">
      <thead><tr><th data-best="none">#</th><th data-best="none">Команда</th><th data-best="none">Марка</th><th class="r" data-best="none">Очки</th><th class="r">Старты</th><th class="r">Победы</th><th class="r">Подиумы</th><th class="r" data-best="min">Ср. место</th><th class="r">Лидировал</th></tr></thead>
      <tbody>${list.map(x => `<tr><td class="pos${medal(x.rank)}" data-v="${x.rank}">${x.rank}</td><td data-v="${esc(x.team)}"><span class="tname">${teamLogo(x.team)}${tlink(x.team, teamName(x.team))}</span></td><td data-v="${esc([...x.t.makers].join(', '))}">${[...x.t.makers].map(makerLogo).join(' ')}</td><td class="r pts">${x.pts}</td><td class="r">${x.starts}</td><td class="r">${zero(x.wins)}</td><td class="r">${zero(x.podiums)}</td><td class="r" data-v="${x.avg ?? ''}">${x.avg == null ? '—' : x.avg.toFixed(1)}</td><td class="r">${x.led}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>`;
}
after.teams = () => {
  const list = teamScope();
  if (!list.length) return;
  const pilots = [...new Set(list.flatMap(x => scopeRows(x.t.rows).map(r => r.who)))];
  const ptsOf = (x, w) => statsOf(scopeRows(x.t.rows).filter(r => r.who === w)).pts;
  charts.push(new Chart(document.getElementById('teamchart'), {
    type: 'bar',
    data: {
      labels: list.map(x => `${teamStyle(x.team).short} · ${x.pts}`),
      datasets: pilots.map(w => ({ label: w, data: list.map(x => ptsOf(x, w) || null), backgroundColor: list.map(x => x.t.color), borderColor: css('--surface'), borderWidth: { right: 2 }, borderSkipped: false, borderRadius: 0 })),
    },
    options: {
      indexAxis: 'y', maintainAspectRatio: false, animation: false,
      plugins: { legend: { display: false }, tooltip: { filter: i => i.raw, callbacks: { title: i => list[i[0].dataIndex].team, label: i => ` ${nm(i.dataset.label)}: ${i.raw} очк.` } } },
      scales: { x: { stacked: true, grid: { color: css('--grid') }, border: { display: false }, ticks: { color: css('--muted') } }, y: { stacked: true, grid: { display: false }, ticks: { color: css('--text') } } },
      onClick: (e, els) => els[0] && go({ ...NO_MODAL, team: list[els[0].index].team }),
    },
  }));
};

function openTeam(name) {
  const t = DATA.teams.get(name);
  const { seasons, lastDate, rank } = DATA;
  const rows = scopeRows(t.rows);
  const nums = [...new Set(t.entries.map(e => e.num))].filter(n => t.entries.some(e => e.num === n && e.driver));
  const who = [...new Set([...t.rows.map(r => r.who), ...t.entries.filter(e => e.driver).map(e => e.driver)])];
  const nowSet = new Set(t.entries.filter(e => e.on[lastDate] || e.on[NEXT]).map(e => e.driver).filter(Boolean));
  const chip = w => { const s = statsOf(rows.filter(r => r.who === w)); return `<a href="#" class="pchip big${nowSet.has(w) ? '' : ' past'}" data-pilot="${esc(w)}">${esc(nm(w))}<small>${s.starts ? `${s.pts} очк. · ${s.wins} поб.` : 'стартов пока нет'}</small></a>`; };
  const titles = seasons.filter(s => !s.live && s.champs.some(w => chOf(w, s.date)?.team === name));
  const cols = [...DATA.charterDates, ...(DATA.hasNext ? [NEXT] : [])];
  // карточки со снимками: все номера команды, и свободные; пилот — выбранного сезона, иначе последнего
  const photos = () => [...new Set(t.entries.map(e => e.num))].sort((a, b) => a - b).map(n => {
    const es = t.entries.filter(e => e.num === n), at = seasonOf()?.date ?? lastDate;
    const now = es.find(e => e.on[at] && e.driver), s = statsOf(rows.filter(r => r.ch.num === n));
    return carPhoto(now || es[0], {
      free: !now,
      small: `<span class="snap-cap"><b>${now ? esc(nm(now.driver)) : 'Свободно'}</b>${ftBadge(es.find(e => e.full))}${s.best ? `<span>лучший финиш P${s.best.pos} (×${s.bestCount})</span>` : ''}</span>`,
    });
  }).join('');
  showDialog(`
    <div class="dhead" style="--c:${t.color}"><p class="eyebrow">Команда · ${[...t.makers].map(makerLogo).join(' ')} · ${scopeLabel()}</p><h2 class="dtitle tl-title">${teamLogo(t.name)}${esc(t.name)}</h2></div>
    ${statTiles(statsOf(rows), tile('Титулы пилотов', titles.length, titles.map(s => `${s.champs.filter(w => chOf(w, s.date)?.team === name).map(w => esc(nm(w))).join(', ')} (${esc(dm(s.date))})`).join(', ') || 'пока без титулов', true))}
    <h3>Пилоты</h3>
    <div class="chiprow">${[...nowSet].map(chip).join('')}</div>
    ${who.some(w => !nowSet.has(w)) ? `<p class="mini-label">Раньше</p><div class="chiprow">${who.filter(w => !nowSet.has(w)).map(chip).join('')}</div>` : ''}
    <h3>Машины</h3>
    ${CHAMPS[champ].carPics ? `<div class="snaps snaps-team">${photos()}</div>` : `<div class="cars">${nums.map(n => {
    const s = statsOf(scopeRows(t.rows.filter(r => r.ch.num === n)));
    const ft = t.entries.find(x => x.num === n && x.full);
    return `<div class="carcard" style="--c:${numColor(t.entries, n)}"><a href="#" class="carnum" data-car="${esc(n)}">${door(n, numColor(t.entries, n), 'l', `<span>#${esc(n)}</span>`)}${ftBadge(ft)}</a>
        <div class="mini-tl">${cols.map(c => {
      const e = t.entries.find(x => x.num === n && x.on[c]); const d = e?.driver && rank[c]?.[e.driver];
      return `<span class="mt${c === cur ? ' sel' : ''}${e?.driver ? '' : ' empty'}"${c !== NEXT ? ` data-at="${esc(c)}"` : ''}${e?.driver ? ` data-pilot="${esc(e.driver)}"` : ''} ${tipAttr([c === NEXT ? 'След. сезон' : `Сезон ${seasons.find(x => x.date === c)?.n ?? ''} · ${c}`, e?.driver ? nm(e.driver) : 'свободен', d && `P${d.rank} · ${d.pts} очк.`])}><small>${c === NEXT ? 'след.' : 'С' + (seasons.find(x => x.date === c)?.n ?? '')}</small> ${e?.driver ? esc(nm(e.driver)) : '—'}</span>`;
    }).join('')}</div>
        <div class="carbest">${s.best ? `Лучший финиш: <b>P${s.best.pos}</b> — ${plink(s.best.who)}, ${esc(raceName(s.best.race))}` : '<span class="muted">В этом сезоне на ней не выезжали</span>'}</div></div>`;
  }).join('')}</div>`}
    <h3>Командный зачёт по сезонам</h3>
    <div class="scroll"><table class="data"><thead><tr><th data-best="none">Сезон</th><th class="r" data-best="none">Место</th><th class="r" data-best="none">Очки</th><th class="r">Победы</th><th data-best="none">Пилоты</th></tr></thead><tbody>
    ${seasons.map(s => {
    const x = DATA.teamRank[s.date][name]; return x ? `<tr class="${s.key === cur ? 'sel' : ''}" data-at="${esc(s.date)}"><td data-v="${s.n}">Сезон ${s.n} · ${esc(dm(s.date))}</td><td class="r pos${medal(x.rank)}" data-v="${x.rank}">${x.rank}</td><td class="r">${x.pts}</td><td class="r">${zero(x.wins)}</td>
      <td>${[...new Set(t.rows.filter(r => r.race.date === s.date).map(r => r.who))].map(plink).join(', ')}</td></tr>` : '';
  }).join('')}</tbody></table></div>
  `);
}

// ---------- производители ----------
const makerColor = m => `var(${MAKER_VAR[m] || '--line-off'})`;
function viewMakers() {
  const { makers, teams } = DATA;
  const list = [...makers.values()].map(m => ({ m, ...statsOf(scopeRows(m.rows)) })).sort((a, b) => b.wins - a.wins || b.pts - a.pts);
  const topPilots = m => { const by = {}; scopeRows(m.rows).filter(r => r.race.counted).forEach(r => by[r.who] = round((by[r.who] || 0) + r.pts)); return Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 3); };
  // последняя машина пилота у этой марки
  const makerCar = (m, w) => { const e = scopeRows(m.rows).filter(r => r.who === w).at(-1)?.ch; return e ? door(e.num, carColor(e), 'xs', '') : ''; };
  // команда — строкой: название и номера, выезжавшие у этой марки
  const teamRow = (m, t) => {
    const nums = [...new Set(scopeRows(t.rows).filter(r => r.ch.maker === m.name).map(r => r.ch.num))].sort((a, b) => a - b);
    return `<li><span>${tlink(t.name)}</span><span class="mteam-nums">${nums.map(n => door(n, numColor(t.entries, n), 'xs', '', `data-car="${esc(n)}"`)).join('')}</span></li>`;
  };
  const teamsOf = m => [...teams.values()].filter(t => t.makers.has(m.name) && scopeRows(t.rows).some(r => r.ch.maker === m.name));
  return `<section class="first">
    ${h2('Производители', scopeLabel())}
    <div class="grid mgrid">${list.map(x => {
    // лучшее значение среди марок — золотом (если оно одно не у всех)
    const gold = (k, better = Math.max) => { const vals = list.map(k).filter(v => v != null); const b = better(...vals); return vals.length && new Set(vals).size > 1 && k(x) === b ? ' class="gold"' : ''; };
    return `<div class="card mc" style="--c:${makerColor(x.m.name)}">
        <div class="mc-head"><span class="mc-name">${makerLogo(x.m.name)} ${esc(x.m.name)}</span></div>
        <div class="tc-stats"><span${gold(wobKey)}><b>${winOrBest(x).num}</b>${winOrBest(x).short}</span><span${gold(y => y.pts)}><b>${x.pts}</b>очки</span><span${gold(y => y.podiums)}><b>${x.podiums}</b>подиумы</span></div>
        <p class="mini-label">Лучшие пилоты</p>
        <ol class="toplist">${topPilots(x.m).map(([w, p]) => `<li>${makerCar(x.m, w)}${plink(w)}<span class="muted">${p}</span></li>`).join('') || '<li class="muted">Пока без стартов</li>'}</ol>
        <p class="mini-label">Команды</p>
        ${CHAMPS[champ].numbers && teamsOf(x.m).length ? `<ul class="mteams">${teamsOf(x.m).map(t => teamRow(x.m, t)).join('')}</ul>`
        : `<div class="chiprow">${teamsOf(x.m).map(t => tlink(t.name)).join(' ') || '<span class="muted">—</span>'}</div>`}
      </div>`;
  }).join('')}</div>
  </section>
  <section>
    ${h2('Доля очков по сезонам', CHAMPS[champ].title)}
    <div class="card" style="padding:16px"><div class="chart-box" style="height:260px;padding:0"><canvas id="mkshare" role="img" aria-label="Доля очков производителей по сезонам"></canvas></div></div>
  </section>
  <section>
    ${h2('Победы по сезонам', CHAMPS[champ].title)}
    <div class="card" style="padding:16px"><div class="chart-box" style="height:260px;padding:0"><canvas id="mkwins" role="img" aria-label="Победы производителей по сезонам"></canvas></div></div>
  </section>`;
}
after.makers = () => {
  const { seasons, makers } = DATA;
  const ms = [...makers.values()];
  const per = (m, s) => statsOf(m.rows.filter(r => r.race.date === s.date));
  const totals = seasons.map(s => ms.reduce((a, m) => a + per(m, s).pts, 0));
  const alpha = (c, i) => cur === 'all' || seasons[i].key === cur ? c : c + '55';
  const common = (title, extra) => ({
    maintainAspectRatio: false, animation: false,
    plugins: { legend: { position: 'top', align: 'start', labels: { color: css('--text-2'), boxWidth: 12, boxHeight: 12, borderRadius: 0, generateLabels: ch => ch.data.datasets.map((d, i) => ({ text: d.label, fillStyle: css(MAKER_VAR[d.label] || '--line-off'), strokeStyle: 'transparent', lineWidth: 0, datasetIndex: i, hidden: !ch.isDatasetVisible(i), fontColor: css('--text-2'), borderRadius: 0 })) } }, tooltip: extra },
    scales: {
      x: { grid: { display: false }, ticks: { color: i => seasons[i.index]?.key === cur ? css('--text') : css('--text-2'), font: i => ({ weight: seasons[i.index]?.key === cur ? '700' : '400' }) } },
      y: { grid: { color: css('--grid') }, border: { display: false }, ticks: { color: css('--muted'), precision: 0, callback: title } }
    },
  });
  const labels = seasons.map(s => `Сезон ${s.n} · ${dm(s.date)}`);
  charts.push(new Chart(document.getElementById('mkshare'), {
    type: 'bar',
    data: { labels, datasets: ms.map(m => ({ label: m.name, data: seasons.map((s, i) => totals[i] ? +(per(m, s).pts / totals[i] * 100).toFixed(1) : 0), backgroundColor: seasons.map((_, i) => alpha(css(MAKER_VAR[m.name] || '--line-off'), i)), borderColor: css('--surface'), borderWidth: { top: 1 } /* рамка со всех сторон съедала доли в 2–3% */, borderSkipped: false, stack: 's' })) },
    options: { ...common(v => v + '%', { callbacks: { label: i => ` ${i.dataset.label}: ${i.raw}% (${per(ms[i.datasetIndex], seasons[i.dataIndex]).pts} очк.)` } }), scales: { ...common(v => v + '%').scales, x: { ...common().scales.x, stacked: true }, y: { ...common(v => v + '%').scales.y, stacked: true, max: 100 } } },
  }));
  charts.push(new Chart(document.getElementById('mkwins'), {
    type: 'bar',
    data: { labels, datasets: ms.map(m => ({ label: m.name, data: seasons.map(s => per(m, s).wins), backgroundColor: seasons.map((_, i) => alpha(css(MAKER_VAR[m.name] || '--line-off'), i)), borderRadius: 0, borderSkipped: 'bottom' })) },
    options: common(v => v, { callbacks: { label: i => ` ${i.dataset.label}: ${i.raw} ${plural(i.raw, 'победа', 'победы', 'побед')}` } }),
  }));
};

// ---------- чартеры ----------
function viewCharters() {
  const { entries, charterDates, hasNext, rank, seasons } = DATA;
  const cols = [...charterDates, ...(hasNext ? [NEXT] : [])];
  if (!cols.length) return `<section class="first">${h2('Чартеры', 'все сезоны')}${emptyState('Чартеры ещё не заполнены', 'Номера и пилоты появятся, когда в таблице отметят состав на сезон')}</section>`;
  const nums = [...new Set(entries.map(e => e.num))].sort((a, b) => a - b);
  const rows = nums.map(n => ({ n, es: entries.filter(e => e.num === n) }))
    .filter(r => !hideEmpty || r.es.some(e => e.driver && cols.some(c => e.on[c])));
  const champs = Object.fromEntries(seasons.filter(s => !s.live).map(s => [s.date, s.champs]));
  const cellNum = n => CHAMPS[champ].numbers ? '' : `<span class="num">${esc(n)}</span>`; // с картинками номер уже стоит в первой колонке
  // все сезоны — матрица, конкретный — карточки команд
  if (cur !== 'all' && charterDates.length) {
    // выбранный сезон, иначе последний
    const at = charterDates.includes(cur) ? cur : charterDates.at(-1);
    // производители → команды → все номера команды; занят — если в этом сезоне на нём есть пилот
    const byMaker = Map.groupBy([...entries].sort((a, b) => a.num - b.num), e => e.maker);
    const makers = [...byMaker].sort(([a], [b]) => !a - !b || a.localeCompare(b)); // команды без производителя — в конце
    const pilotOf = (es, n) => es.find(e => e.num === n && e.on[at] && e.driver)?.driver;
    const numsOf = es => [...new Set(es.map(e => e.num))];
    const carTag = (es, n) => door(n, numColor(es, n, at), 'm', `<span class="car" style="--c:${numColor(es, n, at)}" data-car="${esc(n)}">#${esc(n)}</span>`, `data-car="${esc(n)}"`);
    const teamCard = ([team, es]) => `<div class="card cbt">
        <div class="cbt-head">${teamLogo(team)}${tlink(team, esc(team))}</div>
        ${numsOf(es).map(n => { const who = pilotOf(es, n); return `<div class="cbt-row">${carTag(es, n)}${who ? plink(who) : '<span class="muted">Свободно</span>'}</div>`; }).join('')}
      </div>`;
    return `<section class="first">
    ${h2('Чартеры', `сезон ${(seasons.find(s => s.date === at)?.n) ?? esc(at)}`)}
    ${makers.map(([m, es]) => {
      const nums = numsOf(es);
      return `<div class="cbm">
      <h3 class="cbm-head">${m ? `${MAKER_ICON[m] ? makerLogo(m) : ''} ${esc(m)}` : 'Без производителя'}<small>занято ${nums.filter(n => pilotOf(es, n)).length} из ${nums.length}</small></h3>
      <div class="cbg">${[...Map.groupBy(es, e => e.team)].map(teamCard).join('')}</div>
    </div>`;
    }).join('')}
  </section>`;
  }
  return `<section class="first">
    ${h2('Чартеры', 'все сезоны')}
    <div class="head-row"><label class="check"><input type="checkbox" id="hide-empty" ${hideEmpty ? 'checked' : ''}> Скрыть номера без пилотов</label><span class="legend-row" style="margin:0 0 12px">${FT_LEGEND}</span></div>
    <div class="card scroll"><table class="cm">
      <thead><tr><th>№</th>${cols.map(c => `<th>${c === NEXT ? 'След. сезон<small>план</small>' : `${esc(dm(c))}<small>сезон ${(seasons.find(s => s.date === c)?.n) ?? '—'}</small>`}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(({ n, es }) => `<tr><th scope="row">${door(n, numColor(es, n), 's', '№' + esc(n), `data-car="${esc(n)}"`)}</th>${cols.map(c => {
    const e = es.find(x => x.on[c] && x.driver) || es.find(x => x.on[c]);
    const any = e || es[0];
    if (!e?.driver) return `<td${c !== NEXT ? ` data-at="${esc(c)}"` : ''}><div class="cc empty" style="--c:${carColor(any)}" data-car="${esc(n)}">${cellNum(n)}<span class="abbr">${esc(teamStyle(any.team).short)}</span><span class="res">свободен</span>${ftBadge(e)}</div></td>`;
    const d = rank[c]?.[e.driver];
    return `<td${c !== NEXT ? ` data-at="${esc(c)}"` : ''}><div class="cc" style="--c:${carColor(e)}" data-car="${esc(n)}" ${tipAttr([`#${e.num} · ${e.team}`, e.maker, e.full ? 'Фулл-тайм — чартер выдан' : 'Без чартера', nm(e.driver), d && `P${d.rank} · ${d.pts} очк.`])}>
          ${cellNum(e.num)}<span class="abbr">${esc(teamStyle(e.team).short)}</span>
          <span class="drvname">${plink(e.driver)}</span>
          <span class="res">${d ? `P${d.rank} · ${d.pts}` : c === NEXT ? 'заявлен' : '&nbsp;'}${champs[c]?.includes(e.driver) ? ` ${CUP}` : ''}</span>${ftBadge(e)}
        </div></td>`;
  }).join('')}</tr>`).join('')}</tbody>
    </table></div>
  </section>`;
}
after.charters = () => {
  document.getElementById('hide-empty')?.addEventListener('change', e => { hideEmpty = e.target.checked; renderMain(); });
};

function openCar(num) {
  const { seasons, rank, charterDates, hasNext } = DATA;
  const es = DATA.entries.filter(e => e.num === num);
  const curE = es.find(e => e.on[DATA.lastDate]) || es.find(e => e.driver) || es[0];
  const all = DATA.rows.filter(r => r.ch?.num === num);
  const rows = scopeRows(all);
  const champs = Object.fromEntries(seasons.filter(s => !s.live).map(s => [s.date, s.champs]));
  const cols = [...charterDates, ...(hasNext ? [NEXT] : [])];
  showDialog(`
    <div class="dhead" style="--c:${carColor(curE)}"><p class="eyebrow">Машина · ${makerLogo(curE.maker)} · ${curE.full ? 'фулл-тайм' : 'без чартера'} · ${scopeLabel()}</p><h2 class="dtitle tl-title">${door(num, carColor(curE), 'xl', `<span class="bignum">#${esc(num)}</span>`)} ${teamLogo(curE.team, carColor(curE))}${tlink(curE.team, teamName(curE.team), carColor(curE))}</h2></div>
    ${carPhoto(curE)}
    ${statTiles(statsOf(rows))}
    <h3>По сезонам</h3>
    ${timeline(cols.map(c => {
    const e = es.find(x => x.on[c] && x.driver) || es.find(x => x.on[c]);
    const d = e?.driver && rank[c]?.[e.driver];
    return {
      at: c, color: e ? carColor(e) : '', sel: c === cur, empty: !e?.driver,
      top: c === NEXT ? 'След. сезон' : `Сезон ${seasons.find(s => s.date === c)?.n ?? ''} · ${esc(dm(c))}`,
      main: e?.driver ? plink(e.driver) : '<span class="muted">свободен</span>',
      full: e?.full, sub: e ? `${esc(teamStyle(e.team).short)}${d ? ` · P${d.rank} · ${d.pts}` : ''}${champs[c]?.includes(e.driver) ? ` ${CUP}` : ''}` : ''
    };
  }))}
    <h3>Гонки</h3>
    ${rows.length ? `<div class="scroll"><table class="data"><thead><tr><th data-best="none">Гонка</th><th data-best="none">Пилот</th><th class="c" data-best="none">Место</th><th class="r" data-best="none">Очки</th></tr></thead><tbody>
      ${rows.map(r => `<tr class="${r.race.counted ? '' : 'off'}" data-at="${esc(r.race.date)}"><td data-v="${r.race.id}">${rlink(r.race)}<small class="maker-sub">${esc(dm(r.race.date))}</small></td><td data-v="${esc(nm(r.who))}">${plink(r.who)}</td><td class="c" data-v="${r.pos}"><span class="cell sm ${posCls(r.pos)}">${r.pos}</span></td><td class="r" data-v="${r.pts}">${r.race.counted ? r.pts : '<span class="muted">вне зачёта</span>'}</td></tr>`).join('')}
    </tbody></table></div>` : emptyState('На этой машине ещё не выезжали', 'Гонки появятся здесь после первого старта')}
  `);
}

// ---------- пилот ----------
function openPilot(who) {
  const { titles, seasons, rank, names, charterDates, hasNext } = DATA;
  const all = DATA.rows.filter(r => r.who === who);
  const my = scopeRows(all);
  const st = statsOf(my);
  const pens = my.filter(r => r.penalty);
  const cols = [...charterDates, ...(hasNext ? [NEXT] : [])];
  const car = lastCar(who);
  // прошлые машины: все, на которых пилот ездил, кроме нынешней; один номер — одна карточка со всеми его сезонами
  const past = [...Map.groupBy(seasons.map(s => ({ s, e: chOf(who, s.date) })).filter(x => x.e && x.e.num !== car?.num).reverse(), x => x.e.num).values()]
    .map(xs => carPhoto(xs[0].e, { team: true, small: `${xs.length > 1 ? 'Сезоны' : 'Сезон'} ${xs.map(x => x.s.n).reverse().join(', ')}` })).join('');
  showDialog(`
    <div class="dhead" style="--c:${car ? carColor(car) : 'var(--line-off)'}">
      <h2 class="dtitle tl-title">${car ? door(car.num, carColor(car), 'xl', '') : ''}<span>${esc(nm(who))} ${titles[who] ? CUP.repeat(titles[who]) : ''}</span></h2>${DATA.pilots.has(who) ? `<button class="btn-cmp" data-cmp="${esc(who)}|${esc((V.standings.find(d => d.who !== who) || {}).who ?? '')}">Сравнить</button>` : ''}</div>
    ${carPhoto(car, { team: true })}
    ${statTiles(st, tile('Титулы', titles[who] || 0, `идеальных гонок: ${st.perfect}`, true))}
    <h3>Карьера</h3>
    ${timeline(cols.map(c => {
    const e = chOf(who, c), d = rank[c]?.[who], s = seasons.find(x => x.date === c);
    return {
      at: c, color: e ? carColor(e) : '', sel: c === cur, empty: !e && !d,
      top: c === NEXT ? 'След. сезон' : `Сезон ${s?.n ?? ''} · ${esc(dm(c))}`,
      main: d ? `<span class="tl-rank${medal(d.rank)}">P${d.rank}</span> ${d.pts} очк.${s?.champs.includes(who) && !s.live ? ` ${CUP}` : ''}` : c === NEXT && e ? 'заявлен' : '<span class="muted">—</span>',
      sub: e ? `${door(e.num, carColor(e), 's', '#' + esc(e.num))} ${tlink(e.team, undefined, carColor(e))} ${makerLogo(e.maker)}` : d ? 'без чартера' : ''
    };
  }).filter(i => !i.empty))}
    ${past ? `<h3>Прошлые машины</h3><div class="snaps">${past}</div>` : ''}
    ${!st.starts && seasonOf() ? emptyState(`В сезоне ${seasonOf().n} не выступал`, 'Выберите «Все сезоны» или другой сезон, чтобы увидеть результаты') : ''}
    ${my.length ? pilotRaces(my) : ''}
    ${pens.length ? `<h3>Штрафы</h3><ul class="plain">${pens.map(r => `<li>${rlink(r.race)} ${esc(dm(r.race.date))}: −${r.penalty} (финиш ${r.origPos} → ${r.pos})${r.penaltyNote ? ` — ${esc(r.penaltyNote)}` : ''}</li>`).join('')}</ul>` : ''}
  `);
}

// ---------- сравнение пилотов ----------
function openCompare(a, b) {
  const all = [...DATA.pilots.keys()].sort((x, y) => nm(x).localeCompare(nm(y), 'ru'));
  if (!DATA.pilots.has(a)) a = V.standings[0]?.who;
  if (!DATA.pilots.has(b) || b === a) b = V.standings.find(d => d.who !== a)?.who;
  const S = w => statsOf(scopeRows(DATA.rows.filter(r => r.who === w)));
  const A = S(a), B = S(b);
  // стороны — фиксированные контрастные цвета (у пилотов одной команды цвета совпали бы)
  const color = w => w === a ? 'var(--s1)' : 'var(--s2)';
  const sel = (v, side) => `<select class="cmp-sel" data-side="${side}" aria-label="Пилот ${side === 'a' ? 1 : 2}">${all.map(p => `<option value="${esc(p)}"${p === v ? ' selected' : ''}>${esc(nm(p))}</option>`).join('')}</select>`;
  // [подпись, значение A, значение B, что лучше: max | min, формат]
  const fmtBest = st => st.best ? `P${st.best.pos} <i class="mult">(×${st.bestCount})</i>` : '—';
  const rows = [
    ...(cur === 'all' ? [['Титулы', DATA.titles[a] || 0, DATA.titles[b] || 0, 'max']] : []),
    ['Очки', A.pts, B.pts, 'max'],
    ['Победы', A.wins, B.wins, 'max'],
    ['Подиумы', A.podiums, B.podiums, 'max'],
    ['Лучший результат', A.best ? A.best.pos * 1000 - A.bestCount : null, B.best ? B.best.pos * 1000 - B.bestCount : null, 'min', [fmtBest(A), fmtBest(B)]],
    ['Ср. место', A.avg, B.avg, 'min', [A.avg?.toFixed(1) ?? '—', B.avg?.toFixed(1) ?? '—']],
    ['Идеальные гонки', A.perfect, B.perfect, 'max'],
    ['Лидер кругов', A.most, B.most, 'max'],
    ['Лидировал', A.led, B.led, 'max'],
    ['Старты', A.starts, B.starts, null],
    ['Сходы', A.dnf, B.dnf, 'min'],
  ];
  const winSide = (va, vb, dir) => !dir || va == null || vb == null || va === vb ? '' : (dir === 'max' ? va > vb : va < vb) ? 'a' : 'b';
  // Очные встречи: зачётные гонки, где стартовали оба
  const h2h = scopeRows(DATA.rows.filter(r => r.who === a && r.race.counted))
    .map(ra => ({ race: ra.race, ra, rb: ra.race.rows.find(r => r.who === b) })).filter(x => x.rb);
  const aw = h2h.filter(x => x.ra.pos < x.rb.pos).length, bw = h2h.length - aw;
  showDialog(`
    <div class="dhead"><p class="eyebrow">Пилоты · ${scopeLabel()}</p><h2 class="dtitle">Сравнение</h2></div>
    <div class="cmp-head">
      <div class="cmp-side" style="--c:${color(a)}">${sel(a, 'a')}<a href="#" class="lnk" data-pilot="${esc(a)}">карточка</a></div>
      <span class="cmp-vs">vs</span>
      <div class="cmp-side b" style="--c:${color(b)}">${sel(b, 'b')}<a href="#" class="lnk" data-pilot="${esc(b)}">карточка</a></div>
    </div>
    <div class="cmp-rows">${rows.map(([label, va, vb, dir, f]) => {
    const w = winSide(va, vb, dir); return `<div class="cmp-row">
      <span class="cmp-v${w === 'a' ? ' win' : ''}">${f ? f[0] : va ?? '—'}</span><span class="cmp-l">${label}</span><span class="cmp-v b${w === 'b' ? ' win' : ''}">${f ? f[1] : vb ?? '—'}</span></div>`;
  }).join('')}</div>
    <h3>Очные встречи</h3>
    ${h2h.length ? `<div class="h2h"><span class="h2h-n">${aw}</span><div class="h2h-bar"><i style="flex:${aw || 0.001};background:${color(a)}"></i><i style="flex:${bw || 0.001};background:${color(b)}"></i></div><span class="h2h-n">${bw}</span></div>
      <p class="h2h-cap">Кто финишировал выше в ${h2h.length} ${plural(h2h.length, 'общей гонке', 'общих гонках', 'общих гонках')}</p>
      <details class="h2h-list"><summary>Все очные гонки</summary><div class="scroll"><table class="data nomax"><thead><tr><th data-best="none">Гонка</th><th class="c">${esc(nm(a))}</th><th class="c">${esc(nm(b))}</th></tr></thead><tbody>
      ${h2h.map(x => `<tr data-at="${esc(x.race.date)}"><td data-v="${x.race.id}">${rlink(x.race)} <span class="muted">${esc(dm(x.race.date))}</span></td><td class="c" data-v="${x.ra.pos}"><span class="cell sm ${posCls(x.ra.pos)}">${x.ra.pos}</span></td><td class="c" data-v="${x.rb.pos}"><span class="cell sm ${posCls(x.rb.pos)}">${x.rb.pos}</span></td></tr>`).join('')}
      </tbody></table></div></details>`
      : emptyState('Ещё не встречались на трассе', 'Очные встречи появятся, когда оба пилота стартуют в одной зачётной гонке')}
  `);
  document.querySelectorAll('.cmp-sel').forEach(s => s.addEventListener('change', () => {
    const v = { a, b, [s.dataset.side]: s.value };
    go({ ...NO_MODAL, cmp: `${v.a}|${v.b}` });
  }));
}

// ---------- справка ----------
function openHelp() {
  // места с одинаковыми очками склеиваются в диапазон: «12–30 → 1»
  const places = Object.keys(DATA.placePts).map(Number).sort((a, b) => a - b), groups = [];
  for (const p of places) {
    const g = groups.at(-1);
    if (g && DATA.placePts[p] === g.pts && p === g.to + 1) g.to = p; else groups.push({ from: p, to: p, pts: DATA.placePts[p] });
  }
  const sec = (title, body) => `<section class="help-sec"><h3>${title}</h3>${body}</section>`;
  showDialog(`
    <div class="dhead"><p class="eyebrow">Справка</p><h2 class="dtitle">Как считаются очки</h2></div>
    <div class="help-grid">
    ${sec('Очки за гонку', `<table class="help-pts"><thead><tr><th>Место</th><th class="r">Очки</th></tr></thead><tbody>
      ${groups.map(g => `<tr><td>${g.from === g.to ? g.from : `${g.from}–${g.to}`}</td><td class="r"><b>${g.pts}</b></td></tr>`).join('')}</tbody></table>
      <p>${DATA.winBonus ? `Победителю — ещё <b>+${DATA.winBonus}</b>. ` : ''}+1 очко начисляется каждому, кто пролидировал один круг. Еще +1 очко за лидерство с наибольшим числом кругов</p>`)}
    <div>
    ${sec('Место в зачёте', '<p>Больше очков — выше. При равенстве сравниваются победы, затем вторые места, третьи и так далее. При полном равенстве место делится.</p>')}
    ${sec('Сезон и чемпион', '<p>Сезон — все гонки одного вечера. Чемпион — первый в личном зачёте после всех гонок сезона.</p>')}
    ${sec('Вне зачёта и штрафы', '<p>Гонка вне зачёта показывается, но очков не приносит; место финиша в ней учитывается в «Топ-3». Штраф сдвигает пилота вниз на указанное число позиций, очки пересчитываются.</p>')}
    ${sec('Идеальная гонка', '<p>Победа и наибольшее лидирование в одной гонке — максимум очков, который можно взять.</p>')}
    </div>
    </div>
    ${sec('Значки', `<div class="legend-row help-legend">
      <span><span class="cell c1">1</span><span class="cell c2">2</span><span class="cell c3">3</span> подиум</span>
      <span><span class="cell c45">4</span> 4–5 место</span>
      <span><span class="cell c6">6</span> 6 и ниже</span>
      <span><i class="mk led static">★</i> лидировал</span>
      <span><i class="mk star static">★</i> наибольшее лидирование</span>
      <span><i class="mk perfect static">✦</i> идеальная гонка</span>
      <span><i class="mk dnf static">✕</i> сход</span>
      <span><i class="mk pen static">−1</i> штраф в позициях</span>
      ${FT_LEGEND}
      <span>${CUP} чемпион сезона</span>
    </div>`)}
  `);
}

// ---------- трассы ----------
let trackFilter = '';
const trackType = t => TRACK_TYPES[t.type]?.[0] ?? '';
const raceCount = t => t.races.length ? `${t.races.length} ${plural(t.races.length, 'гонка', 'гонки', 'гонок')}` : 'ещё не ездили';
const trackPic = (file, cls, alt) => `<span class="plate ${cls}">${file ? `<img src="tracks/${encodeURIComponent(file)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : ''}</span>`;
function viewTracks() {
  const all = [...DATA.tracks.values()].sort((a, b) => b.races.length - a.races.length || a.no - b.no);
  const list = all.filter(t => !trackFilter || t.type === trackFilter);
  const types = Object.entries(TRACK_TYPES).filter(([k]) => all.some(t => t.type === k));
  return `<section class="first">
    <div class="head-row">${h2('Трассы', 'за всё время')}
      <div class="seg trk-seg" role="group" aria-label="Тип трассы">${[['', ['', 'Все']], ...types].map(([k, [, label]]) => `<button data-type="${k}" aria-pressed="${k === trackFilter}">${label}</button>`).join('')}</div></div>
    ${list.length ? `<div class="grid trk-grid">${list.map(t => `<a href="#" class="card trk${t.races.length ? '' : ' dim'}" data-track="${esc(t.name)}">
      ${trackPic(t.logo, '', '')}
      <span class="trk-body"><span class="trk-title">${esc(t.name)}</span><span class="trk-type">${trackType(t)}</span>
        <span class="trk-stat"><span>${raceCount(t)}</span>${t.record ? `<span class="fl" ${tipAttr(['Быстрейший круг в гонке'])}>${ic('clock')} ${fmtTime(t.record.fastestLap)}</span>` : ''}</span></span>
    </a>`).join('')}</div>` : emptyState('Трасс пока нет', 'Они появятся, когда будет заполнен лист «Трассы»')}
  </section>`;
}
after.tracks = () => document.querySelectorAll('.trk-seg [data-type]').forEach(b => b.addEventListener('click', () => {
  const x = b.parentElement.scrollLeft;
  trackFilter = b.dataset.type; renderMain();
  const seg = document.querySelector('.trk-seg'); seg.scrollLeft = x; seg.querySelector('[aria-pressed="true"]').focus();
}));

function openTrack(name) {
  const t = DATA.tracks.get(name), { races, record: rec } = t;
  const nOf = s => DATA.seasons.find(x => x.date === s.date).n;
  const fastest = s => s.rows.filter(r => r.fastest).map(r => plink(r.who)).join(', ');
  const nSeasons = new Set(races.map(s => s.date)).size, off = races.filter(s => !s.counted).length;
  // в ячейке — только ник, цифры — в подсказке, если они записаны
  const nickCell = (rows, tip, cls = '') => {
    const names = rows.map(r => nm(r.who)).join(', ');
    // подсказка — на всей ячейке: на телефоне тап по нику открывает пилота, а рядом с ним — цифры
    return `<td data-v="${esc(names)}"${tip ? ` ${tipAttr([tip])} aria-label="${esc(`${names}: ${tip}`)}"` : ''}>${names ? `<span${cls && ` class="${cls}"`}>${rows.map(r => plink(r.who)).join(', ')}</span>` : '<span class="muted">—</span>'}</td>`;
  };
  // в ранних сезонах вместо числа кругов стоят метки: 1 — лидировал, 2 — больше всех; число показываем, если в сезоне есть значения больше 2
  const counts = new Set(DATA.rows.filter(r => r.laps > 2).map(r => r.race.date));
  const ledCell = s => {
    const max = counts.has(s.date) ? Math.max(0, ...s.rows.map(r => r.laps)) : 0, top = s.rows.filter(r => max ? r.laps === max : r.most);
    return nickCell(top, max ? `Лидировал ${max} ${plural(max, 'круг', 'круга', 'кругов')}` : '');
  };
  const offMark = '<small class="muted">вне зачёта</small>';
  showDialog(`
    <div class="dhead"><p class="eyebrow">${['Трасса', trackType(t)].filter(Boolean).join(' · ')}</p><h2 class="dtitle">${esc(t.name)}</h2></div>
    <div class="trk-top"><div class="trk-info">
      ${trackPic(t.logo, 'logo', '')}
      ${tile('Гонок', races.length, races.length ? [`в ${nSeasons} ${plural(nSeasons, 'сезоне', 'сезонах', 'сезонах')}`, off && `${off} вне зачёта`].filter(Boolean).join(' · ') : 'ещё не ездили')}
      ${t.miles ? tile('Длина круга', t.miles, `${t.miles === 1 ? 'миля' : 'мили'} · ${(t.miles * 1.609344).toFixed(2)} км`) : ''}
      ${tile('Быстрейший круг в гонке', rec ? fmtTime(rec.fastestLap) : '—', rec ? `${fastest(rec)} · сезон ${nOf(rec)} · ${esc(dm(rec.date))}${rec.counted ? '' : ' · вне зачёта'}` : 'время кругов не записано', true)}
    </div>${trackPic(t.map, 'map', `Конфигурация трассы ${t.name}`)}</div>
    ${races.length ? `<h3>Гонки на трассе</h3>
    <div class="scroll"><table class="data"><thead><tr><th class="opt" data-best="none">Сезон</th><th data-best="none">Этап</th><th data-best="none">Победитель</th><th data-best="none">Лидер кругов</th><th data-best="none">Лучший круг</th></tr></thead><tbody>
    ${races.map((s, i) => `<tr data-at="${esc(s.date)}"><td class="opt" data-v="${i + 1}">${nOf(s)} · ${esc(dm(s.date))}</td><td data-v="${esc(s.track)}"><a class="lnk" href="#" data-race="${esc(s.id)}">${esc(s.track)}</a>${s.counted ? '' : ` ${offMark}`}<small class="sm-only">${nOf(s)} · ${esc(dm(s.date))}</small></td><td>${s.rows.filter(r => r.pos === 1).map(r => plink(r.who)).join(', ')}</td>${ledCell(s)}${nickCell(s.rows.filter(r => r.fastest), s.fastestLap == null ? '' : `${s === rec ? 'Рекорд трассы' : 'Лучший круг'}: ${fmtTime(s.fastestLap)}`, s === rec ? 'fl' : '')}</tr>`).join('')}
    </tbody></table></div>` : ''}
  `);
}

// Результаты гонок пилота: хронологически, с временем и лучшим кругом, если они записаны
function pilotRaces(rows) {
  const hasTime = rows.some(r => r.time != null || r.gap != null || r.dnfReason), hasLap = rows.some(r => r.lap != null);
  // у пилота бывают гонки обоих видов: с общим временем и только с отставаниями
  const timeHead = !rows.some(r => r.race.gapsOnly) ? 'Время' : rows.some(r => r.time != null) ? 'Время / отст.' : 'Отставание';
  return `<h3>Результаты</h3><div class="scroll"><table class="data">
    <thead><tr><th data-best="none">Гонка</th><th class="c" data-best="none">Место</th><th class="c" data-best="none" data-sort="off" aria-label="Идеальная гонка"></th>${hasTime ? `<th class="r" data-best="none">${timeHead}</th>` : ''}${hasLap ? '<th class="r opt" data-best="none">Лучший круг</th>' : ''}<th class="r" data-best="none">Очки</th><th class="r opt">Лидирование</th></tr></thead>
    <tbody>${rows.map(r => `<tr class="${r.race.counted ? '' : 'off'}" data-at="${esc(r.race.date)}">
      <td data-v="${r.race.id}">${rlink(r.race)}${r.race.counted ? '' : ' <span class="badge off">вне зачёта</span>'}</td>
      <td class="c" data-v="${r.pos}"><span class="cell sm ${posCls(r.pos)}">${r.pos}</span>${penMark(r)}</td><td class="c">${r.perfect ? `<i class="mk perfect static" ${tipAttr(['Идеальная гонка', 'Победа и наибольшее лидирование'])}>✦</i>` : ''}</td>
      ${hasTime ? `<td class="r" data-v="${r.dnf ? 1e9 : r.time ?? ''}">${r.dnf ? `<span class="dnf-t">${esc(r.dnfReason || 'сход')}</span>` : r.time != null ? fmtTime(r.time) : r.race.gapsOnly ? timeCell(r) : ''}${hasLap && r.lap != null ? `<small class="sm-only">${lapCell(r)}</small>` : ''}</td>` : ''}${hasLap ? `<td class="r opt" data-v="${r.lap ?? ''}">${lapCell(r)}</td>` : ''}
      <td class="r pts" data-v="${r.pts}">${r.race.counted ? r.pts : '<span class="muted">0</span>'}${r.laps ? `<small class="sm-only">${lapsCell(r)}</small>` : ''}</td><td class="r opt" data-v="${r.laps}">${lapsCell(r)}</td>
    </tr>`).join('')}</tbody></table></div>`;
}

// ---------- протокол гонки ----------
// Ячейки результата гонки (протокол и окно пилота): время/отставание/круги/сход, лучший круг, лидирование
function timeCell(r) {
  const s = r.race;
  if (r.dnf) return `<span class="dnf-t">${esc(r.dnfReason || 'сход')}</span>`;
  if (r.gap != null) return `<span class="gap">+${fmtTime(r.gap)}</span>`;
  if (r.time == null) return s.gapsOnly || s.rows.some(x => x.time != null) ? '<span class="muted">—</span>' : ''; // только причины сходов — без прочерков
  if (r.lapsDown) return `<span class="gap">+${r.lapsDown} ${plural(r.lapsDown, 'круг', 'круга', 'кругов')}</span>`;
  return r.time === s.leaderTime ? fmtTime(r.time) : `<span class="gap">+${fmtTime(r.time - s.leaderTime)}</span>`;
}
const timeSort = r => r.dnf ? 1e9 : r.gap != null ? (r.race.leaderTime ?? 0) + r.gap : r.time == null ? (r.race.gapsOnly && r.srcPos === 1 ? 0 : '') : (r.lapsDown || 0) * 1e6 + r.time;
const lapCell = r => r.lap == null ? '<span class="muted">—</span>' : r.fastest ? `<span class="fl" ${tipAttr(['Быстрейший круг гонки'])}>${ic('clock')} ${fmtTime(r.lap)}</span>` : fmtTime(r.lap);
const lapsCell = r => r.laps ? `${r.race.lapsKnown ? `${r.laps} кр. · ` : ''}+${r.bonus}${r.most ? ' ★' : ''}` : '<span class="muted">—</span>';
const penMark = r => r.penalty ? ` <i class="mk pen static" ${tipAttr([`Штраф −${r.penalty}`, r.penaltyNote, `финиш ${r.origPos} → ${r.pos}`])}>−${r.penalty}</i>` : '';

function openRace(id) {
  const s = DATA.list.find(x => x.id === id);
  // время: у победителя — полное, у остальных — отставание от него или круги; сход — с причиной
  const hasTime = s.rows.some(r => r.time != null || r.gap != null || r.dnfReason), hasLap = s.fastestLap != null;
  showDialog(`
    <div class="dhead"><p class="eyebrow">Протокол · ${esc(s.date)}</p><h2 class="dtitle">${esc(trackName(s.track))}</h2>${DATA.tracks.has(s.place) ? `<a class="lnk" href="#" data-track="${esc(s.place)}">О трассе ${esc(s.place)} ›</a>` : ''}</div>
    ${s.counted ? '' : '<div class="badges"><span class="badge off">вне зачёта</span></div>'}
    ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
    ${s.penalties.map(p => `<p class="note">Штраф: ${esc(penText(p))}</p>`).join('')}
    <div class="scroll" style="margin-top:12px"><table class="data">
      <thead><tr><th data-best="none">Место</th><th data-best="none">Пилот</th><th class="opt" data-best="none">Машина</th><th class="c" data-best="none">Марка</th>${hasTime ? `<th class="r" data-best="none">${s.gapsOnly ? 'Отставание' : 'Время'}</th>` : ''}${hasLap ? '<th class="r opt" data-best="none">Лучший круг</th>' : ''}<th class="r" data-best="none">Очки</th><th class="r opt">Лидирование</th></tr></thead>
      <tbody>${s.rows.map(r => `<tr><td class="pos${medal(r.pos)}" data-v="${r.pos}">${r.pos}${penMark(r)}</td><td data-v="${esc(nm(r.who))}">${r.perfect ? `<i class="mk perfect static" ${tipAttr(['Идеальная гонка', 'Победа и наибольшее лидирование'])}>✦</i> ` : ''}${plink(r.who)}</td><td class="opt" data-v="${esc(r.ch?.num ?? '')}">${carTag(r.ch)}</td><td class="c" data-v="${esc(r.ch?.maker ?? '')}">${r.ch ? makerLogo(r.ch.maker) : '<span class="muted">—</span>'}</td>
        ${hasTime ? `<td class="r" data-v="${timeSort(r)}">${timeCell(r)}${hasLap && r.lap != null ? `<small class="sm-only">${lapCell(r)}</small>` : ''}</td>` : ''}${hasLap ? `<td class="r opt" data-v="${r.lap ?? ''}">${lapCell(r)}</td>` : ''}<td class="r pts">${s.counted ? r.pts : '<span class="muted">0</span>'}${r.laps ? `<small class="sm-only">${lapsCell(r)}</small>` : ''}</td><td class="r opt" data-v="${r.laps}">${lapsCell(r)}</td></tr>`).join('')}</tbody>
    </table></div>
  `);
  document.getElementById('dlg-body').dataset.at = s.date; // ссылки из протокола ведут в сезон гонки
}

// ---------- график сезона ----------
function colorOf(who) { return picked.has(who) ? `var(--s${picked.get(who) + 1})` : 'var(--line-off)'; }
function toggle(who, quiet) {
  if (picked.has(who)) picked.delete(who);
  else {
    const used = new Set(picked.values());
    const free = [...Array(SLOTS).keys()].find(i => !used.has(i));
    if (free === undefined) return;
    picked.set(who, free);
  }
  if (!quiet) paintSelection();
}
// Выбранные на графике гонщики; никто не выбран — первые три. Их цветами помечены имена в таблице
function ensurePicked() {
  const st = V.standings;
  for (const w of [...picked.keys()]) if (!st.some(d => d.who === w)) picked.delete(w);
  if (!picked.size) st.slice(0, 3).forEach(d => toggle(d.who, true));
}
let chart;
function drawChart() {
  const { list, standings, progress } = V;
  const dot = ({ chart }) => chart.width / list.length < 14 ? 0 : 4; // гонок много, а экран узкий — точки закрыли бы линии
  chart = new Chart(document.getElementById('chart'), {
    type: 'line',
    data: {
      labels: list.map(s => (cur === 'all' ? raceName(s) : trackName(s.track)) + (s.counted ? '' : ' · вне зачёта')),
      datasets: [...standings].reverse().map(d => ({ label: d.who, data: progress[d.who], borderWidth: 2, pointRadius: dot, pointHoverRadius: 6, tension: 0 })),
    },
    options: {
      maintainAspectRatio: false, animation: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: { itemSort: (a, b) => b.parsed.y - a.parsed.y, filter: i => !picked.size || picked.has(i.dataset.label), callbacks: { label: i => ` ${nm(i.dataset.label)}: ${i.parsed.y}` } },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: css('--text-2'), maxRotation: 0, autoSkip: true, autoSkipPadding: 12, callback(v) { return this.getLabelForValue(v).split(' · ')[0]; } } },
        y: { beginAtZero: true, grid: { color: css('--grid') }, border: { display: false }, ticks: { color: css('--muted'), precision: 0 } },
      },
    },
  });
  charts.push(chart);
  paintSelection();
}
function paintSelection() {
  document.querySelectorAll('[data-sw]').forEach(el => el.style.background = colorOf(el.dataset.sw));
  document.querySelectorAll('.chip[data-who]').forEach(el => el.setAttribute('aria-pressed', picked.has(el.dataset.who)));
  if (!chart || !chart.canvas?.isConnected) return;
  for (const ds of chart.data.datasets) {
    const on = picked.has(ds.label);
    const c = on ? css(`--s${picked.get(ds.label) + 1}`) : css('--line-off');
    Object.assign(ds, { borderColor: c, pointBackgroundColor: c, pointBorderColor: css('--surface'), pointBorderWidth: 2, order: on ? 0 : 1, borderWidth: on ? 2.5 : 1.5 });
  }
  chart.update();
}

// ---------- старт ----------
// Скелетон на время первой загрузки — вёрстка не прыгает, видно, что идёт загрузка
const skeleton = () => `<div class="skel" aria-busy="true" aria-label="Загрузка данных">
  <div class="skel-chips">${'<i></i>'.repeat(5)}</div>
  <div class="tiles">${'<div class="card tile"><i class="s1"></i><i class="s2"></i><i class="s3"></i></div>'.repeat(4)}</div>
  <i class="skel-h"></i>
  <div class="card skel-rows">${'<i></i>'.repeat(8)}</div>
</div>`;
// Чемпионаты грузятся по мере открытия и остаются в памяти; «Обновить» перечитывает открытый
const cache = {}, pending = {};
const reloadBtn = document.getElementById('reload');
function renderHead() {
  document.getElementById('hero').dataset.photo = champ;
  document.querySelectorAll('#champs [data-champ]').forEach(b => b.setAttribute('aria-pressed', b.dataset.champ === champ));
  reloadBtn.disabled = !!pending[champ]; reloadBtn.classList.toggle('loading', !!pending[champ]);
}
function selectChamp(c) {
  champ = c; DATA = cache[c]; cur = tab = null; picked = new Map(); backStack = [];
  hideTip();
  document.title = baseTitle();
  renderHead();
  if (DATA) return;
  if (dlg.open) dlg.close();
  charts.forEach(x => x.destroy()); charts = [];
  document.getElementById('seasonbar').innerHTML = '';
  document.getElementById('app').innerHTML = skeleton();
  load();
}
// Книга чемпионата → cache; вопрос при входе (quiz.js) и страница могут просить одну и ту же книгу — грузим её один раз
const books = {};
const loadBook = c => books[c] ??= (async () => {
  const { sheet: id, gids } = CHAMPS[c], keys = Object.keys(gids);
  const sheets = Object.fromEntries((await Promise.all(keys.map(k => sheet(id, gids[k])))).map((s, i) => [keys[i], s]));
  return cache[c] = build(parse(sheets, CHAMPS[c]));
})().finally(() => delete books[c]);
async function load() {
  const c = champ, first = !cache[c];
  if (pending[c]) return; // уже грузится — покажется, когда придёт
  pending[c] = true;
  if (first) document.getElementById('app').innerHTML = skeleton();
  renderHead();
  let error;
  try {
    await loadBook(c);
  } catch (e) { console.error(e); error = e; }
  delete pending[c];
  if (c !== champ) return; // пока грузилось, открыли другой чемпионат
  if (!error) { DATA = cache[c]; tab = null; }
  renderHead();
  // при первой загрузке — сообщение вместо страницы; при обновлении — страница остаётся, ошибка уведомлением
  if (error && first) document.getElementById('app').innerHTML = `<div class="status">Не удалось загрузить таблицу: ${esc(error.message)}</div>`;
  else if (error) toast('Не удалось обновить: ' + error.message);
  else { route(); if (!first) toast('Данные обновлены'); }
}
reloadBtn.addEventListener('click', load);
// «Выбор сезона» в шапке: логотипы чемпионатов выезжают справа и убираются той же кнопкой
const pickerBtn = document.getElementById('picker-btn');
pickerBtn.addEventListener('click', () => {
  const open = document.getElementById('hero').classList.toggle('picking');
  pickerBtn.setAttribute('aria-expanded', open);
  document.getElementById('champs').inert = !open;
});
document.getElementById('champs').addEventListener('click', e => {
  const c = e.target.closest('[data-champ]')?.dataset.champ;
  if (c && c !== champ) go({ ...NO_MODAL, season: null, c });
});
// ---------- тема ----------
const themeBtn = document.getElementById('theme');
function applyTheme(t, save) {
  document.documentElement.dataset.theme = t;
  themeBtn.innerHTML = ic(t === 'dark' ? 'sun' : 'moon');
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Светлая тема' : 'Тёмная тема');
  themeBtn.title = themeBtn.getAttribute('aria-label');
  if (save) try { localStorage.setItem('theme', t); } catch { }
  if (DATA) { renderMain(); if (dlg.open) route(); } // графики берут цвета из токенов — перерисовать
}
applyTheme(document.documentElement.dataset.theme || 'light');
themeBtn.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  let saved; try { saved = localStorage.getItem('theme'); } catch { }
  if (!saved) applyTheme(e.matches ? 'dark' : 'light');
});
route();
