// Вопрос при входе: раз в день, по мотивам загрузочного экрана NASCAR The Game: 2013.
// Вопросы сайт составляет сам по таблицам, поэтому они меняются после каждой гонки; вопросы о настоящих трассах — готовый список TRACK_FACTS.
// Посмотреть заставку в любое время: адрес сайта с «?quiz» (счёт тогда временный, до закрытия вкладки).
const QUIZ = { answer: 10, result: 4, wait: 8 }; // секунды: на ответ, на результат, на загрузку таблиц

// ---------- настоящие трассы ----------
// Вопросы не из таблиц: [трасса из листа «Трассы», тема, вопрос, верный ответ, [неверные], пояснение, порядок вариантов].
// Ответы сверены с источниками (список в PR 35) и верны для сезонов 2013 и 2015
const TRACK_FACTS = [
  ['Darlington', 'story', 'Почему Дарлингтон похож на яйцо?', 'Берегли пруд с рыбой', ['Мешала железная дорога', 'Ошиблись в чертежах'], 'Прежний хозяин земли просил не трогать пруд'],
  ['Talladega', 'story', 'Что было на месте Талладеги до трассы?', 'Военный аэродром', ['Ипподром', 'Угольная шахта'], 'База ВВС Аннистон, трасса открылась в 1969 году'],
  ['Bristol', 'story', 'Почему Бристоль не построили в Пайни-Флэтс, как хотели?', 'Против были священники', ['Мешала река', 'Земля была дорогой'], 'Трассу построили в 8 км южнее, на земле молочной фермы'],
  ['Auto Club', 'story', 'Финал какого фильма сняли на заводе, где потом построили Фонтану?', '«Терминатор 2»', ['«Робокоп»', '«Рокки 4»'], 'Сталелитейный завод Кайзера, трасса открылась в 1997 году'],
  ['Daytona', 'story', 'Откуда внутри Дейтоны взялось озеро?', 'Брали грунт для виражей', ['Было там до трассы', 'Вырыли для гонок на катерах'], 'Яму вырыли в 1958 году, и её залили грунтовые воды'],
  ['Atlanta', 'story', 'Что сделали с Атлантой при перестройке 1997 года?', 'Поменяли прямые местами', ['Укоротили круг', 'Залили бетоном'], 'Старт перенесли на бывшую заднюю прямую'],
  ['Richmond', 'story', 'Какой овал в 1988 году вырос с половины мили до трёх четвертей?', 'Ричмонд', ['Бристоль', 'Довер'], 'А открылся он в 1946 году с грунтовым покрытием'],
  ['Pocono', 'shape', 'Какой поворот Поконо сделан по образцу Индианаполиса?', 'Второй', ['Первый', 'Третий'], 'Первый взяли с Трентона, третий с Милуоки', ['Первый', 'Второй', 'Третий']],
  ['Indianapolis', 'shape', 'Какая трасса такой же длины, как Дейтона?', 'Индианаполис', ['Талладега', 'Мичиган'], 'У обеих круг 2,5 мили, чуть больше 4 км'],
  ['Dover', 'shape', 'Какой из этих овалов бетонный?', 'Довер', ['Ричмонд', 'Мичиган'], 'Бетон вместо асфальта там с 1995 года'],
  ['Homestead-Miami', 'shape', 'Какую трассу напоминал Хоумстед до перестройки 1997 года?', 'Индианаполис', ['Дейтону', 'Поконо'], 'Он открылся в 1995 году почти прямоугольным'],
  ['Sonoma', 'shape', 'Какой участок Сономы гонщики NASCAR объезжали в 2013 и 2015 годах?', '«Карусель»', ['«Штопор»', '«Ботинок»'], 'С 1998 по 2018 год ездили по срезке The Chute'],
  ['Watkins Glen', 'shape', 'Какую часть Уоткинс Глена NASCAR не использует?', '«Ботинок»', ['«Карусель»', '«Штопор»'], 'Без него круг 2,45 мили, а с ним ровно на милю длиннее'],
  ['Chicagoland', 'shape', 'У какого овала задняя прямая на самом деле сплошная дуга?', 'Чикаго', ['Канзас', 'Кентукки'], 'Поэтому на круге почти нет прямых участков'],
  ['Las Vegas', 'shape', 'Где в 2006 году подняли наклон поворотов с 12 до 20 градусов?', 'Лас Вегас', ['Канзас', 'Хоумстед'], 'Гонщики новую трассу поначалу ругали'],
  ['Michigan', 'shape', 'Мичиган и Фонтана одной длины. Где повороты круче?', 'Мичиган', ['Фонтана', 'Одинаково'], '18 градусов против 14, круг у обеих 2 мили', ['Мичиган', 'Одинаково', 'Фонтана']],
  ['Martinsville', 'first', 'Какая из этих трасс открылась раньше остальных?', 'Мартинсвилль', ['Дарлингтон', 'Дейтона'], '1947 год. Дарлингтон открыли в 1950-м, Дейтону в 1959-м'],
  ['Charlotte', 'first', 'Где раньше начали гоняться ночью, при прожекторах?', 'Шарлотт', ['Дейтона', 'Талладега'], '1992 год. В Дейтоне свет появился в 1998-м'],
  ['Kentucky', 'first', 'Какая из этих трасс последней попала в календарь Кубка NASCAR?', 'Кентукки', ['Канзас', 'Чикаго'], 'Первая гонка в 2011 году. Канзас и Чикаго дебютировали в 2001-м'],
  ['Watkins Glen', 'first', 'Где Формула-1 проводила Гран-при США 20 лет подряд?', 'Уоткинс Глен', ['Индианаполис', 'Дейтона'], 'С 1961 по 1980 год'],
  ['Martinsville', 'custom', 'Где победителю дарят напольные часы?', 'Мартинсвилль', ['Дарлингтон', 'Ричмонд'], 'Традиция с 1964 года, первые часы получил Фред Лоренцен'],
  ['New Hampshire', 'custom', 'Что вручают победителю гонки в Нью-Гэмпшире?', 'Живого лобстера', ['Бочонок кленового сиропа', 'Чучело лося'], 'Весит он около 9 кг'],
  ['Texas', 'custom', 'Из чего победитель палил в воздух в Техасе?', 'Из двух револьверов', ['Из пушки', 'Из охотничьего ружья'], 'Холостыми и в ковбойской шляпе'],
  ['Phoenix', 'custom', 'У какой трассы есть холм Гремучей Змеи?', 'Финикс', ['Лас Вегас', 'Техас'], 'С него смотрят гонку. Змей перед стартом правда убирали'],
  ['Kansas', 'custom', 'Что построили у второго поворота Канзаса с видом на трассу?', 'Казино', ['Аэропорт', 'Зоопарк'], 'Открылось в феврале 2012 года'],
];

// ---------- вопросы ----------
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const titleCase = s => s.toLowerCase().replace(/(^|[\s-])\S/g, m => m.toUpperCase());

// Все вопросы, на которые по данным чемпионата есть однозначный ответ:
// { id, kind, q — вопрос, right — ответ, wrong — неверные варианты (от похожих к далёким), fact — пояснение, pic, fixed — порядок вариантов }
function quizQuestions(D, c) {
  const out = [], conf = CHAMPS[c];
  const name = w => D.names[w] || w;
  const n = (k, ...forms) => `${k} ${plural(k, ...forms)}`;
  const races = D.all.counted, rows = races.flatMap(s => s.rows), st = D.all.standings.filter(d => d.starts);
  const of = w => rows.filter(r => r.who === w);
  const seasons = D.seasons.filter(s => !s.live && s.counted.length);
  const seasonName = s => `Сезон ${s.n} · ${dm(s.date)}`;
  // за вечер на одну трассу могут приехать дважды — тогда уточняем номер гонки
  const raceTitle = s => `${titleCase(trackName(s.track))}, ${dm(s.date)}${D.list.some(x => x !== s && x.date === s.date && x.place === s.place) ? `, гонка ${s.no}` : ''}`;
  // в книге трасса названа по-русски в «Этапах»; написания бывают разные, берём последнее
  const trackRu = place => titleCase(trackName(races.findLast(s => s.place === place).track));
  const add = (kind, key, q) => { const wrong = [...new Set(q.wrong)].filter(x => x !== q.right); if (wrong.length >= 2) out.push({ ...q, id: `${c}|${kind}|${key}`, kind, wrong }); };
  // Вопрос «кто больше всех»: list — [вариант, значение]; ничья на первом месте — вопроса нет
  const most = (kind, key, q, list, fact, { asc = false, min = asc ? -Infinity : 1 } = {}) => {
    list = list.filter(([, v]) => v != null).sort((a, b) => asc ? a[1] - b[1] : b[1] - a[1]);
    if (list.length < 3 || list[0][1] === list[1][1] || list[0][1] < min) return;
    add(kind, key, { q, right: list[0][0], wrong: list.slice(1).map(x => x[0]), fact: fact(list[0][1], list[0][0]) });
  };
  const pilots = f => st.map(d => [name(d.who), f(d)]);
  const streak = (w, ok) => of(w).reduce(([best, now], r) => { now = ok(r) ? now + 1 : 0; return [Math.max(best, now), now]; }, [0, 0])[0];
  const race = k => n(k, 'гонка', 'гонки', 'гонок');
  const times = k => n(k, 'раз', 'раза', 'раз');

  // рекорды
  most('clean', '', 'У кого самая длинная серия гонок без схода?', pilots(d => streak(d.who, r => !r.dnf)), v => `${race(v)} подряд`, { min: 3 });
  most('top3', '', 'У кого самая длинная серия финишей в тройке?', pilots(d => streak(d.who, r => r.pos <= 3)), v => `${race(v)} подряд`, { min: 2 });
  most('second', '', 'Кто чаще всех приезжал вторым?', pilots(d => d.places[2] || 0), times, { min: 2 });
  most('perfect', '', 'У кого больше всего идеальных гонок: и победа, и больше всех кругов в лидерах?', pilots(d => d.perfect), v => n(v, 'такая гонка', 'такие гонки', 'таких гонок'), { min: 2 });
  most('dnf', '', 'Кто чаще всех сходил с дистанции?', pilots(d => d.dnf), v => n(v, 'сход', 'схода', 'сходов'), { min: 2 });
  most('last', '', 'Кто чаще всех финишировал последним?', pilots(d => of(d.who).filter(r => r === r.race.rows.at(-1)).length), times, { min: 2 });
  most('cars', '', 'Кто сменил больше всего машин?', pilots(d => new Set(of(d.who).filter(r => r.ch).map(r => r.ch.num)).size), v => n(v, 'разный номер', 'разных номера', 'разных номеров'), { min: 2 });
  most('titles', '', 'У кого больше всего титулов?', pilots(d => D.titles[d.who] || 0), v => n(v, 'титул', 'титула', 'титулов'), { min: 2 });
  const minStarts = Math.max(3, Math.ceil(races.length / 4));
  most('avg', '', `У кого лучшее среднее место, если стартов не меньше ${minStarts}?`, pilots(d => d.starts >= minStarts ? +d.avg.toFixed(1) : null), v => `В среднем ${v.toFixed(1)}`, { asc: true });
  most('firstwin', '', 'Кто дольше всех ждал первой победы?', pilots(d => of(d.who).findIndex(r => r.pos === 1) + 1 || null), v => `Победа пришла в ${v}-й гонке`, { min: 3 });

  // парадоксы
  const winless = st.filter(d => !d.wins);
  if (winless.length) {
    const [a, b] = winless; // st уже по убыванию очков
    if (a.pts > (b?.pts ?? 0)) add('winless', '', { q: 'Кто набрал больше всех очков, ни разу не выиграв?', right: name(a.who), wrong: [...winless.slice(1), ...st.filter(d => d.wins).reverse()].map(d => name(d.who)), fact: `${n(a.pts, 'очко', 'очка', 'очков')} за ${n(a.starts, 'гонку', 'гонки', 'гонок')}` });
  }
  most('robbed', '', 'Кто чаще всех упускал победу, пролидировав больше всех кругов?', pilots(d => of(d.who).filter(r => r.most && r.pos > 1).length), times, { min: 2 });
  for (const s of races) {
    const lost = s.rows.filter(r => r.most), win = s.rows.find(r => r.pos === 1);
    // победитель среди вариантов обязателен: на нём и ловим
    if (lost.length === 1 && win && lost[0] !== win) add('lostrace', s.id, { q: `Гонка «${raceTitle(s)}»: кто лидировал дольше всех, но не победил?`, right: name(lost[0].who), wrong: [win, ...s.rows.filter(r => r !== win)].map(r => name(r.who)), must: 1, fact: `Финишировал ${lost[0].pos}-м, победа у ${name(win.who)}` });
  }
  for (const s of seasons) {
    if (s.champs.length !== 1) continue;
    const champion = s.champs[0], others = s.standings.filter(d => d.who !== champion);
    // лидер перед последней гонкой упустил титул
    const last = s.counted.at(-1), before = s.standings.map(d => ({ who: d.who, ...statsOf(s.counted.slice(0, -1).flatMap(x => x.rows).filter(r => r.who === d.who)) })).sort(byStandings);
    if (s.counted.length > 2 && before.length > 1 && byStandings(before[0], before[1]) && before[0].who !== champion)
      add('choke', s.key, { q: `Кто лидировал в сезоне ${s.n} перед последней гонкой, но упустил титул?`, right: name(before[0].who), wrong: [champion, ...others.map(d => d.who)].map(name), must: 1, fact: `Всё решила «${raceTitle(last)}», чемпион ${name(champion)}` });
    // больше всех побед — не у чемпиона
    const byWins = [...s.standings].sort((a, b) => b.wins - a.wins);
    if (byWins[0].who !== champion && byWins[0].wins > (byWins[1]?.wins ?? 0))
      add('morewins', s.key, { q: `Кто выиграл больше всех гонок в сезоне ${s.n}, но чемпионом не стал?`, right: name(byWins[0].who), wrong: [champion, ...others.map(d => d.who)].map(name), must: 1, fact: `${n(byWins[0].wins, 'победа', 'победы', 'побед')}, а титул у ${name(champion)}` });
  }
  most('closest', '', 'В каком сезоне титул решился с самым маленьким отрывом?', seasons.filter(s => s.standings.length > 1).map(s => [seasonName(s), round(s.standings[0].pts - s.standings[1].pts)]), v => v ? `Разница всего ${n(v, 'очко', 'очка', 'очков')}` : 'Очков поровну', { asc: true });

  // дуэли: от восьми общих гонок, в коротком чемпионате — от пяти
  const shared = Math.min(8, Math.max(5, Math.floor(races.length / 4)));
  st.slice(0, 8).forEach((a, i, top) => top.slice(i + 1).forEach(b => {
    const both = races.map(s => [a, b].map(d => s.rows.find(r => r.who === d.who)?.pos)).filter(p => p[0] && p[1]);
    if (both.length < shared) return;
    const A = both.filter(p => p[0] < p[1]).length, B = both.length - A, v = [name(a.who), 'Поровну', name(b.who)];
    const right = A > B ? v[0] : A < B ? v[2] : v[1];
    add('duel', `${a.who}|${b.who}`, { q: `${v[0]} против ${v[2]}: кто чаще финишировал выше в общих гонках?`, right, wrong: v.filter(x => x !== right), fixed: v, fact: `${Math.max(A, B)}:${Math.min(A, B)} за ${n(both.length, 'гонку', 'гонки', 'гонок')}` });
  }));

  // трассы
  const places = [...new Set(races.map(s => s.place))].filter(Boolean);
  const at = p => races.filter(s => s.place === p);
  most('trackdnf', '', 'На какой трассе больше всего сходов?', places.map(p => [trackRu(p), at(p).flatMap(s => s.rows).filter(r => r.dnf).length]), (v, t) => `${t}: ${n(v, 'сход', 'схода', 'сходов')}`, { min: 2 });
  most('tracktop', '', 'На какой трассе гонялись чаще всего?', places.map(p => [trackRu(p), at(p).length]), race, { min: 2 });
  for (const p of places) most('trackwins', p, `Кто чаще всех побеждал на трассе ${trackRu(p)}?`, pilots(d => at(p).filter(s => s.rows.some(r => r.who === d.who && r.pos === 1)).length), v => `${n(v, 'победа', 'победы', 'побед')} в ${n(at(p).length, 'гонке', 'гонках', 'гонках')}`, { min: 2 });
  for (const p of places) {
    const here = w => at(p).flatMap(s => s.rows).filter(r => r.who === w);
    // среднее место: ездили туда хотя бы дважды, и пилот пропустил не больше половины гонок
    const total = at(p).length, need = Math.max(2, Math.ceil(total / 2));
    if (total > 1) most('trackavg', p, `У кого лучшее среднее место на трассе ${trackRu(p)}, если стартов там не меньше ${need}?`, pilots(d => { const r = here(d.who); return r.length >= need ? +(r.reduce((a, x) => a + x.pos, 0) / r.length).toFixed(1) : null; }), v => `В среднем ${v.toFixed(1)}, гонок там было ${total}`, { asc: true });
    // рекорд круга — как в разделе «Трассы»: по всем гонкам, вместе с внезачётными
    const laps = D.list.filter(s => s.place === p).flatMap(s => s.rows).filter(r => r.lap != null);
    most('tracklap', p, `Кто показал лучший круг на трассе ${trackRu(p)}?`, pilots(d => { const l = laps.filter(r => r.who === d.who).map(r => r.lap); return l.length ? Math.min(...l) : null; }), v => `Круг за ${fmtTime(v)}`, { asc: true });
  }
  for (const d of st) {
    const first = of(d.who).find(r => r.pos === 1)?.race;
    if (!first?.place) continue;
    // неверные: сначала трассы, где пилот побеждал позже, потом остальные, где ездил
    const won = shuffle(of(d.who).filter(r => r.pos === 1).map(r => r.race.place)), rode = shuffle(of(d.who).map(r => r.race.place));
    add('firsttrack', d.who, { q: `На какой трассе ${name(d.who)} выиграл первую гонку?`, right: trackRu(first.place), wrong: [...won, ...rode].filter(Boolean).map(trackRu), fact: d.wins > 1 ? `Это было ${dm(first.date)}, всего ${n(d.wins, 'победа', 'победы', 'побед')}` : `Это было ${dm(first.date)}, пока победа единственная` });
  }
  // самый плотный финиш: по времени первых двух; гонки со штрафами порядок меняют — их не берём
  const finishes = races.filter(s => !s.penalties.length).map(s => {
    const [a, b] = s.rows, gap = a && b && !a.dnf && !b.dnf ? b.gap ?? (a.time != null && b.time != null ? b.time - a.time : null) : null;
    return [raceTitle(s), gap > 0 ? round(gap) : null];
  });
  const timed = finishes.filter(f => f[1] != null).length;
  most('photo', '', 'В какой гонке победитель оторвался меньше всего?', finishes, v => `Разница ${v.toFixed(2)} с${timed < races.length ? ` (время записано в ${n(timed, 'гонке', 'гонках', 'гонках')})` : ''}`, { asc: true });

  // команды и марки
  const wins = list => list.map(t => [t.name, t.stats.wins]);
  most('teamwins', '', 'Какая команда выиграла больше всего гонок?', wins([...D.teams.values()].filter(t => t.stats.starts)), v => n(v, 'победа', 'победы', 'побед'));
  most('makerwins', '', 'Машины какой марки побеждали чаще?', wins([...D.makers.values()]), v => n(v, 'победа', 'победы', 'побед'));

  // машина на снимке и спонсоры настоящих машин
  const drove = D.entries.filter(e => e.driver && Object.values(e.on).some(Boolean));
  if (conf.carPics) for (const num of new Set(drove.map(e => e.num))) {
    const who = [...new Set(drove.filter(e => e.num === num).map(e => e.driver))];
    if (who.length === 1) add('pic', num, { q: 'Кто выступал на этой машине?', right: name(who[0]), wrong: shuffle(drove.map(e => name(e.driver))), pic: `cars/${c}/${encodeURIComponent(num)}.webp`, fact: `№${num}, ${drove.find(e => e.num === num).team}` });
  }
  const sponsors = Object.entries(conf.cars || {}).filter(([num]) => D.entries.some(e => e.num === num));
  for (const [num, sponsor] of sponsors) if (sponsors.filter(x => x[1] === sponsor).length === 1)
    add('sponsor', num, { q: `Какой спонсор на машине №${num} в ${conf.title}?`, right: sponsor, wrong: shuffle(sponsors.map(x => x[1])), fact: `Команда ${D.entries.find(e => e.num === num).team}` });
  // настоящие трассы: id без чемпионата, чтобы вопрос не повторился во втором
  for (const [track, kind, q, right, wrong, fact, fixed] of TRACK_FACTS) if (D.tracks.has(track)) out.push({ id: `real|${kind}|${track}`, kind: `real-${kind}`, q, right, wrong, fact, fixed });
  return out;
}

// Сначала тема, потом вопрос: иначе однотипные (спонсоры, дуэли) вытеснят остальные. Уже заданные не повторяются, пока есть новые
function pickQuestion(list, seen = []) {
  const fresh = list.filter(q => !seen.includes(q.id)), pool = fresh.length ? fresh : list;
  if (!pool.length) return null;
  const [kind] = shuffle([...new Set(pool.map(q => q.kind))]), [q] = shuffle(pool.filter(x => x.kind === kind));
  const must = q.wrong.slice(0, q.must || 0); // остальные неверные — из ближайших к ответу, чтобы не угадывалось сразу
  const wrong = [...must, ...shuffle(q.wrong.slice(must.length, must.length + 4))].slice(0, 2);
  return { ...q, options: q.fixed || shuffle([q.right, ...wrong]), repeat: !fresh.length };
}

// ---------- заставка ----------
(function quiz() {
  const forced = new URLSearchParams(location.search).has('quiz');
  const KEY = 'quiz', today = new Date().toLocaleDateString('sv'); // ГГГГ-ММ-ДД по часам посетителя
  let store, state;
  try { store = forced ? sessionStorage : localStorage; state = JSON.parse(store.getItem(KEY)); } catch { if (!store) return; } // хранилище закрыто — без вопроса, иначе он выходил бы при каждом входе
  state = { day: '', right: 0, seen: [], ...state };
  const save = () => { try { store.setItem(KEY, JSON.stringify(state)); } catch { } };
  const h = readHash();
  if (!forced && (state.day === today || MODAL_KEYS.some(k => h[k]))) return; // уже был сегодня или открыли ссылку на пилота, гонку и т. п.

  const el = document.getElementById('quiz'), $ = s => el.querySelector(s);
  if (!el?.showModal) return;
  const ids = Object.keys(CHAMPS), c = ids[Math.floor(Math.random() * ids.length)];
  const ring = $('.q-ring'), KEYS = { ArrowLeft: 0, ArrowUp: 1, ArrowRight: 2 };
  let q = null, phase = 'load', raf = 0;

  // Отсчёт идёт по кадрам: в фоновой вкладке он стоит
  function countdown(sec, done, digits) {
    cancelAnimationFrame(raf);
    let left = sec, prev = null;
    const step = t => {
      if (prev != null) left -= Math.min(.1, (t - prev) / 1000);
      prev = t;
      ring.style.setProperty('--left', Math.max(0, left / sec));
      $('.q-sec').textContent = digits ? Math.max(0, Math.ceil(left)) : '';
      ring.classList.toggle('hurry', digits && left <= 3);
      if (left <= 0) done(); else raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  function close() {
    if (phase === 'done') return;
    phase = 'done';
    cancelAnimationFrame(raf);
    el.classList.add('bye');
    setTimeout(() => el.close(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250);
  }
  const spent = () => { state.day = today; save(); };

  function ask(list) {
    if (phase !== 'load') return;
    q = pickQuestion(list, state.seen);
    if (!q) return close();
    phase = 'ask';
    state.seen = q.repeat ? [...state.seen.filter(id => !list.some(x => x.id === id)), q.id] : [...state.seen, q.id];
    spent();
    $('.q-text').textContent = q.q;
    if (q.pic) { const i = $('.q-pic'); i.onerror = () => i.hidden = true; i.src = q.pic; i.hidden = false; }
    el.querySelectorAll('.q-opt').forEach((b, i) => b.querySelector('b').textContent = q.options[i]);
    el.dataset.phase = 'ask';
    countdown(QUIZ.answer, () => answer(-1), true);
  }
  function answer(i) {
    if (phase !== 'ask') return;
    phase = 'result';
    const ok = q.options[i] === q.right;
    if (ok) { state.right++; save(); }
    el.querySelectorAll('.q-opt').forEach((b, k) => { b.disabled = true; b.classList.add(q.options[k] === q.right ? 'right' : k === i ? 'miss' : 'dim'); });
    $('.q-word').textContent = ok ? 'Верно' : i < 0 ? 'Время вышло' : 'Неверно';
    $('.q-word').classList.toggle('ok', ok);
    $('.q-fact').textContent = q.fact;
    $('.q-score').textContent = `${state.right} ${plural(state.right, 'верный ответ', 'верных ответа', 'верных ответов')}`;
    $('.q-skip span').textContent = 'На сайт';
    el.dataset.phase = 'result';
    el.focus();
    countdown(QUIZ.result, close, false);
  }

  el.addEventListener('cancel', e => { e.preventDefault(); if (phase === 'load') spent(); close(); });
  // пока идёт вопрос, клавиши сайта (поиск и прочее) не работают
  el.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key in KEYS) { e.preventDefault(); if (!e.repeat) answer(KEYS[e.key]); }
    else if (phase === 'result' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); close(); }
  });
  el.addEventListener('click', e => {
    const b = e.target.closest('.q-opt');
    if (b && phase === 'ask') return answer([...el.querySelectorAll('.q-opt')].indexOf(b));
    if (e.target.closest('.q-skip')) { if (phase === 'load') spent(); close(); }
    else if (phase === 'result') close();
  });

  el.dataset.champ = c;
  el.dataset.phase = 'load';
  $('.q-logo').src = `champs/${c}.webp`;
  $('.q-logo').alt = CHAMPS[c].title;
  el.showModal();
  el.focus();
  setTimeout(() => { if (phase === 'load') close(); }, QUIZ.wait * 1000);
  (cache[c] ? Promise.resolve(cache[c]) : loadBook(c)).then(D => ask(quizQuestions(D, c))).catch(e => { console.error(e); if (phase === 'load') close(); });
})();
