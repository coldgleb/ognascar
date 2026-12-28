// Вопрос при входе: правильный ответ должен следовать из таблиц и быть единственным.
const test = require('node:test'), assert = require('node:assert/strict');
const { quizQuestions, pickQuestion } = require('./load-app');
const { BOOK, season } = require('./fixtures');

const find = (data, kind) => quizQuestions(data, '13').filter(q => q.kind === kind);

test('у каждого вопроса не меньше двух неверных вариантов, и верного среди них нет', () => {
  const list = quizQuestions(season(), '13');
  assert.ok(list.length > 3);
  for (const q of list) {
    assert.ok(q.wrong.length >= 2, q.id);
    assert.ok(!q.wrong.includes(q.right), q.id);
    assert.ok(q.fact && !/undefined|NaN/.test(q.q + q.fact), q.id);
  }
  assert.equal(new Set(list.map(q => q.id)).size, list.length, 'id не повторяются');
});

test('«лидировал, но не победил»: победитель гонки всегда среди вариантов', () => {
  const q = find(season(), 'lostrace').find(x => x.id.endsWith('|2'));
  assert.equal(q.right, 'Иван (Ваня)');
  for (let i = 0; i < 20; i++) assert.ok(pickQuestion([q]).options.includes('Пётр'));
});

test('набрал больше всех очков без побед', () => {
  assert.equal(find(season(), 'winless')[0].right, 'Олег');
});

test('при ничьей на первом месте вопроса нет', () => {
  // Иван выиграл гонки 1 и 3, Пётр — 2; у обоих вторых мест: Пётр 1, Иван 1, Олег 1
  assert.deepEqual(find(season(), 'second'), []);
  const results = BOOK.results.replace('3,2,FALSE,oleg', '3,2,FALSE,petr').replace('3,3,FALSE,petr', '3,3,FALSE,oleg');
  assert.equal(find(season({ results }), 'second')[0].right, 'Пётр');
});

test('внезачётная гонка в вопросы не попадает', () => {
  assert.ok(!quizQuestions(season(), '13').some(q => q.id === '13|lostrace|4'));
});

test('без гонок остаются только вопросы, которым результаты не нужны', () => {
  const list = quizQuestions(season({ results: BOOK.results.split('\n')[0] }), '13');
  assert.ok(list.every(q => ['pic', 'sponsor'].includes(q.kind)));
});

test('трассы: лучший круг, среднее место и первая победа', () => {
  // Дейтона: гонки 1 и 3; лучший круг в гонке 1 у Петра (29.50), круг Олега не записан
  const results = BOOK.results.replace('1,3,TRUE,oleg,0,Авария,', '1,3,FALSE,oleg,0,100200,3100');
  const data = season({ results });
  const lap = find(data, 'tracklap');
  assert.deepEqual(lap.map(q => [q.id, q.right]), [['13|tracklap|Daytona', 'Пётр']]);
  assert.match(lap[0].fact, /29\.50/);
  // Дейтона: Иван 1 и 1, Пётр 2 и 3, Олег 3 и 2
  assert.equal(find(data, 'trackavg').find(q => q.id.endsWith('Daytona')).right, 'Иван (Ваня)');
  // трасс всего две, на три варианта их не хватает
  assert.deepEqual(find(data, 'firsttrack'), []);
  const tracks = BOOK.tracks + '\n3,Texas,,', stages = BOOK.stages.replace('10/09/2026,1,Daytona,TRUE,,Daytona', '10/09/2026,1,Texas,TRUE,,Texas').replace('2,Bristol,FALSE', '2,Bristol,TRUE');
  const first = find(season({ tracks, stages }), 'firsttrack');
  assert.equal(first.find(q => q.id.endsWith('ivan')).right, 'Daytona');
  assert.equal(first.find(q => q.id.endsWith('petr')).right, 'Bristol');
});

test('заданные вопросы не повторяются, пока есть новые; вариантов ровно три', () => {
  const list = quizQuestions(season(), '13'), seen = [];
  for (const _ of list) {
    const q = pickQuestion(list, seen);
    assert.ok(!q.repeat && !seen.includes(q.id));
    assert.equal(new Set(q.options).size, 3);
    assert.ok(q.options.includes(q.right));
    seen.push(q.id);
  }
  assert.equal(pickQuestion(list, seen).repeat, true);
  assert.equal(pickQuestion([]), null);
});
