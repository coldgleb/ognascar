// Чтение таблиц: CSV, поиск колонок, даты, привязка результатов к машинам
const { test, describe, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { parseCSV, sheetRows, parseTime } = require('./load-app');
const { BOOK, yearless, season, race, row } = require('./fixtures');

// Предупреждения о неполных данных здесь ожидаемы
const warn = console.warn;
before(() => { console.warn = () => { }; });
after(() => { console.warn = warn; });

// Переставляет колонки листа в обратном порядке
const reversed = csv => csv.split('\n').map(l => l.split(',').reverse().join(',')).join('\n');
const renamed = (csv, from, to) => { assert.ok(csv.includes(from)); return csv.replace(from, to); };

describe('разбор CSV', () => {
  test('строки и пустые ячейки', () => {
    assert.deepEqual(parseCSV('a,b,c\n1,,3\n'), [['a', 'b', 'c'], ['1', '', '3']]);
  });
  test('последняя строка без перевода строки не теряется', () => {
    assert.deepEqual(parseCSV('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
  });
  test('запятые, кавычки и переносы строк внутри кавычек', () => {
    assert.deepEqual(parseCSV('"Иванов, Иван","он же ""Ваня""","две\nстроки"'), [['Иванов, Иван', 'он же "Ваня"', 'две\nстроки']]);
  });
  test('переводы строк Windows', () => {
    assert.deepEqual(parseCSV('a,b\r\n1,2\r\n'), [['a', 'b'], ['1', '2']]);
  });
  test('пустой лист', () => assert.deepEqual(parseCSV(''), []));
});

describe('поиск колонок', () => {
  const spec = { place: /^место/, pts: /^очки/, 'note?': /^примеч/ };
  const values = csv => sheetRows(parseCSV(csv), spec, 'Лист').map(({ place, pts, note }) => ({ place, pts, note }));

  test('порядок колонок и лишние колонки не важны', () => {
    const expected = [{ place: '1', pts: '10', note: 'ок' }];
    assert.deepEqual(values('Место,Очки,Примечание\n1,10,ок'), expected);
    assert.deepEqual(values('Примечание,Новая,Очки,Место\nок,x,10,1'), expected);
  });
  test('регистр и пробелы в заголовках и ячейках не важны', () => {
    assert.deepEqual(values(' МЕСТО ,очки\n 1 , 10 '), [{ place: '1', pts: '10', note: '' }]);
  });
  test('без необязательной колонки поле пустое', () => {
    assert.equal(values('Место,Очки\n1,10')[0].note, '');
  });
  test('перестановка колонок в листах не меняет расчёт', () => {
    const summary = d => d.list.map(r => [r.id, r.date, r.rows.map(x => [x.who, x.pos, x.pts, x.ch?.num])]);
    const changes = Object.fromEntries(['drivers', 'points', 'teams', 'tracks', 'stages', 'results', 'penalties'].map(k => [k, reversed(BOOK[k])]));
    // в «Чартерах» сезоны стоят после служебных колонок, поэтому местами меняются только служебные
    changes.charters = BOOK.charters.split('\n').map(l => { const c = l.split(','); return [...c.slice(0, 5).reverse(), ...c.slice(5)].join(','); }).join('\n');
    assert.deepEqual(summary(season(changes)), summary(season()));
  });
});

describe('нет обязательной колонки', () => {
  // лист, заголовок в тестовой книге, что должно быть в сообщении
  for (const [key, header, sheet, column] of [
    ['drivers', 'Отображаемое имя', 'Гонщики', 'Отображ'],
    ['points', 'Очки', 'Очковая система', 'Очки'],
    ['stages', 'Дата', 'Этапы', 'Дата'],
    ['results', 'Гонщик', 'Результаты', 'Гонщ'],
    ['penalties', 'Виновник', 'Штрафы', 'Винов'],
    ['tracks', 'Название трассы', 'Трассы', 'Название'],
    ['teams', 'Производитель', 'Команды', 'Производ'],
    ['charters', 'Гонщик', 'Чартеры', 'Гонщ'],
    ['charters', '№', 'Чартеры', '№'],
  ]) test(`«${sheet}» без «${header}»: ошибка называет лист и колонку`, () => {
    assert.throws(() => season({ [key]: renamed(BOOK[key], header, 'Другое') }), e => {
      assert.ok(e.message.includes(`в листе «${sheet}» нет колонки «${column}`), e.message);
      assert.doesNotMatch(e.message, /[\^$|]/); // без знаков регулярного выражения
      return true;
    });
  });
  test('«Чартеры» работают без «Поставщика»: марка берётся из «Команд»', () => {
    assert.ok(!BOOK.charters.includes('Поставщик'));
    assert.equal(row(season(), 1, 'ivan').ch.maker, 'Ford');
  });
  test('в «Командах» колонка марки может называться «Поставщик»', () => {
    const d = season({ teams: renamed(BOOK.teams, 'Производитель', 'Поставщик') });
    assert.deepEqual([...d.makers.keys()], ['Ford', 'Toyota']);
  });
  test('необязательные колонки можно удалить', () => {
    const d = season({ teams: 'Производитель,Команда\nFord,Альфа\nToyota,Бета' });
    assert.equal(d.pilots.get('ivan').pts, season().pilots.get('ivan').pts);
  });
});

// Смешение дат с годом и без года в одной книге здесь намеренно не проверяется
describe('даты', () => {
  test('с годом: разная запись одной даты — один сезон', () => {
    const d = season({
      stages: renamed(renamed(BOOK.stages, '1,05/03/2026', '1,5.3.26'), '2,05/03/2026', '2,5/3/2026'),
      charters: renamed(BOOK.charters, '05/03/2026', '05.03.2026'),
    });
    assert.equal(d.seasons.length, 2);
    assert.deepEqual(d.seasons[0].list.map(r => r.id), ['1', '2']);
    assert.equal(row(d, 1, 'ivan').ch.num, '1');
  });
  test('с годом: сезоны идут по порядку лет, а не дней', () => {
    const later = s => s.replaceAll('05/03/2026', '05/03/2027');
    const d = season({ stages: later(BOOK.stages), charters: later(BOOK.charters) });
    assert.deepEqual(d.seasons.map(s => s.list.map(r => r.id)), [['3', '4'], ['1', '2']]);
  });
  test('без года: сезоны идут по месяцам, машины находятся', () => {
    const d = season(yearless(BOOK), 15);
    assert.deepEqual(d.seasons.map(s => s.list.map(r => r.id)), [['1', '2'], ['3', '4']]);
    assert.equal(row(d, 1, 'ivan').ch.num, '1');
    assert.equal(row(d, 3, 'ivan').ch.num, '4');
  });
  test('без года расчёт тот же, что с годом', () => {
    const points = d => d.seasons.map(s => s.standings.map(x => [x.who, x.pts, x.rank]));
    assert.deepEqual(points(season(yearless(BOOK), 15)), points(season()));
  });
  test('NASCAR 13: колонка чартеров без года — не сезон', () => {
    const d = season({ charters: BOOK.charters.split('\n').map((l, i) => l + (i ? ',TRUE' : ',01/02')).join('\n') });
    assert.deepEqual(d.charterDates, ['05/03/2026', '10/09/2026']);
  });
});

describe('время', () => {
  test('цифры — это минуты, секунды и сотые', () => {
    assert.equal(parseTime('123456'), 12 * 60 + 34.56);
    assert.equal(parseTime('2950'), 29.5);
    assert.equal(parseTime('12:34.56'), 12 * 60 + 34.56);
  });
  test('пусто и ноль — времени нет', () => {
    assert.equal(parseTime(''), null);
    assert.equal(parseTime('0'), null);
  });
});

describe('привязка результатов', () => {
  const data = season();
  test('машина, команда и марка — из чартеров того же сезона', () => {
    const car = r => [r.ch.num, r.ch.team, r.ch.maker];
    assert.deepEqual(car(row(data, 1, 'ivan')), ['1', 'Альфа', 'Ford']);
    assert.deepEqual(car(row(data, 3, 'ivan')), ['4', 'Бета', 'Toyota']);
  });
  test('пилота можно записать любым из его имён', () => {
    for (const name of ['ivan', 'IVAN', 'Иван (Ваня)', 'иван ваня']) {
      const d = season({ results: BOOK.results.replace('1,1,FALSE,ivan', `1,1,FALSE,${name}`) });
      assert.equal(row(d, 1, 'ivan')?.ch.num, '1', name);
    }
  });
  test('пилот без чартера остаётся в результатах, но не даёт очков команде', () => {
    const d = season({ charters: renamed(BOOK.charters, '1,ivan,TRUE', '1,ivan,FALSE') });
    assert.equal(row(d, 1, 'ivan').ch, null);
    assert.equal(row(d, 1, 'ivan').pts, row(data, 1, 'ivan').pts);
    assert.equal(d.teamRank['05/03/2026']['Альфа'].pts, data.teamRank['05/03/2026']['Альфа'].pts - 25);
  });
  test('результат гонки, которой нет в «Этапах», пропускается', () => {
    const d = season({ results: BOOK.results + '\n99,1,FALSE,ivan,0,,' });
    assert.equal(race(d, 99), undefined);
    assert.equal(d.pilots.get('ivan').pts, data.pilots.get('ivan').pts);
  });
  test('колонка чартеров без даты, но с отметками — следующий сезон', () => {
    const d = season({ charters: BOOK.charters.split('\n').map((l, i) => l + (i === 1 ? ',TRUE' : ',')).join('\n') });
    assert.equal(d.hasNext, true);
    assert.equal(d.seasons.length, 2);
  });
});
