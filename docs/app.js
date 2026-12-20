/* Мировое время — расчёт времени UTC.
   Всё считается в браузере: данные никуда не отправляются. */

'use strict';

/* Список городов: название (RU), страна (RU), IANA-зона. */
const CITIES = [
  // Россия
  { n: 'Москва', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Санкт-Петербург', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Калининград', c: 'Россия', z: 'Europe/Kaliningrad' },
  { n: 'Мурманск', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Архангельск', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Сочи', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Якутск', c: 'Россия', z: 'Asia/Yakutsk' },
  { n: 'Владивосток', c: 'Россия', z: 'Asia/Vladivostok' },
  { n: 'Хабаровск', c: 'Россия', z: 'Asia/Vladivostok' },
  { n: 'Сахалин (Южно-Сахалинск)', c: 'Россия', z: 'Asia/Sakhalin' },
  { n: 'Камчатка (Петропавловск-Камчатский)', c: 'Россия', z: 'Asia/Kamchatka' },
  { n: 'Магадан', c: 'Россия', z: 'Asia/Magadan' },
  { n: 'Екатеринбург', c: 'Россия', z: 'Asia/Yekaterinburg' },
  { n: 'Новосибирск', c: 'Россия', z: 'Asia/Novosibirsk' },
  { n: 'Омск', c: 'Россия', z: 'Asia/Omsk' },
  { n: 'Красноярск', c: 'Россия', z: 'Asia/Krasnoyarsk' },
  { n: 'Иркутск', c: 'Россия', z: 'Asia/Irkutsk' },
  { n: 'Чита', c: 'Россия', z: 'Asia/Chita' },
  { n: 'Тюмень', c: 'Россия', z: 'Asia/Yekaterinburg' },
  { n: 'Пермь', c: 'Россия', z: 'Asia/Yekaterinburg' },
  { n: 'Казань', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Нижний Новгород', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Самара', c: 'Россия', z: 'Europe/Samara' },
  { n: 'Ростов-на-Дону', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Волгоград', c: 'Россия', z: 'Europe/Volgograd' },
  { n: 'Краснодар', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Уфа', c: 'Россия', z: 'Asia/Yekaterinburg' },
  { n: 'Сыктывкар', c: 'Россия', z: 'Europe/Samara' },
  { n: 'Майкоп', c: 'Россия', z: 'Europe/Moscow' },
  { n: 'Симферополь', c: 'Россия', z: 'Europe/Moscow' },
  // СНГ и соседи
  { n: 'Минск', c: 'Беларусь', z: 'Europe/Minsk' },
  { n: 'Киев', c: 'Украина', z: 'Europe/Kyiv' },
  { n: 'Алматы', c: 'Казахстан', z: 'Asia/Almaty' },
  { n: 'Астана', c: 'Казахстан', z: 'Asia/Almaty' },
  { n: 'Ташкент', c: 'Узбекистан', z: 'Asia/Tashkent' },
  { n: 'Бишкек', c: 'Киргизия', z: 'Asia/Bishkek' },
  { n: 'Душанбе', c: 'Таджикистан', z: 'Asia/Dushanbe' },
  { n: 'Ашхабад', c: 'Туркменистан', z: 'Asia/Ashgabat' },
  { n: 'Ереван', c: 'Армения', z: 'Asia/Yerevan' },
  { n: 'Тбилиси', c: 'Грузия', z: 'Asia/Tbilisi' },
  { n: 'Баку', c: 'Азербайджан', z: 'Asia/Baku' },
  { n: 'Рига', c: 'Латвия', z: 'Europe/Riga' },
  { n: 'Вильнюс', c: 'Литва', z: 'Europe/Vilnius' },
  { n: 'Таллин', c: 'Эстония', z: 'Europe/Tallinn' },
  // Европа
  { n: 'Лондон', c: 'Великобритания', z: 'Europe/London' },
  { n: 'Дублин', c: 'Ирландия', z: 'Europe/Dublin' },
  { n: 'Лиссабон', c: 'Португалия', z: 'Europe/Lisbon' },
  { n: 'Мадрид', c: 'Испания', z: 'Europe/Madrid' },
  { n: 'Барселона', c: 'Испания', z: 'Europe/Madrid' },
  { n: 'Париж', c: 'Франция', z: 'Europe/Paris' },
  { n: 'Брюссель', c: 'Бельгия', z: 'Europe/Brussels' },
  { n: 'Амстердам', c: 'Нидерланды', z: 'Europe/Amsterdam' },
  { n: 'Берлин', c: 'Германия', z: 'Europe/Berlin' },
  { n: 'Мюнхен', c: 'Германия', z: 'Europe/Berlin' },
  { n: 'Цюрих', c: 'Швейцария', z: 'Europe/Zurich' },
  { n: 'Вена', c: 'Австрия', z: 'Europe/Vienna' },
  { n: 'Прага', c: 'Чехия', z: 'Europe/Prague' },
  { n: 'Варшава', c: 'Польша', z: 'Europe/Warsaw' },
  { n: 'Будапешт', c: 'Венгрия', z: 'Europe/Budapest' },
  { n: 'Бухарест', c: 'Румыния', z: 'Europe/Bucharest' },
  { n: 'Афины', c: 'Греция', z: 'Europe/Athens' },
  { n: 'Стокгольм', c: 'Швеция', z: 'Europe/Stockholm' },
  { n: 'Осло', c: 'Норвегия', z: 'Europe/Oslo' },
  { n: 'Копенгаген', c: 'Дания', z: 'Europe/Copenhagen' },
  { n: 'Хельсинки', c: 'Финляндия', z: 'Europe/Helsinki' },
  { n: 'Рейкьявик', c: 'Исландия', z: 'Atlantic/Reykjavik' },
  { n: 'Стамбул', c: 'Турция', z: 'Europe/Istanbul' },
  { n: 'Тбилиси (Грузия)', c: 'Грузия', z: 'Asia/Tbilisi' },
  // Азия и Ближний Восток
  { n: 'Дубай', c: 'ОАЭ', z: 'Asia/Dubai' },
  { n: 'Абу-Даби', c: 'ОАЭ', z: 'Asia/Dubai' },
  { n: 'Дoha', c: 'Катар', z: 'Asia/Qatar' },
  { n: 'Эр-Рияд', c: 'Саудовская Аравия', z: 'Asia/Riyadh' },
  { n: 'Тегеран', c: 'Иран', z: 'Asia/Tehran' },
  { n: 'Иерусалим', c: 'Израиль', z: 'Asia/Jerusalem' },
  { n: 'Кабул', c: 'Афганистан', z: 'Asia/Kabul' },
  { n: 'Калькутта', c: 'Индия', z: 'Asia/Kolkata' },
  { n: 'Дели', c: 'Индия', z: 'Asia/Kolkata' },
  { n: 'Мумбаи', c: 'Индия', z: 'Asia/Kolkata' },
  { n: 'Карачи', c: 'Пакистан', z: 'Asia/Karachi' },
  { n: 'Джакарта', c: 'Индонезия', z: 'Asia/Jakarta' },
  { n: 'Бангкок', c: 'Таиланд', z: 'Asia/Bangkok' },
  { n: 'Хошимин', c: 'Вьетнам', z: 'Asia/Ho_Chi_Minh' },
  { n: 'Сингапур', c: 'Сингапур', z: 'Asia/Singapore' },
  { n: 'Кuala Lumpur', c: 'Малайзия', z: 'Asia/Kuala_Lumpur' },
  { n: 'Манила', c: 'Филиппины', z: 'Asia/Manila' },
  { n: 'Гонконг', c: 'Гонконг', z: 'Asia/Hong_Kong' },
  { n: 'Шанхай', c: 'Китай', z: 'Asia/Shanghai' },
  { n: 'Пекин', c: 'Китай', z: 'Asia/Shanghai' },
  { n: 'Токио', c: 'Япония', z: 'Asia/Tokyo' },
  { n: 'Сеул', c: 'Южная Корея', z: 'Asia/Seoul' },
  { n: 'Улан-Батор', c: 'Монголия', z: 'Asia/Ulaanbaatar' },
  // Америка
  { n: 'Нью-Йорк', c: 'США', z: 'America/New_York' },
  { n: 'Вашингтон', c: 'США', z: 'America/New_York' },
  { n: 'Бостон', c: 'США', z: 'America/New_York' },
  { n: 'Детройт', c: 'США', z: 'America/New_York' },
  { n: 'Чикаго', c: 'США', z: 'America/Chicago' },
  { n: 'Даллас', c: 'США', z: 'America/Chicago' },
  { n: 'Хьюстон', c: 'США', z: 'America/Chicago' },
  { n: 'Денвер', c: 'США', z: 'America/Denver' },
  { n: 'Финикс', c: 'США', z: 'America/Phoenix' },
  { n: 'Лос-Анджелес', c: 'США', z: 'America/Los_Angeles' },
  { n: 'Сан-Франциско', c: 'США', z: 'America/Los_Angeles' },
  { n: 'Сиэтл', c: 'США', z: 'America/Los_Angeles' },
  { n: 'Ванкувер', c: 'Канада', z: 'America/Vancouver' },
  { n: 'Торонто', c: 'Канада', z: 'America/Toronto' },
  { n: 'Оттава', c: 'Канада', z: 'America/Toronto' },
  { n: 'Монреаль', c: 'Канада', z: 'America/Toronto' },
  { n: 'Мехико', c: 'Мексика', z: 'America/Mexico_City' },
  { n: 'Гвадалахара', c: 'Мексика', z: 'America/Mexico_City' },
  { n: 'Гавана', c: 'Куба', z: 'America/Havana' },
  { n: 'Богота', c: 'Колумбия', z: 'America/Bogota' },
  { n: 'Лима', c: 'Перу', z: 'America/Lima' },
  { n: 'Сан-Паулу', c: 'Бразилия', z: 'America/Sao_Paulo' },
  { n: 'Рио-де-Жанейро', c: 'Бразилия', z: 'America/Sao_Paulo' },
  { n: 'Буэнос-Айрес', c: 'Аргентина', z: 'America/Argentina/Buenos_Aires' },
  { n: 'Сантьяго', c: 'Чили', z: 'America/Santiago' },
  // Африка и Океания
  { n: 'Каир', c: 'Египет', z: 'Africa/Cairo' },
  { n: 'Алжир', c: 'Алжир', z: 'Africa/Algiers' },
  { n: 'Марракеш', c: 'Марокко', z: 'Africa/Casablanca' },
  { n: 'Лагос', c: 'Нигерия', z: 'Africa/Lagos' },
  { n: 'Найроби', c: 'Кения', z: 'Africa/Nairobi' },
  { n: 'Йоханнесбург', c: 'ЮАР', z: 'Africa/Johannesburg' },
  { n: 'Кейптаун', c: 'ЮАР', z: 'Africa/Johannesburg' },
  { n: 'Антананариву', c: 'Мадагаскар', z: 'Indian/Antananarivo' },
  { n: 'Сидней', c: 'Австралия', z: 'Australia/Sydney' },
  { n: 'Мельбурн', c: 'Австралия', z: 'Australia/Melbourne' },
  { n: 'Брисбен', c: 'Австралия', z: 'Australia/Brisbane' },
  { n: 'Перт', c: 'Австралия', z: 'Australia/Perth' },
  { n: 'Аuckland', c: 'Новая Зеландия', z: 'Pacific/Auckland' },
  { n: 'Веллингтон', c: 'Новая Зеландия', z: 'Pacific/Auckland' },
  { n: 'Гуам', c: 'Гуам', z: 'Pacific/Guam' },
  { n: 'Гонконг (Гонконг)', c: 'Гонконг', z: 'Asia/Hong_Kong' },
  { n: 'Анкоридж', c: 'США', z: 'America/Anchorage' },
  { n: 'Гонолулу', c: 'США', z: 'Pacific/Honolulu' }
];

const WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
const WEEKDAYS_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

const LS_KEY = 'utcclock.v1';
const THEME_KEY = 'utcclock.theme';

const state = {
  base: 'Europe/Moscow',
  extras: ['Europe/London', 'America/New_York', 'Asia/Dubai', 'Asia/Tokyo'],
  diffShown: false,
  anchorMs: null,      // заданный момент в UTC (мс)
  startedAt: Date.now() // когда этот момент был задан
};

const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, '0');

/* ---------- поиск города ---------- */
function findCity(zone) {
  for (const c of CITIES) if (c.z === zone) return c;
  const parts = zone.split('/');
  return { n: parts[parts.length - 1].replace(/_/g, ' '), c: '', z: zone };
}

function zoneName(zone) {
  const c = findCity(zone);
  return c.n;
}

/* ---------- форматирование ---------- */
function partsInZone(ms, zone) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
  const p = {};
  for (const part of fmt.formatToParts(new Date(ms))) {
    if (part.type !== 'literal') p[part.type] = part.value;
  }
  let hour = Number(p.hour);
  if (hour === 24) hour = 0;
  return {
    y: Number(p.year), mo: Number(p.month), d: Number(p.day),
    h: hour, mi: Number(p.minute), s: Number(p.second),
    wd: new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day))).getUTCDay()
  };
}

/* Смещение зоны в минутах относительно UTC для момента ms. */
function offsetMinutes(ms, zone) {
  const p = partsInZone(ms, zone);
  const asUTC = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s);
  return Math.round((asUTC - Math.floor(ms / 1000) * 1000) / 60000);
}

function offsetLabel(mins) {
  const sign = mins < 0 ? '−' : '+';
  const a = Math.abs(mins);
  const h = Math.floor(a / 60);
  const m = a % 60;
  return 'UTC' + sign + h + (m ? ':' + pad(m) : '');
}

function dayDiffLabel(zoneP, baseP) {
  const a = Date.UTC(zoneP.y, zoneP.mo - 1, zoneP.d);
  const b = Date.UTC(baseP.y, baseP.mo - 1, baseP.d);
  const diff = Math.round((a - b) / 86400000);
  if (diff === 0) return 'сегодня';
  if (diff === 1) return 'завтра';
  if (diff === -1) return 'вчера';
  return diff > 0 ? 'через ' + diff + ' дн.' : (Math.abs(diff) + ' дн. назад');
}

function dateLabel(p) {
  return p.d + ' ' + MONTHS[p.mo - 1] + ' ' + p.y + ', ' + WEEKDAYS_SHORT[p.wd];
}

/* ---------- состояние ---------- */
function save() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      base: state.base, extras: state.extras,
      anchorMs: state.anchorMs, startedAt: state.startedAt
    }));
  } catch (e) { /* приватный режим — просто без сохранения */ }
}

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (d && d.base) state.base = d.base;
    if (d && Array.isArray(d.extras) && d.extras.length === 4) state.extras = d.extras;
    if (d && typeof d.anchorMs === 'number') {
      state.anchorMs = d.anchorMs;
      state.startedAt = typeof d.startedAt === 'number' ? d.startedAt : Date.now();
    }
  } catch (e) { /* игнорируем повреждённые данные */ }
}

/* Текущий «виртуальный» момент: заданный момент + прошедшее реальное время. */
function nowMs() {
  if (state.anchorMs === null) return Date.now();
  return state.anchorMs + (Date.now() - state.startedAt);
}

/* ---------- ввод ---------- */
function setUtcInputs(ms) {
  const p = partsInZone(ms, 'UTC');
  $('utcDate').value = p.y + '-' + pad(p.mo) + '-' + pad(p.d);
  $('utcHour').value = pad(p.h);
  $('utcMin').value = pad(p.mi);
}

function readUtcInputs() {
  const dv = $('utcDate').value;
  const hh = Number($('utcHour').value);
  const mm = Number($('utcMin').value);
  if (!dv) return null;
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return null;
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
  const [y, mo, d] = dv.split('-').map(Number);
  const ms = Date.UTC(y, mo - 1, d, hh, mm, 0);
  if (Number.isNaN(ms)) return null;
  return ms;
}

/* ---------- отрисовка ---------- */
function renderBasePick() {
  const c = findCity(state.base);
  $('basePick').innerHTML =
    '<span class="pick-flag" aria-hidden="true">◉</span>' +
    '<span class="pick-main"><b>' + c.n + '</b><span>' + (c.c || c.z) + '</span></span>' +
    '<span class="pick-chevron" aria-hidden="true">›</span>';
}

function renderExtraPicks() {
  const box = $('extraPick');
  box.innerHTML = '';
  state.extras.forEach((zone, i) => {
    const c = findCity(zone);
    const row = document.createElement('div');
    row.className = 'pick-row';
    row.innerHTML =
      '<span class="pick-main"><b>' + c.n + '</b><span>' + (c.c || c.z) + '</span></span>' +
      '<button class="chip" type="button" data-i="' + i + '">Изменить</button>';
    row.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      openPicker('extra', i);
    });
    box.appendChild(row);
  });
}

function clockCard(zone, isBase, ms) {
  const p = partsInZone(ms, zone);
  const baseP = partsInZone(ms, state.base);
  const off = offsetMinutes(ms, zone);
  const c = findCity(zone);
  const el = document.createElement('div');
  el.className = 'clock' + (isBase ? ' base' : '');
  el.dataset.zone = zone;
  el.innerHTML =
    '<div class="clock-head">' +
      '<div class="clock-city"><b>' + c.n + '</b>' + (isBase ? '<span class="tag">моя зона</span>' : '') + '</div>' +
      '<div class="clock-off">' + offsetLabel(off) + '</div>' +
    '</div>' +
    '<div class="clock-time" data-time>' + pad(p.h) + ':' + pad(p.mi) + '<span class="sec">:' + pad(p.s) + '</span></div>' +
    '<div class="clock-date" data-date>' + dateLabel(p) + '</div>' +
    '<div class="clock-day" data-day>' + dayDiffLabel(p, baseP) + '</div>';
  el.addEventListener('click', () => copyTime(zone, p));
  return el;
}

function renderClocks(ms) {
  const box = $('clocks');
  box.innerHTML = '';
  box.appendChild(clockCard(state.base, true, ms));
  state.extras.forEach((z) => box.appendChild(clockCard(z, false, ms)));

  const dbox = $('diffs');
  const baseOff = offsetMinutes(ms, state.base);
  dbox.innerHTML = '';
  state.extras.forEach((z) => {
    const off = offsetMinutes(ms, z);
    let diff = off - baseOff;
    let sign = diff >= 0 ? '+' : '−';
    let ah = Math.floor(Math.abs(diff) / 60);
    let am = Math.abs(diff) % 60;
    let txt = sign + ah + (am ? ':' + pad(am) : '') + ' ч';
    if (diff === 0) txt = '0 ч — так же';
    const row = document.createElement('div');
    row.className = 'diff-row';
    row.innerHTML = '<span>' + zoneName(z) + '</span><b>' + txt + '</b>';
    dbox.appendChild(row);
  });
  $('diffCard').hidden = !state.diffShown;
}

let toastTimer = null;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 1800);
}

function copyTime(zone, p) {
  const txt = zoneName(zone) + ': ' + pad(p.h) + ':' + pad(p.mi) + ' (' + offsetLabel(offsetMinutes(nowMs(), zone)) + ')';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(
      () => toast('Скопировано: ' + txt),
      () => toast('Скопируйте вручную: ' + txt)
    );
  } else {
    toast('Скопируйте вручную: ' + txt);
  }
}

/* ---------- модальное окно выбора ---------- */
let pickerTarget = { kind: 'base', index: 0 };

function openPicker(kind, index) {
  pickerTarget = { kind: kind, index: index };
  $('modalTitle').textContent = kind === 'base' ? 'Где я сейчас' : 'Выбор страны и города';
  $('citySearch').value = '';
  renderCityList('');
  $('modal').hidden = false;
  $('citySearch').focus();
}

function closePicker() {
  $('modal').hidden = true;
}

function renderCityList(q) {
  const needle = q.trim().toLowerCase();
  const list = $('cityList');
  list.innerHTML = '';
  const found = CITIES.filter((c) => {
    if (!needle) return true;
    return (c.n + ' ' + c.c + ' ' + c.z).toLowerCase().indexOf(needle) !== -1;
  }).slice(0, 300);
  if (!found.length) {
    const d = document.createElement('div');
    d.className = 'city-empty';
    d.textContent = 'Ничего не найдено';
    list.appendChild(d);
    return;
  }
  found.forEach((c) => {
    const b = document.createElement('button');
    b.className = 'city';
    b.type = 'button';
    b.innerHTML = '<b>' + c.n + '</b><span>' + c.c + '</span>';
    b.addEventListener('click', () => {
      if (pickerTarget.kind === 'base') {
        state.base = c.z;
      } else {
        state.extras[pickerTarget.index] = c.z;
      }
      save();
      renderBasePick();
      renderExtraPicks();
      renderClocks(nowMs());
      closePicker();
    });
    list.appendChild(b);
  });
}

/* ---------- тема ---------- */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* нет доступа */ }
}

function initTheme() {
  let t = 'dark';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) t = saved;
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) t = 'light';
  } catch (e) { /* нет доступа */ }
  applyTheme(t);
}

/* ---------- тик ---------- */
function tick() {
  const ms = nowMs();
  renderClocks(ms);
}

/* ---------- старт ---------- */
function init() {
  initTheme();
  load();
  if (state.anchorMs === null) {
    state.anchorMs = Date.now();
    state.startedAt = Date.now();
  }
  setUtcInputs(state.anchorMs);
  renderBasePick();
  renderExtraPicks();
  renderClocks(nowMs());
  save();

  $('nowBtn').addEventListener('click', () => {
    const now = new Date();
    state.anchorMs = now.getTime();
    state.startedAt = Date.now();
    setUtcInputs(state.anchorMs);
    save();
    renderClocks(nowMs());
    toast('Принято текущее время UTC');
  });

  $('applyBtn').addEventListener('click', () => {
    const ms = readUtcInputs();
    if (ms === null) {
      toast('Проверьте дату и время UTC');
      return;
    }
    state.anchorMs = ms;
    state.startedAt = Date.now();
    save();
    renderClocks(nowMs());
    toast('Показано время UTC ' + $('utcHour').value + ':' + $('utcMin').value);
  });

  $('basePick').addEventListener('click', () => openPicker('base', 0));
  $('basePick').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPicker('base', 0); }
  });

  $('modalClose').addEventListener('click', closePicker);
  $('citySearch').addEventListener('input', (e) => renderCityList(e.target.value));
  $('modal').addEventListener('click', (e) => { if (e.target === $('modal')) closePicker(); });

  $('diffBtn').addEventListener('click', () => {
    state.diffShown = !state.diffShown;
    renderClocks(nowMs());
  });

  $('themeBtn').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', init);

if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname !== 'localhost') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
