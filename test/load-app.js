// Загружает app.js в Node как есть, без сборки и экспорта из него.
// app.js — обычный скрипт страницы: при запуске он обращается к DOM и начинает грузить таблицы.
// Поэтому DOM заменён заглушкой, которая молча принимает любые обращения, а fetch никогда не отвечает (сети в тестах нет).
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');

const stub = new Proxy(function () { }, {
  get: (_, key) => key === Symbol.toPrimitive ? () => '' : key === Symbol.iterator ? () => [][Symbol.iterator]() : stub,
  set: () => true,
  apply: () => stub,
});

Object.assign(globalThis, {
  window: stub, document: stub, matchMedia: () => stub, addEventListener: () => { },
  // адрес — ссылка на окно пилота: с ней вопрос при входе (quiz.js) не показывается
  location: { hash: '#pilot=-', href: '', search: '' }, history: stub, localStorage: stub,
  fetch: () => new Promise(() => { }),
});

// quiz.js на странице подключён сразу после app.js
for (const name of ['app.js', 'quiz.js']) {
  const file = path.join(__dirname, '..', name);
  vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
}

// const и function верхнего уровня app.js видны следующим скриптам того же контекста
module.exports = vm.runInThisContext(`({
  CHAMPS, parseCSV, sheetRows, parseTime, parse, build, statsOf, rankAll, quizQuestions, pickQuestion, TRACK_FACTS, TRACK_INFO,
  // разметка раздела для данных data и сезона key ('all' — все сезоны)
  show: (view, data, key) => { DATA = data; cur = key; V = seasonOf() || DATA.all; return { viewRecords, viewSeasons, pilotsTable }[view](); },
})`);
