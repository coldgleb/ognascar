// Очки пилотов, команд и производителей. Ожидаемые числа посчитаны вручную по тестовой книге:
// места 10/8/6/5, победа +3, лидировал хотя бы круг +1, больше всех кругов +2 (вместо +1).
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { statsOf } = require('./load-app');
const { BOOK, season, race, row } = require('./fixtures');

const data = season();
const pts = (d, id) => Object.fromEntries(race(d, id).rows.map(r => [r.who, r.pts]));
const table = s => s.standings.map(x => [x.rank, x.who, x.pts]);
const penalty = (...rows) => ({ penalties: [BOOK.penalties, ...rows].join('\n') });
const withLaps = (...laps) => { // лидирование трёх пилотов первой гонки
  const lines = BOOK.results.split('\n');
  laps.forEach((n, i) => { const c = lines[i + 1].split(','); c[4] = n; lines[i + 1] = c.join(','); });
  return { results: lines.join('\n') };
};

describe('очки за гонку', () => {
  test('место, победа и лидирование', () => {
    assert.deepEqual(pts(data, 1), { ivan: 10 + 3 + 2, petr: 8 + 1, oleg: 6 });
    assert.deepEqual(pts(data, 2), { petr: 10 + 3 + 1, ivan: 8 + 2, oleg: 6 });
  });
  test('гонка вне зачёта очков не даёт', () => {
    assert.deepEqual(pts(data, 4), { oleg: 0, ivan: 0, petr: 0 });
  });
  test('за место, которого нет в очковой системе, — 0', () => {
    const d = season({ results: BOOK.results.replace('1,3,TRUE,oleg', '1,40,TRUE,oleg') });
    assert.equal(row(d, 1, 'oleg').pts, 0);
  });
  test('больше всех кругов у двоих — бонус обоим', () => {
    const d = season(withLaps('5', '5', '2'));
    assert.deepEqual(race(d, 1).rows.map(r => r.bonus), [2, 2, 1]);
  });
  test('все лидировавшие прошли поровну — «больше всех» нет ни у кого', () => {
    const d = season(withLaps('5', '5', '0'));
    assert.deepEqual(race(d, 1).rows.map(r => r.bonus), [1, 1, 0]);
  });
  test('идеальная гонка — победа и наибольшее лидирование', () => {
    assert.equal(row(data, 1, 'ivan').perfect, true);
    assert.equal(row(data, 2, 'petr').perfect, false);
  });
});

describe('дробные очки', () => {
  test('через запятую и через точку', () => {
    for (const v of ['"8,5"', '8.5']) assert.equal(row(season({ points: BOOK.points.replace('2,8', `2,${v}`) }), 1, 'petr').pts, 8.5 + 1);
  });
  test('сумма без хвостов округления', () => {
    const d = season({ points: 'Место,Очки\n1,"0,1"\n2,"0,2"', results: 'Сквозной номер,Место,DNF,Гонщик,Лидирование\n1,1,,ivan,\n2,2,,ivan,' });
    assert.equal(d.pilots.get('ivan').pts, 0.3);
  });
});

describe('штрафы', () => {
  test('пилот сдвигается вниз, очки пересчитываются', () => {
    const d = season(penalty('1,ivan,petr,1,толкнул'));
    assert.deepEqual(race(d, 1).rows.map(r => [r.pos, r.who, r.pts]), [[1, 'petr', 14], [2, 'ivan', 10], [3, 'oleg', 6]]);
    assert.equal(row(d, 1, 'ivan').origPos, 1);
  });
  test('ниже последнего места не опускает', () => {
    const d = season(penalty('1,ivan,,10,'));
    assert.deepEqual(race(d, 1).rows.map(r => r.who), ['petr', 'oleg', 'ivan']);
  });
});

describe('штраф при пропусках в протоколе', () => {
  // записаны только места 1, 3 и 4 из большего протокола
  const gaps = BOOK.results.replace('1,2,FALSE,petr', '1,3,FALSE,petr').replace('1,3,TRUE,oleg', '1,4,TRUE,oleg');
  const places = (...rows) => race(season({ results: gaps, ...penalty(...rows) }), 1).rows.map(r => [r.pos, r.who, r.pts]);
  test('места остальных не меняются, лишних очков нет', () => {
    assert.deepEqual(places('1,ivan,,1,'), [[2, 'ivan', 8 + 2], [3, 'petr', 6 + 1], [4, 'oleg', 5]]);
  });
  test('поднимаются только те, кого штраф пропустил вперёд', () => {
    assert.deepEqual(places('1,petr,,1,'), [[1, 'ivan', 15], [3, 'oleg', 6], [4, 'petr', 5 + 1]]);
    assert.deepEqual(places('1,ivan,,10,'), [[2, 'petr', 8 + 1], [3, 'oleg', 6], [4, 'ivan', 5 + 2]]);
  });
  test('два штрафа в одной гонке применяются по очереди', () => {
    // ivan 1 → 3, petr 3 → 2; затем petr 2 → 3, ivan 3 → 2
    assert.deepEqual(places('1,ivan,,2,', '1,petr,,1,'), [[2, 'ivan', 8 + 2], [3, 'petr', 6 + 1], [4, 'oleg', 5]]);
  });
});

describe('зачёт пилотов', () => {
  test('по сезонам', () => {
    assert.deepEqual(table(data.seasons[0]), [[1, 'ivan', 25], [2, 'petr', 23], [3, 'oleg', 12]]);
    assert.deepEqual(table(data.seasons[1]), [[1, 'ivan', 15], [2, 'oleg', 8], [3, 'petr', 6]]);
  });
  test('за всё время', () => {
    assert.deepEqual(table(data.all), [[1, 'ivan', 40], [2, 'petr', 29], [3, 'oleg', 20]]);
    assert.deepEqual(data.titles, { ivan: 2 });
  });
  test('старты, победы, подиумы, сходы — без внезачётных гонок', () => {
    const { starts, wins, podiums, dnf, avg } = data.pilots.get('oleg');
    assert.deepEqual({ starts, wins, podiums, dnf, avg }, { starts: 3, wins: 0, podiums: 3, dnf: 1, avg: 8 / 3 });
  });
  test('при равных очках выше тот, у кого больше побед', () => {
    const d = season({
      points: 'Место,Очки\n1,10\n2,8\n3,6',
      // petr: 10 + 6 = 16, ivan: 8 + 8 = 16
      results: 'Сквозной номер,Место,DNF,Гонщик,Лидирование\n1,1,,petr,\n1,2,,ivan,\n2,2,,ivan,\n2,3,,petr,',
    });
    assert.deepEqual(table(d.seasons[0]), [[1, 'petr', 16], [2, 'ivan', 16]]);
  });
  test('при полном равенстве место общее, следующее пропускается', () => {
    const d = season({
      points: 'Место,Очки\n1,10\n2,8\n3,6',
      results: 'Сквозной номер,Место,DNF,Гонщик,Лидирование\n1,1,,petr,\n1,2,,ivan,\n1,3,,oleg,\n2,1,,ivan,\n2,2,,petr,\n2,3,,oleg,',
    });
    assert.deepEqual(table(d.seasons[0]), [[1, 'ivan', 18], [1, 'petr', 18], [3, 'oleg', 12]]);
    assert.deepEqual(d.seasons[0].champs, ['ivan', 'petr']);
  });
});

describe('чемпион', () => {
  test('сезон только из внезачётных гонок титула не даёт', () => {
    const d = season({ stages: BOOK.stages.replace('10/09/2026,1,Daytona,TRUE', '10/09/2026,1,Daytona,FALSE') });
    assert.deepEqual(d.seasons[1].champs, []);
    assert.equal(d.seasons[1].champ, undefined);
    assert.deepEqual(d.titles, { ivan: 1 });
  });
});

describe('команды и производители', () => {
  const teamPts = (d, date) => Object.fromEntries(Object.entries(d.teamRank[date]).map(([t, x]) => [t, [x.rank, x.pts]]));
  test('командный зачёт сезона — сумма очков пилотов', () => {
    assert.deepEqual(teamPts(data, '05/03/2026'), { 'Альфа': [1, 25 + 23], 'Бета': [2, 12] });
  });
  test('очки пилота, сменившего команду, идут новой команде', () => {
    assert.deepEqual(teamPts(data, '10/09/2026'), { 'Бета': [1, 15 + 8], 'Альфа': [2, 6] });
  });
  test('команды за всё время', () => {
    assert.equal(data.teams.get('Альфа').stats.pts, 48 + 6);
    assert.equal(data.teams.get('Бета').stats.pts, 12 + 23);
  });
  test('производители: очки и победы', () => {
    const maker = m => { const { pts, wins } = data.makers.get(m).stats; return { pts, wins }; };
    assert.deepEqual(maker('Ford'), { pts: 54, wins: 2 });
    assert.deepEqual(maker('Toyota'), { pts: 35, wins: 1 });
  });
  test('две команды одной марки складываются', () => {
    const d = season({ teams: BOOK.teams.replace('Toyota', 'Ford') });
    assert.deepEqual([...d.makers.keys()], ['Ford']);
    assert.equal(d.makers.get('Ford').stats.pts, 54 + 35);
  });
  test('сумма очков пилотов, команд и марок совпадает', () => {
    const sum = xs => xs.reduce((a, x) => a + x, 0), total = statsOf(data.rows).pts;
    assert.equal(sum(data.all.standings.map(x => x.pts)), total);
    assert.equal(sum([...data.teams.values()].map(t => t.stats.pts)), total);
    assert.equal(sum([...data.makers.values()].map(m => m.stats.pts)), total);
  });
});
