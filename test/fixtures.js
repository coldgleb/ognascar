// Небольшая выдуманная книга: те же листы и заголовки, что в Google Sheets, в виде CSV.
const { CHAMPS, parseCSV, parse, build } = require('./load-app');

const BOOK = {
  drivers: `Имя,Отображаемое имя
ivan,Иван (Ваня)
petr,Пётр
oleg,Олег`,
  points: `Место,Очки
1,10
2,8
3,6
4,5
Победа,3
Лидирование,1
Наибольшее лидирование,2`,
  teams: `Производитель,Команда,Сокращение,Цвет,Логотип
Ford,Альфа,АЛЬ,#112233,
Toyota,Бета,,,`,
  tracks: `Номер,Название трассы,Картинка лого,Картинка трассы
1,Daytona,,
2,Bristol,,`,
  charters: `Команда,Цвет,Фулл-тайм,№,Гонщик,05/03/2026,10/09/2026
Альфа,,TRUE,1,ivan,TRUE,FALSE
Альфа,,FALSE,2,petr,TRUE,TRUE
Бета,,FALSE,3,oleg,TRUE,TRUE
Бета,,FALSE,4,ivan,FALSE,TRUE`,
  stages: `Сквозной номер,Дата,Номер,Этап,Зачётный,Примечание,Трасса
1,05/03/2026,1,Daytona,TRUE,,Daytona
2,05/03/2026,2,Bristol,TRUE,,Bristol
3,10/09/2026,1,Daytona,TRUE,,Daytona
4,10/09/2026,2,Bristol,FALSE,вне зачёта,Bristol`,
  results: `Сквозной номер,Место,DNF,Гонщик,Лидирование,Общее время,Лучший круг
1,1,FALSE,ivan,10,100000,3000
1,2,FALSE,petr,5,100150,2950
1,3,TRUE,oleg,0,Авария,
2,1,FALSE,petr,3,,
2,2,FALSE,ivan,7,,
2,3,FALSE,oleg,0,,
3,1,FALSE,ivan,4,,
3,2,FALSE,oleg,0,,
3,3,FALSE,petr,0,,
4,1,FALSE,oleg,9,,
4,2,FALSE,ivan,0,,
4,3,FALSE,petr,0,,`,
  penalties: `Сквозной номер,Виновник,Пострадавший,Штраф,Примечание`,
};

// Та же книга с датами без года — как в NASCAR 15
const yearless = book => Object.fromEntries(Object.entries(book).map(([k, v]) => [k, v.replace(/(\d\d\/\d\d)\/2026/g, '$1')]));

// Чемпионат целиком: CSV → таблицы → расчёт, с настоящими настройками чемпионата из app.js
function season(changes = {}, champ = 13) {
  const book = { ...BOOK, ...changes };
  return build(parse(Object.fromEntries(Object.entries(book).map(([k, v]) => [k, parseCSV(v)])), CHAMPS[champ]));
}

// Гонка по сквозному номеру и строка пилота в ней
const race = (data, id) => data.list.find(r => r.id === String(id));
const row = (data, id, who) => race(data, id).rows.find(r => r.who === who);

module.exports = { BOOK, yearless, season, race, row };
