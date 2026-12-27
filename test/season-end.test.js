// Когда сезон считается законченным и что показывают пустые рекорды и таблица пилотов.
const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { BOOK, season } = require('./fixtures');
const { show } = require('./load-app');

const now = new Date();
const today = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
// Второй сезон книги проходит сегодня
const moved = Object.fromEntries(Object.entries(BOOK).map(([k, v]) => [k, v.replaceAll('10/09/2026', today).replaceAll('05/03/2026', '05/03/2020')]));
const last = data => data.seasons.at(-1);

describe('Конец сезона', () => {
  test('прошедший день — сезон закончен', () => assert.equal(last(season()).live, new Date(2026, 8, 10).toDateString() === now.toDateString()));
  test('сегодняшний сезон идёт', () => assert.equal(last(season(moved)).live, true));
  test('в «Этапах» уже есть дата позже, пусть и без этапа, — сезон закончен', () => {
    const data = season({ ...moved, stages: `${moved.stages}\n5,01/01/2099,,,TRUE,,` });
    assert.equal(data.seasons.length, 2);
    assert.equal(last(data).live, false);
    assert.deepEqual(data.titles, { ivan: 2 });
  });
});

describe('Пустые рекорды', () => {
  // лидировал наравне — идеальных гонок нет
  const noPerfect = book => ({ ...book, results: book.results.replaceAll(/,(\d+),([^,\n]*),([^,\n]*)$/gm, ',0,$2,$3') });
  test('в законченном сезоне пополнения не ждут', () => {
    const data = season(noPerfect(moved)), html = show('viewRecords', data, data.seasons[0].key);
    assert.match(html, /В этом сезоне не было/);
    assert.doesNotMatch(html, /Пока/);
  });
  test('в идущем сезоне — пока не было', () => {
    const data = season(noPerfect(moved));
    assert.match(show('viewRecords', data, last(data).key), /Пока не было/);
  });
});

describe('Таблица пилотов', () => {
  test('в «Сезонах» та же, что в «Пилотах»', () => {
    const data = season();
    for (const key of ['all', data.seasons[0].key]) assert.ok(show('viewSeasons', data, key).includes(show('pilotsTable', data, key)));
  });
  test('в «Идеальных» подсвечивается максимум от 1, в DNF — нули', () => {
    const html = show('pilotsTable', season(), 'all');
    assert.match(html, /data-best="max1">Идеальные</);
    assert.match(html, /data-best="zero">DNF</);
  });
  test('отставание от лидера и цветные метки у имён', () => {
    const data = season(), html = show('pilotsTable', data, 'all'), [a, b] = data.all.standings;
    assert.match(html, />Отст\.</);
    assert.ok(html.includes(`−${a.pts - b.pts}</td>`));
    assert.equal(html.match(/class="swatch"/g).length, data.all.standings.length);
    assert.match(html, /background:var\(--s1\)/);
  });
  test('«Топ-3» во «Всех сезонах» — сезоны, законченные в тройке; в одном сезоне столбца нет', () => {
    const data = season(), html = show('pilotsTable', data, 'all');
    const places = who => data.seasons.filter(s => s.standings.some(d => d.who === who && d.rank <= 3)).length;
    for (const d of data.all.standings) {
      const row = html.split('<tr>').find(r => r.includes(`data-pilot="${d.who}"`));
      assert.equal(+row.match(/<td class="r" data-v="\d+">.*?<\/td><td class="r" data-v="(\d+)">/)[1], places(d.who));
    }
    assert.doesNotMatch(html, /Вице/);
    assert.doesNotMatch(show('pilotsTable', data, data.seasons[0].key), />Топ-3</);
    assert.match(show('viewRecords', data, 'all'), /3-е место/);
  });
});
