(function () {
  'use strict';

  var CITIES = [
    { id: 'nazran', name: 'Назрань', lat: 43.1687, lon: 44.8133, tz: 3 },
    { id: 'magas', name: 'Магас', lat: 43.16667, lon: 44.81667, tz: 3 },
    { id: 'karabulak', name: 'Карабулак', lat: 43.306285, lon: 44.909763, tz: 3 },
    { id: 'sunzha', name: 'Сунжа', lat: 43.313475, lon: 45.051581, tz: 3 },
    { id: 'malgobek', name: 'Малгобек', lat: 43.508882, lon: 44.585563, tz: 3 },
    { id: 'grozny', name: 'Грозный', lat: 43.3169, lon: 45.6981, tz: 3 },
    { id: 'nalchik', name: 'Нальчик', lat: 43.4981, lon: 43.6189, tz: 3 },
    { id: 'vladikavkaz', name: 'Владикавказ', lat: 43.0367, lon: 44.6678, tz: 3 },
    { id: 'makhachkala', name: 'Махачкала', lat: 42.9764, lon: 47.5024, tz: 3 },
    { id: 'stavropol', name: 'Ставрополь', lat: 45.0428, lon: 41.9734, tz: 3 },
    { id: 'krasnodar', name: 'Краснодар', lat: 45.0355, lon: 38.9753, tz: 3 },
    { id: 'sochi', name: 'Сочи', lat: 43.5855, lon: 39.7231, tz: 3 },
    { id: 'rostov', name: 'Ростов-на-Дону', lat: 47.2357, lon: 39.7015, tz: 3 },
    { id: 'volgograd', name: 'Волгоград', lat: 48.708, lon: 44.5133, tz: 3 },
    { id: 'voronezh', name: 'Воронеж', lat: 51.672, lon: 39.1843, tz: 3 },
    { id: 'moscow', name: 'Москва', lat: 55.7558, lon: 37.6173, tz: 3 },
    { id: 'spb', name: 'Санкт-Петербург', lat: 59.9343, lon: 30.3351, tz: 3 },
    { id: 'nizhny', name: 'Нижний Новгород', lat: 56.3269, lon: 44.0059, tz: 3 },
    { id: 'kazan', name: 'Казань', lat: 55.7963, lon: 49.1088, tz: 3 },
    { id: 'samara', name: 'Самара', lat: 53.1959, lon: 50.1002, tz: 4 },
    { id: 'saratov', name: 'Саратов', lat: 51.5336, lon: 46.0343, tz: 4 },
    { id: 'ufa', name: 'Уфа', lat: 54.7388, lon: 55.9721, tz: 5 },
    { id: 'perm', name: 'Пермь', lat: 58.0105, lon: 56.2502, tz: 5 },
    { id: 'ekaterinburg', name: 'Екатеринбург', lat: 56.8389, lon: 60.6057, tz: 5 },
    { id: 'chelyabinsk', name: 'Челябинск', lat: 55.1644, lon: 61.4368, tz: 5 },
    { id: 'tyumen', name: 'Тюмень', lat: 57.153, lon: 65.5346, tz: 5 },
    { id: 'omsk', name: 'Омск', lat: 54.9885, lon: 73.3242, tz: 6 },
    { id: 'novosibirsk', name: 'Новосибирск', lat: 55.0084, lon: 82.9357, tz: 7 },
    { id: 'krasnoyarsk', name: 'Красноярск', lat: 56.0153, lon: 92.8932, tz: 8 },
    { id: 'irkutsk', name: 'Иркутск', lat: 52.287, lon: 104.305, tz: 8 },
    { id: 'khabarovsk', name: 'Хабаровск', lat: 48.4827, lon: 135.0838, tz: 10 },
    { id: 'vladivostok', name: 'Владивосток', lat: 43.1155, lon: 131.8855, tz: 10 },
    { id: 'kaliningrad', name: 'Калининград', lat: 54.7104, lon: 20.4522, tz: 2 }
  ];

  var PRAYERS = [
    { key: 'Fajr', name: 'Фаджр' },
    { key: 'Dhuhr', name: 'Зухр' },
    { key: 'Asr', name: 'Аср' },
    { key: 'Maghrib', name: 'Магриб' },
    { key: 'Isha', name: 'Иша' }
  ];

  var METHODS = [
    { id: 1, name: 'Карачи (18° / 18°)', fajr: 18, isha: 18 },
    { id: 3, name: 'Мусульманская лига (18° / 17°)', fajr: 18, isha: 17 },
    { id: 2, name: 'ISNA (15° / 15°)', fajr: 15, isha: 15 },
    { id: 5, name: 'Египет (19.5° / 17.5°)', fajr: 19.5, isha: 17.5 }
  ];

  function currentMethod() {
    for (var i = 0; i < METHODS.length; i++) {
      if (METHODS[i].id === state.method) return METHODS[i];
    }
    return METHODS[0];
  }

  var MOSQUES_BY_CITY = {
    nazran: [
      { name: 'Центральная соборная мечеть им. Магомед-Басира Оздоева', address: 'Ингушская ул., 18' },
      { name: 'Соборная мечеть им. Дени-Шейха Арсанова', address: 'Центральный административный округ' },
      { name: 'Соборная мечеть', address: 'ул. Д. Могушкова, 37' },
      { name: 'Мечеть им. Магомеда Хаджи Костоева', address: 'ул. 1-я линия' },
      { name: 'Мечеть', address: 'ул. Магистральная, 3а' }
    ],
    magas: [
      { name: 'Соборная мечеть «Сердце Кавказа»', address: 'ул. Мочко Базоркина, 10а (21-й микрорайон)' },
      { name: 'Мечеть', address: 'ул. Кайсына Кулиева, 11' }
    ],
    karabulak: [
      { name: 'Центральная мечеть', address: 'ул. Зязикова, 38А' },
      { name: 'Мечеть им. Магомеда-хаджи Тимурзиева', address: '1-й микрорайон' },
      { name: 'Мечеть', address: 'ул. Х. Сампиева, 1А' },
      { name: 'Мечеть', address: 'ул. Градусова, 179А' },
      { name: 'Мечеть', address: 'ул. Саида Чахкиева, 5' }
    ],
    sunzha: [
      { name: 'Центральная мечеть', address: 'ул. Дружбы, 1А' },
      { name: 'Мечеть им. Кунта-Хаджи Кишиева', address: 'ул. Победы' },
      { name: 'Мечеть', address: '2-й Зелёный пер., 9' },
      { name: 'Мечеть', address: 'ул. Горбачёва, 14' },
      { name: 'Мечеть', address: 'ул. Суворова, 48' }
    ],
    malgobek: [
      { name: 'Центральная соборная мечеть им. Пророка Мухаммада', address: 'ул. Коригова, 06' },
      { name: 'Мечеть', address: 'Гвардейская ул.' },
      { name: 'Мечеть', address: 'ул. Нурадилова, 78' },
      { name: 'Мечеть', address: 'ул. М.А. Оздоева, 46Г' }
    ],
    grozny: [
      { name: 'Мечеть «Сердце Чечни» им. Ахмата Кадырова', address: 'проспект Хусейна Исаева, 90' },
      { name: 'Мечеть им. Дени-шейха Арсанова', address: 'Таманская ул., пос. Черноречье' },
      { name: 'Мечеть', address: 'ул. Жуковского, 14' },
      { name: 'Мечеть', address: 'Краснофлотская ул., 1а' },
      { name: 'Мечеть', address: 'Одесская ул., 61' }
    ],
    makhachkala: [
      { name: 'Центральная Джума-мечеть', address: 'проспект Имама Шамиля, 31А' }
    ],
    nalchik: [
      { name: 'Республиканская соборная мечеть', address: 'проспект Шогенцукова, 41' }
    ],
    vladikavkaz: [
      { name: 'Суннитская мечеть (мечеть Мухтарова)', address: 'ул. Коцоева, 62' }
    ],
    moscow: [
      { name: 'Московская соборная мечеть', address: 'Выползов пер., 7' },
      { name: 'Историческая мечеть', address: 'Большая Татарская ул., 28, стр. 2' },
      { name: 'Мемориальная мечеть на Поклонной горе', address: 'Минская ул., 2Б' },
      { name: 'Мечеть «Ярдям»', address: 'ул. Хачатуряна, 8, к. 2' },
      { name: 'Мечеть «Аль-Кяусар»', address: 'ул. Ясеневая, 48' }
    ],
    spb: [
      { name: 'Санкт-Петербургская соборная мечеть', address: 'Кронверкский проспект, 7' }
    ],
    kazan: [
      { name: 'Мечеть Кул-Шариф', address: 'территория Кремля, 13' },
      { name: 'Мечеть Аль-Марджани', address: 'ул. Каюма Насыри, 17' },
      { name: 'Закабанная мечеть', address: 'ул. Хади Такташа, 26' },
      { name: 'Апанаевская мечеть', address: 'ул. Каюма Насыри, 27/29' },
      { name: 'Азимовская мечеть', address: 'ул. Фаткуллина, 15' },
      { name: 'Мечеть «Ярдэм»', address: 'ул. Серова, 4а' },
      { name: 'Мечеть «Гаиля»', address: 'ул. Джаудата Файзи, 2' }
    ],
    ufa: [
      { name: 'Мечеть-медресе «Ляля-Тюльпан»', address: 'ул. Комарова, 5' }
    ],
    ekaterinburg: [
      { name: 'Соборная мечеть «Мавлид»', address: 'Воронежский пер., 34' }
    ],
    novosibirsk: [
      { name: 'Соборная мечеть', address: 'ул. Красина, 58/1' }
    ],
    tyumen: [
      { name: 'Тюменская соборная мечеть им. Умара ибн аль-Хаттаба', address: 'ул. Жданова, 9' }
    ]
  };

  var MOSQUE_API_URLS = [
    'https://adamstats.freemilk.app/api/mosques',
    'https://adamstats-brrk--preview.freemilk.app/api/mosques'
  ];

  var BEZLIKIE_URL = 'https://m.bezlikie.com/app/1XvLoSMKHG5uv2Wf7';
  var BEZLIKIE_FALLBACK_URL = 'http://bezlikie.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio';

  var KAABA = { lat: 21.4225, lon: 39.8262 };
  var RING_RADIUS = 96;
  var RING_LENGTH = 2 * Math.PI * RING_RADIUS;
  var TASBIH_RADIUS = 118;
  var TASBIH_LENGTH = 2 * Math.PI * TASBIH_RADIUS;

  var FALLBACK_HADITHS = [
    'Поистине, дела оцениваются по намерениям, и каждому человеку достанется лишь то, что он намеревался обрести.',
    'Никто из вас по-настоящему не уверует, пока не полюбит для своего брата того же, что любит для себя.',
    'Кто уверовал в Аллаха и в Последний день, пусть говорит благое или молчит.'
  ];

  var FALLBACK_SPONSORS = [
    {
      name: 'Кафе Zeytun',
      phone: '+7 906 003-30-00',
      address: 'г. Карабулак, ул. Осканова, 100',
      links: [
        { title: 'Instagram', url: 'https://www.instagram.com/zeytun_ing?bqrl=MXQ5Zno5cXluZXpmOA==' },
        { title: 'WhatsApp', url: 'https://wa.me/79060033000' }
      ]
    }
  ];

  var QURAN_AYATS = [
    {
      key: 'ayat:78:8',
      sura: 78,
      ayah: 8,
      arabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
      transcription: 'Ва халякнакум азваджа',
      translation: 'И создали Мы вас парами.',
      source: 'Коран, 78:8 · сура «Ан-Наба»'
    },
    {
      key: 'ayat:2:183',
      sura: 2,
      ayah: 183,
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
      transcription: 'Йа айюхал-лязина аману кутиба ‘аляйкумус-сыям, кама кутиба ‘аляль-лязина мин кабликум, ля‘аллякум таттакун.',
      translation: 'О те, которые уверовали! Вам предписан пост, подобно тому, как он был предписан тем, кто был до вас, — быть может, вы устережётесь.',
      source: 'Коран, 2:183 · сура «Аль-Бакара» (Корова)',
      localAudio: 'assets/ayah-2-183.mp3'
    }
  ];

  function findQuranAyah(key) {
    for (var i = 0; i < QURAN_AYATS.length; i++) {
      if (QURAN_AYATS[i].key === key) return QURAN_AYATS[i];
    }
    return null;
  }

  var ICONS = {
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z" fill="currentColor"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>',
    story: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3.5" width="10" height="17" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8.5v6m0 0-2.2-2.2M12 14.5l2.2-2.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19 6v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2.2 2.2L15.5 9.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17" cy="7" r="1.3" fill="currentColor"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 11.5a8.2 8.2 0 0 1-12.1 7.2L4.2 19.9l1.3-3.9A8.2 8.2 0 1 1 20.2 11.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.1 8.7c.2-.4.5-.5.8-.5h.4c.2 0 .4.1.5.4l.6 1.3c.1.3 0 .5-.2.7l-.4.4c.4.9 1.1 1.6 2 2l.4-.4c.2-.2.4-.3.7-.2l1.3.6c.3.1.4.3.4.5v.4c0 .3-.1.6-.5.7-.5.2-1.1.3-1.6.1-2.4-.6-4.3-2.5-4.9-4.9-.2-.5-.1-1.1.1-1.6Z" fill="currentColor"/></svg>',
    crescent: '<svg class="crescent" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.7 6.7 0 0 0 9.7 9.7Z" fill="currentColor"/></svg>'
  };

  function storeGet(key, fallback) {
    try {
      var raw = localStorage.getItem('yahya.' + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function storeSet(key, value) {
    try {
      localStorage.setItem('yahya.' + key, JSON.stringify(value));
    } catch (e) {}
  }

  function defaultHadithSlots() {
    return [
      { hour: 10, minute: 0 },
      { hour: 14, minute: 30 },
      { hour: 19, minute: 30 }
    ];
  }

  function normalizeHadithSlots(value) {
    if (!Array.isArray(value)) return defaultHadithSlots();
    var result = [];
    for (var i = 0; i < value.length; i++) {
      var item = value[i];
      if (!item || typeof item !== 'object') continue;
      var hour = Number(item.hour);
      var minute = Number(item.minute);
      if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
        result.push({ hour: Math.floor(hour), minute: Math.floor(minute) });
      }
    }
    return result;
  }

  function todayLocalKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function normalizeClock(value, fallbackHour) {
    var hour = Number(value && value.hour);
    var minute = Number(value && value.minute);
    if (isNaN(hour) || hour < 0 || hour > 23) hour = fallbackHour;
    if (isNaN(minute) || minute < 0 || minute > 59) minute = 0;
    return { hour: Math.floor(hour), minute: Math.floor(minute) };
  }

  function parseClockValue(value) {
    var parts = String(value || '').split(':');
    if (parts.length !== 2) return null;
    var hour = Number(parts[0]);
    var minute = Number(parts[1]);
    if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
    return { hour: hour, minute: minute };
  }

  function normalizeAzkarProgress(value) {
    var result = { date: todayLocalKey(), morning: {}, evening: {} };
    if (!value || typeof value !== 'object') return result;
    if (value.date !== result.date) return result;
    var periods = ['morning', 'evening'];
    for (var p = 0; p < periods.length; p++) {
      var src = value[periods[p]];
      if (!src || typeof src !== 'object') continue;
      for (var key in src) {
        if (!Object.prototype.hasOwnProperty.call(src, key)) continue;
        var num = Number(src[key]);
        if (num > 0) result[periods[p]][key] = Math.floor(num);
      }
    }
    return result;
  }

  var state = {
    cityId: storeGet('city', 'nazran'),
    method: storeGet('method', 1),
    gender: storeGet('gender', '') === 'female' ? 'female' : (storeGet('gender', '') === 'male' ? 'male' : ''),
    notifications: storeGet('notifications', false),
    adhanEnabled: storeGet('adhan', true),
    hadithSlots: normalizeHadithSlots(storeGet('hadithSlots', null)),
    hadithNotifFavOnly: storeGet('hadithNotifFavOnly', false),
    tab: 'prayer',
    prevTab: 'prayer',
    schedule: [],
    nextAt: 0,
    hadiths: [],
    extras: {},
    duas: [],
    sponsors: FALLBACK_SPONSORS.slice(),
    hadithQuery: '',
    hadithFavOnly: false,
    duaQuery: '',
    duaFavOnly: false,
    expandedDuas: {},
    favQuery: '',
    favMode: 'hadiths',
    helpQuery: '',
    tasbih: storeGet('tasbih', { count: 0, target: 33 }),
    azkars: [],
    azkarProgress: normalizeAzkarProgress(storeGet('azkarProgress', null)),
    azkarPeriod: 'morning',
    azkarNotif: storeGet('azkarNotif', false),
    azkarMorning: normalizeClock(storeGet('azkarMorning', null), 7),
    azkarEvening: normalizeClock(storeGet('azkarEvening', null), 18),
    heading: null,
    geo: null,
    ticker: 0,
    compassBound: false,
    mosquesShared: storeGet('mosquesShared', []),
    mosquesFetched: false,
    mosquesFetching: false
  };

  var notificationTimers = [];

  function currentCity() {
    for (var i = 0; i < CITIES.length; i++) {
      if (CITIES[i].id === state.cityId) return CITIES[i];
    }
    return CITIES[0];
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function norm(value) {
    return String(value).toLowerCase().replace(/ё/g, 'е').trim();
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function cityParts(city, date) {
    var d = new Date(date.getTime() + city.tz * 3600000);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
  }

  function cityDayKey(city, date) {
    var p = cityParts(city, date);
    return p.y + '-' + pad2(p.m) + '-' + pad2(p.d);
  }

  function cityTimestamp(city, y, m, d, hh, mm) {
    return Date.UTC(y, m - 1, d, hh - city.tz, mm, 0);
  }

  function cityClock(city, ts) {
    var d = new Date(ts + city.tz * 3600000);
    return pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
  }

  function formatDelta(ms) {
    var total = Math.max(0, Math.ceil(ms / 1000));
    var days = Math.floor(total / 86400);
    var hours = Math.floor((total % 86400) / 3600);
    var minutes = Math.floor((total % 3600) / 60);
    var seconds = total % 60;
    if (days > 0) return days + ' д ' + pad2(hours) + ':' + pad2(minutes);
    return pad2(hours) + ':' + pad2(minutes) + ':' + pad2(seconds);
  }

  var MONTHS_RU = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];

  var MONTHS_NOM = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  var WEEKDAYS_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  function centerPad(text, width) {
    var s = String(text);
    if (s.length >= width) return s;
    var left = Math.floor((width - s.length) / 2);
    var right = width - s.length - left;
    return new Array(left + 1).join(' ') + s + new Array(right + 1).join(' ');
  }

  function monthData(city, year, month) {
    var daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    var days = [];
    for (var day = 1; day <= daysInMonth; day++) {
      var date = new Date(cityTimestamp(city, year, month, day, 12, 0));
      var timings = readTimingCache(city, date) || localTimings(city, date);
      var times = [];
      for (var i = 0; i < PRAYERS.length; i++) {
        times.push(cityClock(city, timings[PRAYERS[i].key]));
      }
      days.push({
        day: day,
        weekday: WEEKDAYS_RU[new Date(Date.UTC(year, month - 1, day)).getUTCDay()],
        times: times
      });
    }
    return { year: year, month: month, title: MONTHS_NOM[month - 1] + ' ' + year, days: days };
  }

  function scheduleShareText(city, items, now) {
    var p = cityParts(city, new Date(now));
    var lines = [];
    lines.push('Время намаза — ' + city.name + ', ' + p.d + ' ' + MONTHS_RU[p.m - 1] + ' ' + p.y);
    for (var i = 0; i < items.length; i++) {
      lines.push(items[i].name + ': ' + cityClock(city, items[i].date));
    }
    lines.push('');
    lines.push('Яхья — @yahya.namaz.app');
    return lines.join('\n');
  }

  // MARK: - Prayer times

  function julianDate(y, m, d) {
    if (m <= 2) {
      y -= 1;
      m += 12;
    }
    var a = Math.floor(y / 100);
    var b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
  }

  function localTimings(city, date) {
    var p = cityParts(city, date);
    var rad = Math.PI / 180;
    var jd = julianDate(p.y, p.m, p.d) - city.lon / (15 * 24);
    var D = jd - 2451545.0;
    var g = (357.529 + 0.98560028 * D) % 360;
    var q = (280.459 + 0.98564736 * D) % 360;
    var L = (q + 1.915 * Math.sin(g * rad) + 0.02 * Math.sin(2 * g * rad)) * rad;
    var e = (23.439 - 0.00000036 * D) * rad;
    var decl = Math.asin(Math.sin(e) * Math.sin(L));
    var ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / rad / 15;
    ra = ((ra % 24) + 24) % 24;
    var eqt = q / 15 - ra;
    if (eqt > 12) eqt -= 24;
    if (eqt < -12) eqt += 24;
    var dhuhr = 12 + city.tz - city.lon / 15 - eqt;
    var latRad = city.lat * rad;
    function hourAngle(altDeg) {
      var cosH = (Math.sin(altDeg * rad) - Math.sin(latRad) * Math.sin(decl)) /
        (Math.cos(latRad) * Math.cos(decl));
      cosH = Math.min(1, Math.max(-1, cosH));
      return Math.acos(cosH) / rad / 15;
    }
    var method = currentMethod();
    var fajr = dhuhr - hourAngle(-method.fajr);
    var isha = dhuhr + hourAngle(-method.isha);
    var sunrise = dhuhr - hourAngle(0.833);
    var maghrib = dhuhr + hourAngle(0.833);
    var declDeg = decl / rad;
    var asrAlt = Math.atan(1 / (1 + Math.tan(Math.abs(city.lat - declDeg) * rad))) / rad;
    var asr = dhuhr + hourAngle(asrAlt);
    var base = Date.UTC(p.y, p.m - 1, p.d);
    function toTs(hours) {
      return base + Math.round(hours * 60) * 60000 - city.tz * 3600000;
    }
    void sunrise;
    return {
      Fajr: toTs(fajr),
      Dhuhr: toTs(dhuhr),
      Asr: toTs(asr),
      Maghrib: toTs(maghrib),
      Isha: toTs(isha)
    };
  }

  function fetchAladhan(city, date) {
    var p = cityParts(city, date);
    var dd = pad2(p.d) + '-' + pad2(p.m) + '-' + p.y;
    var url = 'https://api.aladhan.com/v1/timings/' + dd +
      '?latitude=' + city.lat + '&longitude=' + city.lon + '&method=' + currentMethod().id;
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 8000);
    return fetch(url, { signal: controller.signal })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        return res.json();
      })
      .then(function (json) {
        var timings = json && json.data && json.data.timings;
        if (!timings) throw new Error('no timings');
        var out = {};
        for (var i = 0; i < PRAYERS.length; i++) {
          var raw = timings[PRAYERS[i].key];
          var match = raw && String(raw).match(/(\d{1,2}):(\d{2})/);
          if (!match) return null;
          out[PRAYERS[i].key] = cityTimestamp(city, p.y, p.m, p.d, Number(match[1]), Number(match[2]));
        }
        return out;
      })
      .catch(function () {
        return null;
      })
      .then(function (result) {
        clearTimeout(timer);
        return result;
      });
  }

  function readTimingCache(city, date) {
    var key = 'prayer.' + city.id + '.' + state.method + '.' + cityDayKey(city, date);
    var saved = storeGet(key, null);
    if (!saved || typeof saved !== 'object') return null;
    for (var i = 0; i < PRAYERS.length; i++) {
      if (typeof saved[PRAYERS[i].key] !== 'number') return null;
    }
    return saved;
  }

  function writeTimingCache(city, date, timings) {
    storeSet('prayer.' + city.id + '.' + state.method + '.' + cityDayKey(city, date), timings);
  }

  function loadSchedule() {
    var city = currentCity();
    var now = new Date();
    var days = [];
    for (var offset = -1; offset <= 2; offset++) {
      days.push(new Date(now.getTime() + offset * 86400000));
    }
    var all = [];
    var chain = Promise.resolve();
    days.forEach(function (day) {
      chain = chain.then(function () {
        var cached = readTimingCache(city, day);
        if (cached) {
          appendDay(all, cached);
          return null;
        }
        if (navigator.onLine === false) {
          appendDay(all, localTimings(city, day));
          return null;
        }
        return fetchAladhan(city, day).then(function (fetched) {
          if (fetched) {
            writeTimingCache(city, day, fetched);
            appendDay(all, fetched);
          } else {
            appendDay(all, localTimings(city, day));
          }
        });
      });
    });
    return chain.then(function () {
      all.sort(function (a, b) { return a.date - b.date; });
      state.schedule = all;
      scheduleNotifications();
      scheduleAdhan();
    });
  }

  function appendDay(list, timings) {
    for (var i = 0; i < PRAYERS.length; i++) {
      list.push({
        key: PRAYERS[i].key,
        name: PRAYERS[i].name,
        date: timings[PRAYERS[i].key]
      });
    }
  }

  // MARK: - Hadiths and duas

  function hadithSource(text) {
    if (text.indexOf('один из лучших ваших дней — это пятница') !== -1) {
      return 'Сунан Абу Дауда, 1047 · Сунан Ибн Маджи, 1085';
    }
    return 'Сахих аль-Бухари';
  }

  function dayOfYearMoscow() {
    var d = new Date(Date.now() + 3 * 3600000);
    var start = Date.UTC(d.getUTCFullYear(), 0, 0);
    return Math.floor((d.getTime() - start) / 86400000);
  }

  function hadithOfDay() {
    if (!state.hadiths.length) return '';
    return state.hadiths[dayOfYearMoscow() % state.hadiths.length];
  }

  function getHadithFavs() {
    var favs = storeGet('hadithFavs', []);
    return Array.isArray(favs) ? favs : [];
  }

  function toggleHadithFav(text) {
    var favs = getHadithFavs();
    var index = favs.indexOf(text);
    if (index === -1) favs.push(text);
    else favs.splice(index, 1);
    storeSet('hadithFavs', favs);
    return favs;
  }

  function getDuaFavs() {
    var favs = storeGet('duaFavs', []);
    return Array.isArray(favs) ? favs : [];
  }

  function toggleDuaFav(id) {
    var favs = getDuaFavs();
    var index = favs.indexOf(id);
    if (index === -1) favs.push(id);
    else favs.splice(index, 1);
    storeSet('duaFavs', favs);
    return favs;
  }

  // MARK: - UI helpers

  function toast(message) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { el.hidden = true; }, 1800);
  }

  function shareText(text) {
    if (navigator.share) {
      navigator.share({ text: text }).catch(function (error) {
        if (error && error.name === 'AbortError') return;
        copyText(text);
      });
      return;
    }
    copyText(text);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast('Скопировано');
      }).catch(function () {
        toast('Не удалось скопировать');
      });
      return;
    }
    toast('Не удалось скопировать');
  }

  function copySilent(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      document.execCommand('copy');
      document.body.removeChild(area);
    } catch (e) {}
  }

  function qiblaBearing(city) {
    var rad = Math.PI / 180;
    var lat = state.geo && typeof state.geo.lat === 'number' ? state.geo.lat : city.lat;
    var lon = state.geo && typeof state.geo.lon === 'number' ? state.geo.lon : city.lon;
    var lat1 = lat * rad;
    var lat2 = KAABA.lat * rad;
    var dLon = (KAABA.lon - lon) * rad;
    var y = Math.sin(dLon) * Math.cos(lat2);
    var x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
    return ((Math.atan2(y, x) / rad) + 360) % 360;
  }

  // MARK: - Mosques

  function mosqueKey(mosque) {
    return String(mosque.name || '') + '|' + String(mosque.address || '');
  }

  function customMosques(cityId) {
    var list = storeGet('customMosques_' + cityId, []);
    if (!Array.isArray(list)) return [];
    return list.filter(function (m) { return m && m.name; }).map(function (m) {
      return { name: String(m.name), address: String(m.address || ''), city: String(m.city || '') };
    });
  }

  function saveCustomMosques(cityId, list) {
    storeSet('customMosques_' + cityId, list);
  }

  function allMosques(city) {
    var result = [];
    var seen = {};
    function add(item) {
      if (!item || !item.name) return;
      var key = mosqueKey(item).toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      result.push({
        name: String(item.name),
        address: String(item.address || ''),
        city: String(item.city || '')
      });
    }
    var builtIn = MOSQUES_BY_CITY[city.id] || [];
    for (var i = 0; i < builtIn.length; i++) add(builtIn[i]);
    var sharedList = Array.isArray(state.mosquesShared) ? state.mosquesShared : [];
    for (var s = 0; s < sharedList.length; s++) add(sharedList[s]);
    var custom = customMosques(city.id);
    for (var c = 0; c < custom.length; c++) add(custom[c]);
    result.sort(function (a, b) {
      var ca = (a.city || city.name).toLowerCase();
      var cb = (b.city || city.name).toLowerCase();
      if (ca < cb) return -1;
      if (ca > cb) return 1;
      var na = a.name.toLowerCase();
      var nb = b.name.toLowerCase();
      if (na < nb) return -1;
      if (na > nb) return 1;
      return 0;
    });
    return result;
  }

  function selectedMosque(city, mosques) {
    if (!mosques.length) return null;
    var key = storeGet('mosque_' + city.id, '');
    if (key) {
      for (var i = 0; i < mosques.length; i++) {
        if (mosqueKey(mosques[i]) === key) return mosques[i];
      }
    }
    return mosques[0];
  }

  function refreshMosquesShared() {
    if (state.mosquesFetched || state.mosquesFetching) return Promise.resolve(false);
    state.mosquesFetching = true;
    function attempt(index) {
      if (index >= MOSQUE_API_URLS.length) return Promise.resolve(false);
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 7000);
      return fetch(MOSQUE_API_URLS[index], { signal: controller.signal })
        .then(function (res) {
          if (!res.ok) throw new Error('bad status');
          return res.json();
        })
        .then(function (json) {
          clearTimeout(timer);
          var list = json && Array.isArray(json.mosques) ? json.mosques : null;
          if (!list) throw new Error('no mosques');
          var clean = [];
          for (var i = 0; i < list.length; i++) {
            var item = list[i];
            if (!item || !item.name) continue;
            clean.push({
              name: String(item.name),
              address: String(item.address || ''),
              city: String(item.city || '')
            });
          }
          state.mosquesShared = clean;
          state.mosquesFetched = true;
          storeSet('mosquesShared', clean);
          return true;
        })
        .catch(function () {
          clearTimeout(timer);
          return attempt(index + 1);
        });
    }
    return attempt(0).then(function (result) {
      state.mosquesFetching = false;
      return result;
    });
  }

  function submitMosque(city, name, address) {
    if (String(city).length < 2 || String(name).length < 2) return;
    var payload = JSON.stringify({ city: city, name: name, address: address });
    function attempt(index) {
      if (index >= MOSQUE_API_URLS.length) return;
      fetch(MOSQUE_API_URLS[index], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      }).then(function (res) {
        if (!res.ok) throw new Error('bad status');
      }).catch(function () {
        attempt(index + 1);
      });
    }
    attempt(0);
  }

  // MARK: - Audio

  var audioState = { el: null, urls: [], index: 0, onFail: null, activeKey: '' };

  function pad3(n) {
    return String(n).padStart(3, '0');
  }

  function quranAyahUrls(source) {
    var text = String(source || '');
    if (!/Коран|Аят/i.test(text)) return [];
    var match = text.match(/(\d{1,3})\s*:\s*(\d{1,3})(?:\s*[–\-—]\s*(\d{1,3}))?/);
    if (!match) return [];
    var surah = Number(match[1]);
    var first = Number(match[2]);
    var last = match[3] ? Number(match[3]) : first;
    if (surah < 1 || surah > 114 || first < 1 || first > 286) return [];
    var end = last >= first && last <= 286 ? last : first;
    end = Math.min(end, first + 10);
    var urls = [];
    for (var ayah = first; ayah <= end; ayah++) {
      urls.push('https://everyayah.com/data/Alafasy_128kbps/' + pad3(surah) + pad3(ayah) + '.mp3');
    }
    return urls;
  }

  function updateAudioButtons() {
    var buttons = document.querySelectorAll('[data-listen]');
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute('data-listen') === audioState.activeKey;
      var label = buttons[i].querySelector('span');
      if (label) label.textContent = active ? 'Стоп' : 'Слушать';
      var icon = buttons[i].querySelector('svg');
      if (icon) icon.outerHTML = active ? ICONS.stop : ICONS.play;
      buttons[i].classList.toggle('active', active);
    }
  }

  function stopAudio() {
    if (audioState.el) {
      try {
        audioState.el.pause();
      } catch (e) {}
      audioState.el.onended = null;
      audioState.el.onerror = null;
      audioState.el = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    audioState.activeKey = '';
    audioState.urls = [];
    audioState.index = 0;
    audioState.onFail = null;
    updateAudioButtons();
  }

  function playNextAudio() {
    var urls = audioState.urls;
    if (!audioState.activeKey || audioState.index >= urls.length) {
      stopAudio();
      return;
    }
    var attemptIndex = audioState.index;
    var audio = new Audio(urls[attemptIndex]);
    audioState.el = audio;
    audio.onended = function () {
      if (audioState.el !== audio) return;
      audioState.index += 1;
      playNextAudio();
    };
    function failed() {
      if (audioState.el !== audio) return;
      var callback = audioState.onFail;
      stopAudio();
      if (callback && attemptIndex === 0) callback();
    }
    audio.onerror = failed;
    audio.play().catch(failed);
  }

  function playAudioQueue(key, urls, onFail) {
    stopAudio();
    audioState.activeKey = key;
    audioState.urls = urls;
    audioState.index = 0;
    audioState.onFail = onFail;
    updateAudioButtons();
    playNextAudio();
  }

  function speakText(key, text) {
    if (!('speechSynthesis' in window) || !text) {
      stopAudio();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ru-RU';
      utterance.rate = 0.93;
      utterance.pitch = 0.9;
      var voices = window.speechSynthesis.getVoices() || [];
      var voice = null;
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('ru') === 0) {
          if (/yuri|dmitr|pavel|maxim|mуж|male/i.test(voices[i].name || '')) {
            voice = voices[i];
            break;
          }
          if (!voice) voice = voices[i];
        }
      }
      if (voice) utterance.voice = voice;
      utterance.onend = function () {
        if (audioState.activeKey === key) stopAudio();
      };
      utterance.onerror = function () {
        if (audioState.activeKey === key) stopAudio();
      };
      audioState.activeKey = key;
      updateAudioButtons();
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      stopAudio();
    }
  }

  function findDua(id) {
    for (var i = 0; i < state.duas.length; i++) {
      if (state.duas[i] && state.duas[i].id === id) return state.duas[i];
    }
    return null;
  }

  function listenButton(key) {
    return '<button type="button" class="btn small" data-listen="' + esc(key) + '">' + ICONS.play + '<span>Слушать</span></button>';
  }

  function bindListenButtons(container) {
    if (!container) return;
    var buttons = container.querySelectorAll('[data-listen]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (event) {
        handleListenClick(event.currentTarget.getAttribute('data-listen'));
      });
    }
    updateAudioButtons();
  }

  function handleListenClick(key) {
    if (audioState.activeKey === key) {
      stopAudio();
      return;
    }
    stopAudio();
    if (key.indexOf('ayat:') === 0) {
      var featured = findQuranAyah(key);
      if (!featured) return;
      var ayatUrls = [];
      if (featured.localAudio) {
        ayatUrls.push(featured.localAudio);
      } else {
        ayatUrls.push('https://everyayah.com/data/Alafasy_128kbps/' +
          ('00' + featured.sura).slice(-3) + ('00' + featured.ayah).slice(-3) + '.mp3');
      }
      playAudioQueue(key, ayatUrls, function () {
        speakText(key, featured.translation);
      });
      return;
    }
    if (key.indexOf('dua:') === 0) {
      var dua = findDua(key.slice(4));
      if (!dua) return;
      var text = dua.translation || dua.transcription || '';
      var urls = [];
      if (dua.audio) urls.push(dua.audio);
      urls = urls.concat(quranAyahUrls(dua.source));
      if (urls.length) {
        playAudioQueue(key, urls, function () { speakText(key, text); });
      } else {
        speakText(key, text);
      }
      return;
    }
    if (key.indexOf('hadith:') === 0) {
      var index = Number(key.slice(7));
      var hadith = state.hadiths[index];
      if (!hadith) return;
      var extra = state.extras[index];
      var source = (extra ? extra.note + ' ' : '') + hadithSource(hadith);
      var spoken = hadith + (extra ? ' ' + extra.transcription : '');
      var ayahUrls = quranAyahUrls(source);
      if (ayahUrls.length) {
        playAudioQueue(key, ayahUrls, function () { speakText(key, spoken); });
      } else {
        speakText(key, spoken);
      }
    }
  }

  // MARK: - Story cards

  function loadLogoImage() {
    if (loadLogoImage.cache) return Promise.resolve(loadLogoImage.cache);
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        loadLogoImage.cache = img;
        resolve(img);
      };
      img.onerror = function () { resolve(null); };
      img.src = 'assets/logo.png';
    });
  }

  function canvasRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [];
    var line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function createStoryCanvas(kind, item) {
    return loadLogoImage().then(function (logo) {
      var canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      var ctx = canvas.getContext('2d');
      var gradient = ctx.createLinearGradient(0, 0, 0, 1920);
      gradient.addColorStop(0, '#184a36');
      gradient.addColorStop(1, '#051510');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 1080, 1920);

      // Лёгкий шум поверх градиента — иначе на видео градиент идёт полосками
      try {
        var noiseCanvas = document.createElement('canvas');
        noiseCanvas.width = 540;
        noiseCanvas.height = 960;
        var noiseCtx = noiseCanvas.getContext('2d');
        var noiseData = noiseCtx.createImageData(540, 960);
        var nd = noiseData.data;
        for (var ni = 0; ni < nd.length; ni += 4) {
          var nv = 128 + Math.floor(Math.random() * 97) - 48;
          nd[ni] = nv;
          nd[ni + 1] = nv;
          nd[ni + 2] = nv;
          nd[ni + 3] = 14;
        }
        noiseCtx.putImageData(noiseData, 0, 0);
        ctx.drawImage(noiseCanvas, 0, 0, 1080, 1920);
      } catch (e) {}

      ctx.strokeStyle = 'rgba(233,195,117,0.35)';
      ctx.lineWidth = 3;
      canvasRoundRect(ctx, 46, 46, 988, 1828, 44);
      ctx.stroke();

      if (logo) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(540, 240, 96, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(logo, 444, 144, 192, 192);
        ctx.restore();
        ctx.strokeStyle = 'rgba(233,195,117,0.6)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(540, 240, 96, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(233,195,117,0.85)';
      ctx.font = '600 24px -apple-system, "SF Pro Text", Arial, sans-serif';
      ctx.fillText('МУСУЛЬМАНСКИЙ ПОМОЩНИК', 540, 392);

      var sans = '-apple-system, "SF Pro Text", Arial, sans-serif';
      var arabicFont = '"Geeza Pro", "Noto Naskh Arabic", serif';
      var maxWidth = 860;
      var top = 450;
      var bottom = 1720;

      function buildBlocks(scale) {
        var list = [];
        if (kind === 'dua') {
          if (item.arabic) list.push({ text: item.arabic, font: '600 ' + Math.round(50 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(84 * scale), gap: 0, rtl: true });
          if (item.transcription) list.push({ text: item.transcription, font: 'italic 500 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(44 * scale), gap: Math.round(22 * scale) });
          if (item.translation) list.push({ text: item.translation, font: '500 ' + Math.round(38 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(56 * scale), gap: Math.round(22 * scale) });
          if (item.source) list.push({ text: item.source, font: '600 ' + Math.round(28 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(30 * scale) });
        } else if (kind === 'schedule') {
          var sp = cityParts(item.city, new Date(item.now));
          list.push({ text: 'РАСПИСАНИЕ НАМАЗА', font: '700 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: 0, rtl: false });
          list.push({ text: item.city.name, font: '700 ' + Math.round(64 * scale) + 'px ' + sans, color: '#ffffff', lineHeight: Math.round(84 * scale), gap: Math.round(12 * scale), rtl: false });
          list.push({ text: sp.d + ' ' + MONTHS_RU[sp.m - 1] + ' ' + sp.y, font: '500 ' + Math.round(32 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(46 * scale), gap: Math.round(34 * scale), rtl: false });
          for (var si = 0; si < item.items.length; si++) {
            var row = item.items[si];
            var isNext = row.date > item.now && (si === 0 || item.items[si - 1].date <= item.now);
            list.push({
              text: row.name + '  —  ' + cityClock(item.city, row.date),
              font: (isNext ? '700 ' : '600 ') + Math.round(52 * scale) + 'px ' + sans,
              color: isNext ? '#e9c375' : '#f4f1ea',
              lineHeight: Math.round(88 * scale),
              gap: si === 0 ? Math.round(42 * scale) : Math.round(8 * scale),
              rtl: false
            });
          }
        } else if (kind === 'month') {
          var month = monthData(item.city, item.year, item.month);
          list.push({ text: 'РАСПИСАНИЕ НА МЕСЯЦ', font: '700 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: 0, rtl: false });
          list.push({ text: item.city.name, font: '700 ' + Math.round(52 * scale) + 'px ' + sans, color: '#ffffff', lineHeight: Math.round(68 * scale), gap: Math.round(10 * scale), rtl: false });
          list.push({ text: month.title, font: '500 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: Math.round(10 * scale), rtl: false });
          var widths = [4, 7, 7, 6, 8, 5];
          var tableFont = '600 ' + Math.round(30 * scale) + 'px Menlo, "SF Mono", "Courier New", monospace';
          var headLine = centerPad('День', widths[0]);
          for (var hi = 0; hi < PRAYERS.length; hi++) {
            headLine += centerPad(PRAYERS[hi].name, widths[hi + 1]);
          }
          list.push({ text: headLine, font: tableFont, color: '#e9c375', lineHeight: Math.round(44 * scale), gap: Math.round(18 * scale), rtl: false });
          list.push({ text: new Array(38).join('─'), font: '400 ' + Math.round(22 * scale) + 'px Menlo, "SF Mono", "Courier New", monospace', color: 'rgba(233,195,117,0.5)', lineHeight: Math.round(24 * scale), gap: Math.round(2 * scale), rtl: false });
          for (var mi = 0; mi < month.days.length; mi++) {
            var md = month.days[mi];
            var line = centerPad((md.day < 10 ? '0' : '') + md.day, widths[0]);
            for (var ti = 0; ti < md.times.length; ti++) {
              line += centerPad(md.times[ti], widths[ti + 1]);
            }
            list.push({
              text: line,
              font: tableFont,
              color: '#f4f1ea',
              lineHeight: Math.round(44 * scale),
              gap: 0,
              rtl: false
            });
          }
        } else {
          var extra = state.extras[item.index];
          if (extra) {
            if (extra.arabic) list.push({ text: extra.arabic, font: '600 ' + Math.round(46 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(78 * scale), gap: 0, rtl: true });
            if (extra.transcription) list.push({ text: extra.transcription, font: 'italic 500 ' + Math.round(28 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: Math.round(18 * scale) });
            list.push({ text: item.text, font: '500 ' + Math.round(40 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(60 * scale), gap: Math.round(22 * scale) });
          } else {
            list.push({ text: item.text, font: '500 ' + Math.round(42 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(64 * scale), gap: 0 });
          }
          list.push({ text: hadithSource(item.text), font: '600 ' + Math.round(28 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(30 * scale) });
        }
        return list;
      }

      function prepare(scale) {
        var blocks = buildBlocks(scale);
        var prepared = [];
        var totalHeight = 0;
        for (var b = 0; b < blocks.length; b++) {
          var block = blocks[b];
          ctx.font = block.font;
          var lines = wrapLines(ctx, block.text, maxWidth);
          prepared.push({ block: block, lines: lines });
          totalHeight += block.gap + lines.length * block.lineHeight;
        }
        return { prepared: prepared, totalHeight: totalHeight };
      }

      var scale = 1;
      var layout = prepare(scale);
      var available = bottom - top;
      while (scale > 0.5 && layout.totalHeight > available) {
        scale -= 0.04;
        layout = prepare(scale);
      }
      var prepared = layout.prepared;
      var totalHeight = layout.totalHeight;
      var isLong = scale < 0.999 || totalHeight > available * 0.82;
      var startY = top + Math.max(0, (bottom - top - totalHeight) / 2);
      var y = startY;
      for (var p = 0; p < prepared.length; p++) {
        var entry = prepared[p];
        var blk = entry.block;
        if (p > 0) y += blk.gap;
        ctx.font = blk.font;
        ctx.fillStyle = blk.color;
        ctx.direction = blk.rtl ? 'rtl' : 'ltr';
        for (var l = 0; l < entry.lines.length; l++) {
          ctx.fillText(entry.lines[l], 540, y + blk.lineHeight / 2);
          y += blk.lineHeight;
        }
        ctx.direction = 'ltr';
      }

      ctx.fillStyle = 'rgba(233,195,117,0.9)';
      ctx.font = '700 30px -apple-system, "SF Pro Text", Arial, sans-serif';
      ctx.fillText('@yahya.namaz.app', 540, 1782);
      if (!isLong) {
        ctx.fillStyle = 'rgba(244,241,234,0.55)';
        ctx.font = '500 22px -apple-system, "SF Pro Text", Arial, sans-serif';
        ctx.fillText('Яхья · намаз, кибла, дуа', 540, 1822);
      }
      return canvas;
    });
  }

  function saveStory(canvas) {
    try {
      var link = document.createElement('a');
      link.download = 'yahya-story.png';
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast('Картинка готова — сохраните или выложите в сторис');
    } catch (e) {
      toast('Не удалось сохранить картинку');
    }
  }

  var INSTAGRAM_URL = 'https://instagram.com/yahya.namaz.app';
  var SHARE_CAPTION = 'Яхья — мусульманский помощник: намаз, кибла, хадисы, дуа и тасбих\n@yahya.namaz.app';

  function videoShareCaption(item) {
    var parts = [];
    if (item && item.translation) parts.push(item.translation);
    parts.push('Яхья — мусульманский помощник: намаз, кибла, хадисы, дуа и тасбих');
    parts.push('@yahya.namaz.app');
    return parts.join('\n\n');
  }

  function storyAudioUrl(item) {
    if (!item) return '';
    if (item.audio) return item.audio;
    if (item.localAudio) return item.localAudio;
    if (item.sura && item.ayah) {
      return 'https://everyayah.com/data/Alafasy_128kbps/' + pad3(item.sura) + pad3(item.ayah) + '.mp3';
    }
    var urls = quranAyahUrls(item.source);
    return urls.length ? urls[0] : '';
  }

  function sendStory(canvas, blob) {
    var file = null;
    if (blob && typeof File !== 'undefined') {
      try {
        file = new File([blob], 'yahya-story.png', { type: 'image/png' });
      } catch (e) {
        file = null;
      }
    }
    if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], text: SHARE_CAPTION }).catch(function (error) {
        if (error && error.name === 'AbortError') return;
        saveStory(canvas);
      });
      return;
    }
    saveStory(canvas);
  }

  function shareStoryPhoto(kind, item) {
    createStoryCanvas(kind, item).then(function (canvas) {
      if (!canvas) {
        toast('Не удалось создать картинку');
        return;
      }
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          sendStory(canvas, blob);
        }, 'image/png');
      } else {
        sendStory(canvas, null);
      }
    });
  }

  function saveVideo(blob) {
    try {
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.download = 'yahya-dua.mp4';
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('Видео готово — сохраните или отправьте в сторис');
    } catch (e) {
      toast('Не удалось сохранить видео');
    }
  }

  function sendStoryVideo(blob, caption) {
    openVideoPreview(blob, caption);
  }

  function closeVideoPreview() {
    var overlay = document.getElementById('videoPreview');
    if (!overlay) return;
    var videoEl = document.getElementById('videoPreviewEl');
    if (videoEl && videoEl.src) {
      try { URL.revokeObjectURL(videoEl.src); } catch (e) {}
    }
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
  }

  function openVideoPreview(blob, caption) {
    closeVideoPreview();
    var shareCaption = caption || SHARE_CAPTION;
    var url = URL.createObjectURL(blob);
    var overlay = document.createElement('div');
    overlay.className = 'progress-backdrop';
    overlay.id = 'videoPreview';
    overlay.innerHTML =
      '<div class="progress-card video-preview-card">' +
        '<video id="videoPreviewEl" class="video-preview-el" controls playsinline preload="metadata"></video>' +
        '<div class="progress-sub">Видео готово. Описание для Reels скопируется при нажатии «Поделиться» — вставьте его в поле описания.</div>' +
        '<div class="video-caption" id="videoCaptionText"></div>' +
        '<button type="button" class="btn gold" id="videoShareBtn">Поделиться</button>' +
        '<button type="button" class="btn" id="videoCopyBtn">Скопировать описание</button>' +
        '<button type="button" class="btn" id="videoSaveBtn">Сохранить</button>' +
        '<button type="button" class="btn" id="videoCloseBtn">Закрыть</button>' +
      '</div>';
    document.body.appendChild(overlay);
    var videoEl = document.getElementById('videoPreviewEl');
    if (videoEl) videoEl.src = url;
    var captionEl = document.getElementById('videoCaptionText');
    if (captionEl) captionEl.textContent = shareCaption;
    var copyBtn = document.getElementById('videoCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copySilent(shareCaption);
        toast('Описание скопировано — вставьте в Reels');
      });
    }
    var shareBtn = document.getElementById('videoShareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        copySilent(shareCaption);
        var file = null;
        if (typeof File !== 'undefined') {
          try {
            file = new File([blob], 'yahya-dua.mp4', { type: blob.type || 'video/mp4' });
          } catch (e) {
            file = null;
          }
        }
        if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: shareCaption }).then(function () {
            closeVideoPreview();
          }).catch(function (error) {
            if (error && error.name === 'AbortError') return;
            saveVideo(blob);
          });
          return;
        }
        saveVideo(blob);
      });
    }
    var saveBtn = document.getElementById('videoSaveBtn');
    if (saveBtn) saveBtn.addEventListener('click', function () { saveVideo(blob); });
    var closeBtn = document.getElementById('videoCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeVideoPreview);
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) closeVideoPreview();
    });
  }

  function showVideoProgress(text) {
    hideVideoProgress();
    var overlay = document.createElement('div');
    overlay.className = 'progress-backdrop';
    overlay.id = 'videoProgress';
    overlay.innerHTML =
      '<div class="progress-card">' +
        '<div class="progress-spinner"></div>' +
        '<div class="progress-text" id="videoProgressText"></div>' +
        '<div class="progress-sub">Так видео будет с озвучкой и логотипом</div>' +
      '</div>';
    document.body.appendChild(overlay);
    setVideoProgressText(text || 'Создаём видео с озвучкой…');
  }

  function setVideoProgressText(text) {
    var el = document.getElementById('videoProgressText');
    if (el) el.textContent = text;
  }

  function hideVideoProgress() {
    var el = document.getElementById('videoProgress');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function supportsWebCodecsVideo() {
    return typeof VideoEncoder !== 'undefined'
      && typeof AudioEncoder !== 'undefined'
      && typeof VideoFrame !== 'undefined'
      && typeof AudioData !== 'undefined'
      && typeof window.Mp4Muxer !== 'undefined'
      && !!window.Mp4Muxer.Muxer
      && !!window.Mp4Muxer.ArrayBufferTarget;
  }

  function audioDescriptionBytes(description) {
    if (!description) return null;
    var bytes;
    try {
      bytes = description instanceof Uint8Array ? description : new Uint8Array(description);
    } catch (e) {
      return null;
    }
    if (bytes.length === 2) return bytes;
    for (var i = 0; i < bytes.length - 5; i++) {
      if (bytes[i] === 0x05 && bytes[i + 1] === 0x80 && bytes[i + 2] === 0x80 && bytes[i + 3] === 0x80) {
        var len = bytes[i + 4];
        if (len > 0 && i + 5 + len <= bytes.length) {
          return bytes.slice(i + 5, i + 5 + len);
        }
      }
    }
    return null;
  }

  function encodeStoryVideo(canvas, audioBuffer) {
    return new Promise(function (resolve, reject) {
      if (!supportsWebCodecsVideo()) {
        reject(new Error('no-webcodecs'));
        return;
      }
      var width = canvas.width;
      var height = canvas.height;
      var fps = 10;
      var duration = Math.max(1, Math.min(audioBuffer.duration, 45));
      var frameCount = Math.max(1, Math.ceil(duration * fps));
      var sampleRate = audioBuffer.sampleRate;
      var target = new window.Mp4Muxer.ArrayBufferTarget();
      var muxer = new window.Mp4Muxer.Muxer({
        target: target,
        video: { codec: 'avc', width: width, height: height },
        audio: { codec: 'aac', numberOfChannels: 1, sampleRate: sampleRate },
        fastStart: 'in-memory'
      });
      var failure = null;
      var videoEncoder = new VideoEncoder({
        output: function (chunk, meta) {
          try { muxer.addVideoChunk(chunk, meta); } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      var audioEncoder = new AudioEncoder({
        output: function (chunk, meta) {
          try {
            var outMeta;
            if (meta && meta.decoderConfig) {
              outMeta = {};
              for (var mk in meta) outMeta[mk] = meta[mk];
              var asc = audioDescriptionBytes(meta.decoderConfig.description);
              if (asc) {
                var cfg = {};
                for (var ck in meta.decoderConfig) cfg[ck] = meta.decoderConfig[ck];
                cfg.description = asc;
                outMeta.decoderConfig = cfg;
              } else {
                delete outMeta.decoderConfig;
              }
            }
            muxer.addAudioChunk(chunk, outMeta);
          } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      try {
        videoEncoder.configure({
          codec: 'avc1.640028',
          width: width,
          height: height,
          bitrate: 12000000,
          framerate: fps,
          latencyMode: 'quality',
          avc: { format: 'avc' }
        });
        audioEncoder.configure({
          codec: 'mp4a.40.2',
          sampleRate: sampleRate,
          numberOfChannels: 1,
          bitrate: 128000
        });
      } catch (e) {
        reject(e);
        return;
      }
      var pcm = audioBuffer.getChannelData(0);
      var totalSamples = Math.min(pcm.length, Math.round(duration * sampleRate));
      var chunkSize = 24000;
      (async function () {
        try {
          for (var offset = 0; offset < totalSamples; offset += chunkSize) {
            if (failure) throw failure;
            var size = Math.min(chunkSize, totalSamples - offset);
            var data = new Float32Array(size);
            data.set(pcm.subarray(offset, offset + size));
            var audioData = new AudioData({
              format: 'f32-planar',
              sampleRate: sampleRate,
              numberOfFrames: size,
              numberOfChannels: 1,
              timestamp: Math.round(offset * 1000000 / sampleRate),
              data: data
            });
            audioEncoder.encode(audioData);
            audioData.close();
          }
          var keyEvery = fps * 2;
          for (var i = 0; i < frameCount; i++) {
            if (failure) throw failure;
            var frame = new VideoFrame(canvas, {
              timestamp: Math.round(i * 1000000 / fps),
              duration: Math.round(1000000 / fps)
            });
            videoEncoder.encode(frame, { keyFrame: i === 0 || i % keyEvery === 0 });
            frame.close();
            if (videoEncoder.encodeQueueSize > 6) {
              await new Promise(function (r) { setTimeout(r, 10); });
            }
          }
          await videoEncoder.flush();
          await audioEncoder.flush();
          if (failure) throw failure;
          muxer.finalize();
          resolve(new Blob([target.buffer], { type: 'video/mp4' }));
        } catch (e) {
          try { videoEncoder.close(); } catch (e2) {}
          try { audioEncoder.close(); } catch (e2) {}
          reject(e);
        }
      })();
    });
  }

  function recordStoryVideo(canvas, audioUrl, audioCtx, onProgress) {
    return new Promise(function (resolve, reject) {
      if (!audioUrl) {
        reject(new Error('unsupported'));
        return;
      }
      if (!supportsWebCodecsVideo() && (!canvas.captureStream || typeof MediaRecorder === 'undefined')) {
        reject(new Error('unsupported'));
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      var ctx = audioCtx || new AC();
      if (ctx.state === 'suspended') ctx.resume();
      fetch(audioUrl).then(function (response) {
        if (!response.ok) throw new Error('audio');
        return response.arrayBuffer();
      }).then(function (buffer) {
        return new Promise(function (res, rej) {
          ctx.decodeAudioData(buffer, res, rej);
        });
      }).then(function (audioBuffer) {
        var duration = Math.max(1, Math.min(audioBuffer.duration, 45));
        if (onProgress) onProgress(duration);
        if (supportsWebCodecsVideo()) {
          encodeStoryVideo(canvas, audioBuffer).then(function (blob) {
            try { ctx.close(); } catch (e) {}
            resolve(blob);
          }).catch(function () {
            startRecording(audioBuffer, duration);
          });
          return;
        }
        startRecording(audioBuffer, duration);

        function startRecording(buffer, seconds) {
          if (!canvas.captureStream || typeof MediaRecorder === 'undefined') {
            reject(new Error('unsupported'));
            return;
          }
          var stream = canvas.captureStream(30);
          var destination = ctx.createMediaStreamDestination();
          var source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(destination);
          var audioTracks = destination.stream.getAudioTracks();
          for (var a = 0; a < audioTracks.length; a++) stream.addTrack(audioTracks[a]);
          var types = [
            'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
            'video/mp4',
            'video/webm;codecs=vp9,opus',
            'video/webm;codecs=vp8,opus',
            'video/webm'
          ];
          var mime = '';
          for (var i = 0; i < types.length; i++) {
            try {
              if (MediaRecorder.isTypeSupported(types[i])) { mime = types[i]; break; }
            } catch (e) {}
          }
          if (!mime) { reject(new Error('mime')); return; }
          var recorder = new MediaRecorder(stream, {
            mimeType: mime,
            videoBitsPerSecond: 8000000,
            audioBitsPerSecond: 128000
          });
          var chunks = [];
          var timer = null;
          var refresh = null;
          var finish = function (error) {
            if (timer) clearTimeout(timer);
            if (refresh) clearInterval(refresh);
            try { source.stop(); } catch (e) {}
            var tracks = stream.getTracks();
            for (var t = 0; t < tracks.length; t++) { try { tracks[t].stop(); } catch (e) {} }
            try { ctx.close(); } catch (e) {}
            if (error) { reject(error); return; }
            resolve(new Blob(chunks, { type: mime.split(';')[0] || 'video/mp4' }));
          };
          recorder.ondataavailable = function (event) {
            if (event.data && event.data.size) chunks.push(event.data);
          };
          recorder.onerror = function () { finish(new Error('record')); };
          recorder.onstop = function () { finish(null); };
          refresh = setInterval(function () {
            var c = canvas.getContext('2d');
            c.fillStyle = 'rgba(233,195,117,0.9)';
            c.font = '700 30px -apple-system, "SF Pro Text", Arial, sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('@yahya.namaz.app', 540, 1782);
          }, 100);
          recorder.start(250);
          source.start();
          timer = setTimeout(function () {
            try {
              if (recorder.state !== 'inactive') recorder.stop();
            } catch (e) {
              finish(e);
            }
          }, Math.round(seconds * 1000) + 250);
        }
      }).catch(function (error) { reject(error); });
    });
  }

  function shareStoryVideo(item) {
    var audioUrl = storyAudioUrl(item);
    if (!audioUrl) {
      toast('У этого дуа нет озвучки — поделимся фото');
      shareStoryPhoto('dua', item);
      return;
    }
    var audioCtx = null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {
      audioCtx = null;
    }
    showVideoProgress('Создаём видео с озвучкой…');
    var safety = setTimeout(function () {
      hideVideoProgress();
      toast('Видео не получилось — попробуйте ещё раз');
    }, 60000);
    createStoryCanvas('dua', item).then(function (canvas) {
      if (!canvas) {
        clearTimeout(safety);
        hideVideoProgress();
        toast('Не удалось создать картинку');
        return;
      }
      var countdown = null;
      return recordStoryVideo(canvas, audioUrl, audioCtx, function (duration) {
        var left = Math.ceil(duration);
        setVideoProgressText('Создаём видео с озвучкой… ' + left + ' с');
        countdown = setInterval(function () {
          left -= 1;
          if (left > 0) {
            setVideoProgressText('Создаём видео с озвучкой… ' + left + ' с');
          } else {
            setVideoProgressText('Почти готово…');
            if (countdown) {
              clearInterval(countdown);
              countdown = null;
            }
          }
        }, 1000);
      }).then(function (blob) {
        if (countdown) clearInterval(countdown);
        clearTimeout(safety);
        hideVideoProgress();
        sendStoryVideo(blob, videoShareCaption(item));
      }, function (error) {
        if (countdown) clearInterval(countdown);
        clearTimeout(safety);
        hideVideoProgress();
        throw error;
      });
    }).catch(function () {
      clearTimeout(safety);
      hideVideoProgress();
      toast('Видео не получилось — поделимся фото');
      shareStoryPhoto('dua', item);
    });
  }

  function closeShareSheet() {
    var sheet = document.getElementById('shareSheet');
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
  }

  function openShareSheet(kind, item) {
    closeShareSheet();
    var audioUrl = kind === 'dua' ? storyAudioUrl(item) : '';
    var isQuran = /^Коран/i.test(String(item.source || ''));
    var title = kind === 'hadith' ? 'Поделиться хадисом' : (isQuran ? 'Поделиться аятом' : 'Поделиться дуа');
    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.id = 'shareSheet';
    backdrop.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + title + '">' +
        '<div class="sheet-head"><h2>' + title + '</h2>' +
          '<button type="button" class="icon-btn" id="closeShareSheet" aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<p class="hint">Логотип Яхья будет на карточке.</p>' +
          '<button type="button" class="btn gold" id="shareCommunityBtn">В сообщество</button>' +
          '<button type="button" class="btn" id="sharePhotoBtn">Фото с логотипом</button>' +
          (audioUrl ? '<button type="button" class="btn" id="shareVideoBtn">Видео с озвучкой</button>' : '') +
          '<button type="button" class="btn" id="shareCancelBtn">Отмена</button>' +
          '<p class="hint">В сообществе откроется новая запись с готовой карточкой — останется проверить текст и нажать «Опубликовать».</p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeShareSheet();
    });
    var closeBtn = document.getElementById('closeShareSheet');
    if (closeBtn) closeBtn.addEventListener('click', closeShareSheet);
    var communityBtn = document.getElementById('shareCommunityBtn');
    if (communityBtn) {
      communityBtn.addEventListener('click', function () {
        closeShareSheet();
        shareToCommunity(kind, item);
      });
    }
    var photoBtn = document.getElementById('sharePhotoBtn');
    if (photoBtn) {
      photoBtn.addEventListener('click', function () {
        closeShareSheet();
        shareStoryPhoto(kind, item);
      });
    }
    var videoBtn = document.getElementById('shareVideoBtn');
    if (videoBtn) {
      videoBtn.addEventListener('click', function () {
        closeShareSheet();
        shareStoryVideo(item);
      });
    }
    var cancelBtn = document.getElementById('shareCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeShareSheet);
  }

  function shareStory(kind, item) {
    if (kind === 'dua' || kind === 'hadith') {
      openShareSheet(kind, item);
      return;
    }
    shareStoryPhoto(kind, item);
  }

  // MARK: - Публикация в сообщество

  var SHARE_DB = 'yahya-share';
  var SHARE_STORE = 'pending';
  var SHARE_FALLBACK_KEY = 'yahyaCommunityShare';

  function openShareDb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error('no-idb')); return; }
      var req;
      try { req = window.indexedDB.open(SHARE_DB, 1); } catch (e) { reject(e); return; }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (db.objectStoreNames && !db.objectStoreNames.contains(SHARE_STORE)) db.createObjectStore(SHARE_STORE);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error('idb')); };
    });
  }

  function savePendingCommunity(record) {
    return openShareDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(SHARE_STORE, 'readwrite');
        tx.objectStore(SHARE_STORE).put(record, 'community');
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error || new Error('tx')); };
        tx.onabort = function () { db.close(); reject(tx.error || new Error('abort')); };
      });
    });
  }

  function communityShareText(kind, item) {
    if (kind === 'hadith') {
      return String(item.text || '') + '\n\n' + hadithSource(item.text);
    }
    var parts = [];
    if (item.translation) parts.push(item.translation);
    if (item.source) parts.push(item.source);
    return parts.join('\n\n');
  }

  function createCommunityCanvas(kind, item) {
    return loadLogoImage().then(function (logo) {
      var size = 1080;
      var canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext('2d');
      var gradient = ctx.createLinearGradient(0, 0, 0, size);
      gradient.addColorStop(0, '#184a36');
      gradient.addColorStop(1, '#051510');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      ctx.strokeStyle = 'rgba(233,195,117,0.35)';
      ctx.lineWidth = 3;
      canvasRoundRect(ctx, 30, 30, size - 60, size - 60, 40);
      ctx.stroke();

      if (logo) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(540, 132, 58, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(logo, 482, 74, 116, 116);
        ctx.restore();
        ctx.strokeStyle = 'rgba(233,195,117,0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(540, 132, 58, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(233,195,117,0.85)';
      ctx.font = '600 22px -apple-system, "SF Pro Text", Arial, sans-serif';
      var eyebrow = kind === 'hadith' ? 'ХАДИС' : (/^Коран/i.test(String(item.source || '')) ? 'АЯТ ИЗ КОРАНА' : 'ДУА');
      ctx.fillText(eyebrow, 540, 232);

      var sans = '-apple-system, "SF Pro Text", Arial, sans-serif';
      var arabicFont = '"Geeza Pro", "Noto Naskh Arabic", serif';
      var maxWidth = 880;
      var top = 296;
      var bottom = 928;

      function buildBlocks(scale) {
        var list = [];
        if (kind === 'hadith') {
          var extra = state.extras[item.index];
          if (extra) {
            if (extra.arabic) list.push({ text: extra.arabic, font: '600 ' + Math.round(44 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(74 * scale), gap: 0, rtl: true });
            if (extra.transcription) list.push({ text: extra.transcription, font: 'italic 500 ' + Math.round(26 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(16 * scale) });
            list.push({ text: item.text, font: '500 ' + Math.round(37 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(55 * scale), gap: Math.round(20 * scale) });
          } else {
            list.push({ text: item.text, font: '500 ' + Math.round(40 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(60 * scale), gap: 0 });
          }
          list.push({ text: hadithSource(item.text), font: '600 ' + Math.round(26 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(38 * scale), gap: Math.round(26 * scale) });
        } else {
          if (item.arabic) list.push({ text: item.arabic, font: '600 ' + Math.round(46 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(78 * scale), gap: 0, rtl: true });
          if (item.transcription) list.push({ text: item.transcription, font: 'italic 500 ' + Math.round(27 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(18 * scale) });
          if (item.translation) list.push({ text: item.translation, font: '500 ' + Math.round(36 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(52 * scale), gap: Math.round(20 * scale) });
          if (item.source) list.push({ text: item.source, font: '600 ' + Math.round(26 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(38 * scale), gap: Math.round(26 * scale) });
        }
        return list;
      }

      function prepare(scale) {
        var blocks = buildBlocks(scale);
        var prepared = [];
        var totalHeight = 0;
        for (var b = 0; b < blocks.length; b++) {
          var block = blocks[b];
          ctx.font = block.font;
          var lines = wrapLines(ctx, block.text, maxWidth);
          prepared.push({ block: block, lines: lines });
          totalHeight += block.gap + lines.length * block.lineHeight;
        }
        return { prepared: prepared, totalHeight: totalHeight };
      }

      var scale = 1;
      var layout = prepare(scale);
      var available = bottom - top;
      while (scale > 0.45 && layout.totalHeight > available) {
        scale -= 0.04;
        layout = prepare(scale);
      }
      var prepared = layout.prepared;
      var totalHeight = layout.totalHeight;
      var y = top + Math.max(0, (available - totalHeight) / 2);
      for (var p = 0; p < prepared.length; p++) {
        var entry = prepared[p];
        var blk = entry.block;
        if (p > 0) y += blk.gap;
        ctx.font = blk.font;
        ctx.fillStyle = blk.color;
        ctx.direction = blk.rtl ? 'rtl' : 'ltr';
        for (var l = 0; l < entry.lines.length; l++) {
          ctx.fillText(entry.lines[l], 540, y + blk.lineHeight / 2);
          y += blk.lineHeight;
        }
        ctx.direction = 'ltr';
      }

      ctx.fillStyle = 'rgba(233,195,117,0.9)';
      ctx.font = '700 28px -apple-system, "SF Pro Text", Arial, sans-serif';
      ctx.fillText('@yahya.namaz.app', 540, 994);
      return canvas;
    });
  }

  function shareToCommunity(kind, item) {
    toast('Готовим карточку для сообщества…');
    var text = communityShareText(kind, item);
    var record = { text: text, image: null, ts: Date.now() };
    try { localStorage.removeItem(SHARE_FALLBACK_KEY); } catch (e) {}
    var cardPromise = new Promise(function (resolve) {
      createCommunityCanvas(kind, item).then(function (canvas) {
        if (!canvas || !canvas.toBlob) { resolve(null); return; }
        canvas.toBlob(function (blob) { resolve(blob || null); }, 'image/jpeg', 0.92);
      }).catch(function () { resolve(null); });
    });
    cardPromise.then(function (blob) {
      if (blob) record.image = blob;
      return savePendingCommunity(record).catch(function () {
        try {
          localStorage.setItem(SHARE_FALLBACK_KEY, JSON.stringify({ text: text, ts: record.ts }));
        } catch (e) {}
      });
    }).then(function () {
      window.location.href = 'social.html';
    }, function () {
      window.location.href = 'social.html';
    });
  }

  // MARK: - Views

  function render() {
    var city = currentCity();
    var cityLabel = document.getElementById('cityLabel');
    if (cityLabel) cityLabel.textContent = city.name;
    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-tab') === state.tab);
    }
    var settingsButton = document.getElementById('settingsButton');
    if (settingsButton) settingsButton.classList.toggle('active', state.tab === 'settings');
    var favoritesButton = document.getElementById('favoritesButton');
    if (favoritesButton) favoritesButton.classList.toggle('active', state.tab === 'favorites');
    var view = document.getElementById('view');
    if (!view) return;
    if (state.tab === 'settings') renderSettings(view);
    else if (state.tab === 'favorites') renderFavorites(view);
    else if (state.tab === 'help') renderHelp(view);
    else if (state.tab === 'azkar') renderAzkar(view);
    else if (state.tab === 'quran') renderQuran(view);
    else if (state.tab === 'month') renderMonth(view);
    else if (state.tab === 'prayer') renderPrayer(view);
    else if (state.tab === 'qibla') renderQibla(view);
    else if (state.tab === 'hadiths') renderHadiths(view);
    else if (state.tab === 'duas') renderDuas(view);
    else renderTasbih(view);
  }

  function renderMonth(root) {
    var city = currentCity();
    if (!state.monthYear || !state.monthNumber) {
      var parts = cityParts(city, new Date());
      state.monthYear = parts.y;
      state.monthNumber = parts.m;
    }
    var data = monthData(city, state.monthYear, state.monthNumber);
    var rowsHtml = '';
    for (var i = 0; i < data.days.length; i++) {
      var day = data.days[i];
      var cells = '<span>' + day.day + ' <em>' + day.weekday + '</em></span>';
      for (var t = 0; t < day.times.length; t++) {
        cells += '<span>' + esc(day.times[t]) + '</span>';
      }
      rowsHtml += '<div class="month-row">' + cells + '</div>';
    }
    var headCells = '<span>День</span>';
    for (var p = 0; p < PRAYERS.length; p++) {
      headCells += '<span>' + esc(PRAYERS[p].name) + '</span>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="monthBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Расписание на месяц</h1>' +
      '</div>' +
      '<div class="card">' +
        '<div class="month-nav">' +
          '<button type="button" class="btn small" id="monthPrevBtn" aria-label="Предыдущий месяц">‹</button>' +
          '<div class="month-title">' +
            '<p class="eyebrow" style="margin:0">' + esc(data.title) + '</p>' +
            '<p class="hint" style="margin:2px 0 0">' + esc(city.name) + '</p>' +
          '</div>' +
          '<button type="button" class="btn small" id="monthNextBtn" aria-label="Следующий месяц">›</button>' +
        '</div>' +
        '<div class="month-table">' +
          '<div class="month-row month-row-head">' + headCells + '</div>' +
          rowsHtml +
        '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small gold" id="monthShareBtn">' + ICONS.share + '<span>Поделиться расписанием</span></button>' +
        '</div>' +
      '</div>';
    var backBtn = document.getElementById('monthBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        state.tab = state.prevTab || 'prayer';
        render();
      });
    }
    var prevBtn = document.getElementById('monthPrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        state.monthNumber -= 1;
        if (state.monthNumber < 1) {
          state.monthNumber = 12;
          state.monthYear -= 1;
        }
        render();
      });
    }
    var nextBtn = document.getElementById('monthNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.monthNumber += 1;
        if (state.monthNumber > 12) {
          state.monthNumber = 1;
          state.monthYear += 1;
        }
        render();
      });
    }
    var shareBtn = document.getElementById('monthShareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        shareStory('month', { city: city, year: state.monthYear, month: state.monthNumber });
      });
    }
  }

  function renderPrayer(root) {
    var city = currentCity();
    var now = Date.now();
    var next = null;
    var prev = null;
    for (var i = 0; i < state.schedule.length; i++) {
      var item = state.schedule[i];
      if (item.date > now) {
        if (!next) next = item;
      } else {
        prev = item;
      }
    }
    if (!next) {
      root.innerHTML = '<div class="card empty">Загружаю время намаза…</div>';
      return;
    }
    state.nextAt = next.date;
    var todayKey = cityDayKey(city, new Date(now));
    var rows = '';
    var todayItems = [];
    for (var j = 0; j < state.schedule.length; j++) {
      var prayer = state.schedule[j];
      if (cityDayKey(city, new Date(prayer.date)) !== todayKey) continue;
      todayItems.push(prayer);
      var isNext = prayer.date === next.date;
      var isPast = prayer.date <= now;
      var cls = 'time-row' + (isNext ? ' next' : '') + (isPast && !isNext ? ' past' : '');
      rows += '<div class="' + cls + '"><span class="name">' + esc(prayer.name) +
        '</span><span class="clock">' + cityClock(city, prayer.date) + '</span></div>';
    }
    var hadith = hadithOfDay();
    var hadithIndex = state.hadiths.indexOf(hadith);
    var favs = getHadithFavs();
    var isFav = favs.indexOf(hadith) !== -1;
    var extra = state.extras[hadithIndex];
    var arabicBlock = '';
    if (extra) {
      arabicBlock = '<p class="arabic">' + esc(extra.arabic) + '</p>' +
        '<p class="transcription">' + esc(extra.transcription) + '</p>' +
        '<p class="eyebrow" style="margin-top:0">' + esc(extra.note) + '</p>';
    }
    var total = next.date - (prev ? prev.date : now);
    var elapsed = prev ? now - prev.date : 0;
    var frac = total > 0 ? Math.max(0, Math.min(1, elapsed / total)) : 0;
    var iftarInfo = iftarSuhurState(now, city);
    var iftarTimer = iftarInfo.iftar
      ? (iftarInfo.iftar.date > now ? formatDelta(iftarInfo.iftar.date - now) : 'Время наступило')
      : '—';
    var iftarSub = iftarInfo.iftar ? cityClock(city, iftarInfo.iftar.date) + ' · ' + city.name : '';
    var suhurTimer = iftarInfo.suhur ? formatDelta(iftarInfo.suhur.date - now) : 'Время наступило';
    var suhurSub = iftarInfo.suhur ? cityClock(city, iftarInfo.suhur.date) + ' · ' + city.name : '';
    root.innerHTML =
      '<div class="card prayer-hero">' +
        '<div class="ring-wrap">' +
          '<svg viewBox="0 0 232 232" aria-hidden="true">' +
            '<circle class="ring-track" cx="116" cy="116" r="' + RING_RADIUS + '"></circle>' +
            '<circle class="ring-progress" id="ringProgress" cx="116" cy="116" r="' + RING_RADIUS + '" stroke-dasharray="' + RING_LENGTH + '" stroke-dashoffset="' + (RING_LENGTH * (1 - frac)) + '"></circle>' +
          '</svg>' +
          '<div class="ring-center">' +
            ICONS.crescent +
            '<span class="countdown" id="countdown">' + formatDelta(next.date - now) + '</span>' +
            '<span class="next-name">до ' + esc(next.name) + '</span>' +
            '<span class="next-time">' + cityClock(city, next.date) + ' · ' + esc(city.name) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Ифтар и сухур</p>' +
        '<div class="iftar-grid">' +
          '<div class="iftar-item">' +
            '<span class="iftar-label">Ифтар · Магриб</span>' +
            '<span class="iftar-timer" id="iftarTimer">' + esc(iftarTimer) + '</span>' +
            '<span class="iftar-sub" id="iftarSub">' + esc(iftarSub) + '</span>' +
          '</div>' +
          '<div class="iftar-item">' +
            '<span class="iftar-label">Сухур · Фаджр</span>' +
            '<span class="iftar-timer" id="suhurTimer">' + esc(suhurTimer) + '</span>' +
            '<span class="iftar-sub" id="suhurSub">' + esc(suhurSub) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Время намаза сегодня</p>' +
        '<div class="times">' + rows + '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" id="shareScheduleBtn">' + ICONS.share + '<span>Отправить расписание</span></button>' +
          '<button type="button" class="btn small" id="monthScheduleBtn"><span>Расписание на месяц</span></button>' +
        '</div>' +
      '</div>' +
      (hadith ?
      '<div class="card">' +
        '<p class="eyebrow">Хадис дня</p>' +
        arabicBlock +
        '<p class="card-text">' + esc(hadith) + '</p>' +
        '<p class="card-source">' + esc(hadithSource(hadith)) + '</p>' +
        '<div class="card-actions">' +
          listenButton('hadith:' + hadithIndex) +
          '<button type="button" class="btn small" id="homeShare">' + ICONS.story + '<span>Поделиться</span></button>' +
          '<button type="button" class="icon-btn favorite-btn' + (isFav ? ' active' : '') + '" id="homeFav" aria-label="В избранное">' + (isFav ? ICONS.heartFill : ICONS.heart) + '</button>' +
        '</div>' +
      '</div>' : '');

    bindListenButtons(root);
    var shareScheduleBtn = document.getElementById('shareScheduleBtn');
    if (shareScheduleBtn) {
      shareScheduleBtn.addEventListener('click', function () {
        var clickNow = Date.now();
        var clickCity = currentCity();
        var key = cityDayKey(clickCity, new Date(clickNow));
        var items = [];
        for (var k = 0; k < state.schedule.length; k++) {
          var prayer = state.schedule[k];
          if (cityDayKey(clickCity, new Date(prayer.date)) === key) items.push(prayer);
        }
        if (!items.length) return;
        shareStory('schedule', { city: clickCity, items: items, now: clickNow });
      });
    }
    var monthButton = document.getElementById('monthScheduleBtn');
    if (monthButton) {
      monthButton.addEventListener('click', function () {
        state.prevTab = 'prayer';
        state.tab = 'month';
        render();
      });
    }
    var shareBtn = document.getElementById('homeShare');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        shareStory('hadith', { text: hadith, index: hadithIndex });
      });
    }
    var favBtn = document.getElementById('homeFav');
    if (favBtn) {
      favBtn.addEventListener('click', function () {
        var updated = toggleHadithFav(hadith);
        var active = updated.indexOf(hadith) !== -1;
        favBtn.classList.toggle('active', active);
        favBtn.innerHTML = active ? ICONS.heartFill : ICONS.heart;
      });
    }
  }

  function updateCountdown() {
    if (state.tab !== 'prayer') return;
    var now = Date.now();
    if (state.nextAt && now >= state.nextAt) {
      state.nextAt = 0;
      loadSchedule().then(render).catch(function () {});
      return;
    }
    var next = null;
    var prev = null;
    for (var i = 0; i < state.schedule.length; i++) {
      var item = state.schedule[i];
      if (item.date > now) {
        if (!next) next = item;
      } else {
        prev = item;
      }
    }
    if (!next) return;
    var cd = document.getElementById('countdown');
    if (cd) cd.textContent = formatDelta(next.date - now);
    var ring = document.getElementById('ringProgress');
    if (ring) {
      var total = next.date - (prev ? prev.date : now);
      var elapsed = prev ? now - prev.date : 0;
      var frac = total > 0 ? Math.max(0, Math.min(1, elapsed / total)) : 0;
      ring.style.strokeDashoffset = String(RING_LENGTH * (1 - frac));
    }
    updateIftarSuhur();
  }

  function iftarSuhurState(now, city) {
    var todayKey = cityDayKey(city, new Date(now));
    var iftar = null;
    var suhur = null;
    for (var i = 0; i < state.schedule.length; i++) {
      var prayer = state.schedule[i];
      if (prayer.key === 'Maghrib' && !iftar && cityDayKey(city, new Date(prayer.date)) === todayKey) {
        iftar = prayer;
      }
      if (prayer.key === 'Fajr' && !suhur && prayer.date > now) {
        suhur = prayer;
      }
      if (iftar && suhur) break;
    }
    return { iftar: iftar, suhur: suhur };
  }

  function updateIftarSuhur() {
    if (state.tab !== 'prayer') return;
    var iftarEl = document.getElementById('iftarTimer');
    var suhurEl = document.getElementById('suhurTimer');
    if (!iftarEl && !suhurEl) return;
    var now = Date.now();
    var city = currentCity();
    var info = iftarSuhurState(now, city);
    if (iftarEl) {
      if (info.iftar) {
        iftarEl.textContent = info.iftar.date > now
          ? formatDelta(info.iftar.date - now)
          : 'Время наступило';
        var iftarSub = document.getElementById('iftarSub');
        if (iftarSub) iftarSub.textContent = cityClock(city, info.iftar.date) + ' · ' + city.name;
      } else {
        iftarEl.textContent = '—';
      }
    }
    if (suhurEl) {
      if (info.suhur) {
        suhurEl.textContent = formatDelta(info.suhur.date - now);
        var suhurSub = document.getElementById('suhurSub');
        if (suhurSub) suhurSub.textContent = cityClock(city, info.suhur.date) + ' · ' + city.name;
      } else {
        suhurEl.textContent = 'Время наступило';
      }
    }
  }

  function renderQibla(root) {
    var city = currentCity();
    var bearing = qiblaBearing(city);
    var mosques = allMosques(city);
    var selected = selectedMosque(city, mosques);
    var mosqueBlock = '';
    if (selected) {
      mosqueBlock =
        '<div class="card">' +
          '<p class="eyebrow">Мечеть для маршрута</p>' +
          '<p class="mosque-name">' + esc(selected.name) + '</p>' +
          '<p class="mosque-addr">' + esc((selected.city || city.name) + (selected.address ? ', ' + selected.address : '')) + '</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn small gold" id="routeBtn">Маршрут</button>' +
            '<button type="button" class="btn small" id="pickMosqueBtn">Выбрать мечеть</button>' +
          '</div>' +
        '</div>';
    } else {
      mosqueBlock =
        '<div class="card">' +
          '<p class="eyebrow">Мечеть для маршрута</p>' +
          '<p class="muted" style="margin:0">Мечети для города ' + esc(city.name) + ' пока не добавлены.</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn small gold" id="pickMosqueBtn">Добавить свою мечеть</button>' +
          '</div>' +
        '</div>';
    }
    root.innerHTML =
      '<div class="card qibla-wrap">' +
        '<div class="compass" id="compass">' +
          '<div class="compass-dial" id="compassDial"></div>' +
          '<div class="compass-arrow" id="compassArrow">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 19 21l-7-4-7 4Z" fill="currentColor"/></svg>' +
          '</div>' +
          '<div class="compass-hub"></div>' +
          '<div class="compass-top-mark"></div>' +
        '</div>' +
        '<div class="compass-readout">' +
          '<span class="compass-readout-label" id="compassReadoutLabel">КИБЛА</span>' +
          '<div class="compass-readout-row">' +
            '<span class="compass-heading-deg" id="compassHeadingDeg">' + Math.round(bearing) + '°</span>' +
            '<span class="compass-heading-dir" id="compassHeadingDir">' + compassDirection(bearing) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="compass-qibla-line" id="compassQiblaLine" hidden></div>' +
        '<div class="compass-geo" id="compassGeo">' + compassGeoHtml(city) + '</div>' +
        '<p class="muted" style="text-align:center;margin:0">Направление киблы для города ' + esc(city.name) +
        ' — ' + Math.round(bearing) + '° по часовой стрелке от севера. ' +
        'Держите телефон ровно и поворачивайтесь, пока стрелка не совпадёт с меткой сверху.</p>' +
        '<button type="button" class="btn gold" id="compassBtn">Включить компас</button>' +
      '</div>' +
      mosqueBlock;
    drawCompassDial();
    var button = document.getElementById('compassBtn');
    if (button) {
      if (state.compassBound) {
        button.textContent = 'Компас включён';
        button.disabled = true;
      } else {
        button.addEventListener('click', enableCompass);
      }
    }
    var pickButton = document.getElementById('pickMosqueBtn');
    if (pickButton) pickButton.addEventListener('click', openMosqueSheet);
    var routeButton = document.getElementById('routeBtn');
    if (routeButton && selected) {
      routeButton.addEventListener('click', function () {
        openRouteChooser(selected, city);
      });
    }
    applyHeading();
    refreshMosquesShared().then(function (updated) {
      if (updated && state.tab === 'qibla') render();
    });
  }

  function routeQuery(mosque, city) {
    return [mosque.name, mosque.address, mosque.city || city.name]
      .filter(function (part) { return part; })
      .join(', ');
  }

  function openRouteChooser(mosque, city) {
    var query = encodeURIComponent(routeQuery(mosque, city));
    var options = [
      { title: 'Карты Apple', url: 'https://maps.apple.com/?daddr=' + query + '&dirflg=d' },
      { title: 'Яндекс Навигатор', url: 'https://yandex.ru/maps/?rtext=~' + query + '&rtt=auto' },
      { title: 'Google Карты', url: 'https://www.google.com/maps/dir/?api=1&destination=' + query + '&travelmode=driving' }
    ];
    var existing = document.getElementById('routeSheet');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.id = 'routeSheet';
    var html =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут">' +
        '<div class="sheet-head"><h2>Открыть маршрут в…</h2>' +
          '<button type="button" class="icon-btn" id="closeRouteSheet" aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<p class="hint">' + esc(mosque.name) + '</p>';
    for (var i = 0; i < options.length; i++) {
      html += '<button type="button" class="btn' + (i === 0 ? ' gold' : '') + '" data-route-option="' + i + '">' + esc(options[i].title) + '</button>';
    }
    html +=
          '<button type="button" class="btn" id="routeCancelBtn">Отмена</button>' +
        '</div>' +
      '</div>';
    backdrop.innerHTML = html;
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeRouteSheet();
    });
    var closeBtn = document.getElementById('closeRouteSheet');
    if (closeBtn) closeBtn.addEventListener('click', closeRouteSheet);
    var cancelBtn = document.getElementById('routeCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeRouteSheet);
    var buttons = backdrop.querySelectorAll('[data-route-option]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-route-option'));
        var option = options[index];
        closeRouteSheet();
        if (option) window.location.href = option.url;
      });
    }
  }

  function closeRouteSheet() {
    var sheet = document.getElementById('routeSheet');
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
  }

  function openMosqueSheet() {
    var sheet = document.getElementById('mosqueSheet');
    if (!sheet) return;
    sheet.hidden = false;
    var form = document.getElementById('mosqueAddForm');
    if (form) form.hidden = true;
    var addBtn = document.getElementById('addMosqueBtn');
    if (addBtn) addBtn.hidden = false;
    renderMosqueList();
  }

  function closeMosqueSheet() {
    var sheet = document.getElementById('mosqueSheet');
    if (sheet) sheet.hidden = true;
  }

  function renderMosqueList() {
    var list = document.getElementById('mosqueList');
    if (!list) return;
    var city = currentCity();
    var mosques = allMosques(city);
    var selected = selectedMosque(city, mosques);
    var selectedKey = selected ? mosqueKey(selected) : '';
    var customKeys = {};
    var custom = customMosques(city.id);
    for (var c = 0; c < custom.length; c++) customKeys[mosqueKey(custom[c])] = true;
    var html = '';
    for (var i = 0; i < mosques.length; i++) {
      var item = mosques[i];
      var key = mosqueKey(item);
      var address = (item.city || city.name) + (item.address ? ', ' + item.address : '');
      html +=
        '<div class="mosque-option' + (key === selectedKey ? ' selected' : '') + '">' +
          '<button type="button" class="mosque-pick" data-pick-mosque="' + i + '">' +
            '<span class="m-name">' + esc(item.name) + '</span>' +
            '<span class="m-addr">' + esc(address) + '</span>' +
          '</button>' +
          (customKeys[key]
            ? '<button type="button" class="mosque-remove" data-remove-mosque="' + i + '" aria-label="Удалить">✕</button>'
            : '') +
        '</div>';
    }
    if (!html) html = '<div class="empty">Мечетей пока нет. Добавьте свою.</div>';
    list.innerHTML = html;

    var picks = list.querySelectorAll('[data-pick-mosque]');
    for (var p = 0; p < picks.length; p++) {
      picks[p].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-pick-mosque'));
        var chosen = mosques[index];
        if (!chosen) return;
        storeSet('mosque_' + city.id, mosqueKey(chosen));
        closeMosqueSheet();
        render();
      });
    }
    var removes = list.querySelectorAll('[data-remove-mosque]');
    for (var r = 0; r < removes.length; r++) {
      removes[r].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-remove-mosque'));
        var target = mosques[index];
        if (!target) return;
        var current = customMosques(city.id);
        var next = [];
        for (var j = 0; j < current.length; j++) {
          if (mosqueKey(current[j]) !== mosqueKey(target)) next.push(current[j]);
        }
        saveCustomMosques(city.id, next);
        if (storeGet('mosque_' + city.id, '') === mosqueKey(target)) {
          storeSet('mosque_' + city.id, '');
        }
        renderMosqueList();
        render();
      });
    }
  }

  function saveNewMosque() {
    var city = currentCity();
    var cityInput = document.getElementById('mosqueCityInput');
    var nameInput = document.getElementById('mosqueNameInput');
    var addrInput = document.getElementById('mosqueAddressInput');
    var enteredCity = cityInput ? cityInput.value.trim() : '';
    var cityText = enteredCity || city.name;
    var name = nameInput ? nameInput.value.trim() : '';
    var address = addrInput ? addrInput.value.trim() : '';
    if (name.length < 2) {
      toast('Укажите название мечети');
      return;
    }
    var list = customMosques(city.id);
    list.push({ name: name, address: address, city: cityText });
    saveCustomMosques(city.id, list);
    storeSet('mosque_' + city.id, name + '|' + address);
    submitMosque(cityText, name, address);
    closeMosqueSheet();
    render();
    toast('Мечеть добавлена');
  }

  var COMPASS_DIRECTIONS = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];

  function compassDirection(deg) {
    var value = ((deg % 360) + 360) % 360;
    return COMPASS_DIRECTIONS[Math.round(value / 45) % 8];
  }

  function formatDms(value, positive, negative) {
    var abs = Math.abs(value);
    var degrees = Math.floor(abs);
    var minutesFull = (abs - degrees) * 60;
    var minutes = Math.floor(minutesFull);
    var seconds = Math.round((minutesFull - minutes) * 60);
    if (seconds === 60) {
      seconds = 0;
      minutes += 1;
    }
    if (minutes === 60) {
      minutes = 0;
      degrees += 1;
    }
    return degrees + '°' + minutes + '′' + seconds + '″ ' + (value >= 0 ? positive : negative);
  }

  function compassGeoHtml(city) {
    var lat = state.geo ? state.geo.lat : city.lat;
    var lon = state.geo ? state.geo.lon : city.lon;
    var html = '<div>' + formatDms(lat, 'с. ш.', 'ю. ш.') + ' ' + formatDms(lon, 'в. д.', 'з. д.') + '</div>';
    if (state.geo && typeof state.geo.alt === 'number' && !isNaN(state.geo.alt)) {
      html += '<div>Высота над уровнем моря ' + Math.round(state.geo.alt) + ' м</div>';
    }
    return html;
  }

  function updateCompassGeo() {
    var geo = document.getElementById('compassGeo');
    if (geo) geo.innerHTML = compassGeoHtml(currentCity());
  }

  function updateCompassReadout() {
    var degEl = document.getElementById('compassHeadingDeg');
    var dirEl = document.getElementById('compassHeadingDir');
    var labelEl = document.getElementById('compassReadoutLabel');
    var qiblaLine = document.getElementById('compassQiblaLine');
    if (!degEl) return;
    var qibla = qiblaBearing(currentCity());
    var qiblaRounded = Math.round(qibla) % 360;
    if (state.heading === null) {
      degEl.textContent = qiblaRounded + '°';
      if (dirEl) dirEl.textContent = compassDirection(qibla);
      if (labelEl) labelEl.textContent = 'КИБЛА';
      if (qiblaLine) qiblaLine.hidden = true;
      return;
    }
    var rounded = Math.round(state.heading) % 360;
    degEl.textContent = rounded + '°';
    if (dirEl) dirEl.textContent = compassDirection(state.heading);
    if (labelEl) labelEl.textContent = 'КУРС КОМПАСА';
    if (qiblaLine) {
      qiblaLine.hidden = false;
      var diff = Math.abs(((state.heading - qibla + 540) % 360) - 180);
      qiblaLine.textContent = 'Кибла: ' + qiblaRounded + '° · ' + compassDirection(qibla) +
        (diff <= 5 ? ' — вы смотрите на киблу' : '');
    }
  }

  function drawCompassDial() {
    var dial = document.getElementById('compassDial');
    if (!dial) return;
    var size = 320;
    var c = size / 2;
    var svg = '<svg class="compass-face" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">';
    svg += '<g class="compass-ticks">';
    for (var deg = 0; deg < 360; deg += 2) {
      var major = deg % 10 === 0;
      var big = deg % 30 === 0;
      var len = big ? 15 : (major ? 9 : 5);
      var outer = 134;
      var rad = (deg - 90) * Math.PI / 180;
      var x1 = c + Math.cos(rad) * outer;
      var y1 = c + Math.sin(rad) * outer;
      var x2 = c + Math.cos(rad) * (outer - len);
      var y2 = c + Math.sin(rad) * (outer - len);
      svg += '<line class="' + (big ? 'tick-big' : (major ? 'tick-major' : 'tick-minor')) + '" x1="' +
        x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"></line>';
    }
    svg += '</g>';
    svg += '<g class="compass-numbers">';
    for (var n = 0; n < 360; n += 30) {
      var nRad = (n - 90) * Math.PI / 180;
      var nx = c + Math.cos(nRad) * 142;
      var ny = c + Math.sin(nRad) * 142;
      svg += '<text x="' + nx.toFixed(1) + '" y="' + ny.toFixed(1) + '" text-anchor="middle" dominant-baseline="central">' +
        n + '</text>';
    }
    svg += '</g>';
    var cardinals = [{ t: 'С', a: 0 }, { t: 'В', a: 90 }, { t: 'Ю', a: 180 }, { t: 'З', a: 270 }];
    for (var i = 0; i < cardinals.length; i++) {
      var cRad = (cardinals[i].a - 90) * Math.PI / 180;
      var cx = c + Math.cos(cRad) * 68;
      var cy = c + Math.sin(cRad) * 68;
      svg += '<text class="compass-cardinal' + (cardinals[i].t === 'С' ? ' north' : '') + '" x="' +
        cx.toFixed(1) + '" y="' + cy.toFixed(1) + '" text-anchor="middle" dominant-baseline="central">' +
        cardinals[i].t + '</text>';
    }
    svg += '<path class="compass-north-mark" d="M160 40 154 28h12Z"></path>';
    svg += '</svg>';
    dial.innerHTML = svg;
  }

  function enableCompass() {
    var request = null;
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      request = DeviceOrientationEvent.requestPermission();
    } else {
      request = Promise.resolve('granted');
    }
    request.then(function (result) {
      if (result !== 'granted') {
        toast('Доступ к компасу не разрешён');
        return;
      }
      if (!state.compassBound) {
        window.addEventListener('deviceorientation', onOrientation, true);
        state.compassBound = true;
      }
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
          state.geo = {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            alt: position.coords.altitude
          };
          updateCompassGeo();
          applyHeading();
        }, function () {}, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
      }
      var button = document.getElementById('compassBtn');
      if (button) {
        button.textContent = 'Компас включён';
        button.disabled = true;
      }
    }).catch(function () {
      toast('Компас недоступен на этом устройстве');
    });
  }

  function onOrientation(event) {
    var heading = null;
    if (typeof event.webkitCompassHeading === 'number' && !isNaN(event.webkitCompassHeading)) {
      heading = event.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && event.alpha !== null) {
      heading = (360 - event.alpha) % 360;
    }
    if (heading === null) return;
    state.heading = heading;
    applyHeading();
  }

  function applyHeading() {
    var dial = document.getElementById('compassDial');
    var arrow = document.getElementById('compassArrow');
    if (!dial || !arrow) return;
    var qibla = qiblaBearing(currentCity());
    updateCompassReadout();
    if (state.heading === null) {
      dial.style.transform = 'rotate(0deg)';
      arrow.style.transform = 'rotate(' + qibla + 'deg)';
      return;
    }
    var heading = state.heading;
    dial.style.transform = 'rotate(' + (-heading) + 'deg)';
    arrow.style.transform = 'rotate(' + (qibla - heading) + 'deg)';
  }

  function renderHadiths(root) {
    root.innerHTML =
      '<div class="search-bar">' +
        '<input id="hadithSearch" class="search-input" type="search" placeholder="Поиск по хадисам" value="' + esc(state.hadithQuery) + '" autocomplete="off">' +
        '<button type="button" id="hadithFavFilter" class="icon-btn' + (state.hadithFavOnly ? ' active' : '') + '" aria-label="Только избранные">' + ICONS.heartFill + '</button>' +
      '</div>' +
      '<div id="hadithList" class="list"></div>';
    var input = document.getElementById('hadithSearch');
    input.addEventListener('input', function (event) {
      state.hadithQuery = event.target.value;
      renderHadithList();
    });
    var filter = document.getElementById('hadithFavFilter');
    filter.addEventListener('click', function () {
      state.hadithFavOnly = !state.hadithFavOnly;
      filter.classList.toggle('active', state.hadithFavOnly);
      renderHadithList();
    });
    renderHadithList();
  }

  function renderHadithList() {
    var list = document.getElementById('hadithList');
    if (!list) return;
    var favs = getHadithFavs();
    var query = norm(state.hadithQuery);
    var html = '';
    for (var i = 0; i < state.hadiths.length; i++) {
      var text = state.hadiths[i];
      var fav = favs.indexOf(text) !== -1;
      if (state.hadithFavOnly && !fav) continue;
      if (query && norm(text).indexOf(query) === -1) continue;
      var extra = state.extras[i];
      var extraHtml = '';
      if (extra) {
        extraHtml = '<p class="arabic">' + esc(extra.arabic) + '</p>' +
          '<p class="transcription">' + esc(extra.transcription) + '</p>' +
          '<p class="eyebrow" style="margin-top:0">' + esc(extra.note) + '</p>';
      }
      html +=
        '<div class="card" data-index="' + i + '">' +
          extraHtml +
          '<p class="card-text">' + esc(text) + '</p>' +
          '<p class="card-source">' + esc(hadithSource(text)) + '</p>' +
          '<div class="card-actions">' +
            listenButton('hadith:' + i) +
            '<button type="button" class="btn small" data-share="' + i + '">' + ICONS.story + '<span>Поделиться</span></button>' +
            '<button type="button" class="icon-btn favorite-btn' + (fav ? ' active' : '') + '" data-fav="' + i + '" aria-label="В избранное">' + (fav ? ICONS.heartFill : ICONS.heart) + '</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">' + (state.hadithFavOnly ? 'В избранном пока пусто. Отметьте хадис сердечком.' : 'Ничего не найдено.') + '</div>';
    }
    list.innerHTML = html;
    bindListenButtons(list);
    var shareButtons = list.querySelectorAll('[data-share]');
    for (var s = 0; s < shareButtons.length; s++) {
      shareButtons[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-share'));
        var value = state.hadiths[index];
        if (!value) return;
        shareStory('hadith', { text: value, index: index });
      });
    }
    var favButtons = list.querySelectorAll('[data-fav]');
    for (var f = 0; f < favButtons.length; f++) {
      favButtons[f].addEventListener('click', function (event) {
        var button = event.currentTarget;
        var index = Number(button.getAttribute('data-fav'));
        var value = state.hadiths[index];
        var updated = toggleHadithFav(value);
        var active = updated.indexOf(value) !== -1;
        button.classList.toggle('active', active);
        button.innerHTML = active ? ICONS.heartFill : ICONS.heart;
      });
    }
  }

  function renderDuas(root) {
    root.innerHTML =
      '<div class="search-bar">' +
        '<input id="duaSearch" class="search-input" type="search" placeholder="Поиск по дуа" value="' + esc(state.duaQuery) + '" autocomplete="off">' +
        '<button type="button" id="duaFavFilter" class="icon-btn' + (state.duaFavOnly ? ' active' : '') + '" aria-label="Только избранные">' + ICONS.heartFill + '</button>' +
      '</div>' +
      '<div id="duaList" class="list"></div>';
    var input = document.getElementById('duaSearch');
    input.addEventListener('input', function (event) {
      state.duaQuery = event.target.value;
      renderDuaList();
    });
    var filter = document.getElementById('duaFavFilter');
    filter.addEventListener('click', function () {
      state.duaFavOnly = !state.duaFavOnly;
      filter.classList.toggle('active', state.duaFavOnly);
      renderDuaList();
    });
    renderDuaList();
  }

  function duaToggleHtml(dua) {
    var expanded = !!state.expandedDuas[dua.id];
    var hint = '';
    if (dua.transcription) {
      hint = expanded
        ? '<span class="transcription-label">Как читать</span>' +
          '<span class="transcription" style="display:block">' + esc(dua.transcription) + '</span>'
        : '<span class="transcription-hint">Нажмите, чтобы прочитать транскрипцию</span>';
    }
    return '<button type="button" class="dua-toggle" data-dua-toggle="' + esc(dua.id) + '" aria-expanded="' + (expanded ? 'true' : 'false') + '">' +
      '<span class="arabic">' + esc(dua.arabic || '') + '</span>' +
      hint +
      '</button>';
  }

  function bindDuaToggles(list, rerender) {
    var toggles = list.querySelectorAll('[data-dua-toggle]');
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-dua-toggle');
        state.expandedDuas[id] = !state.expandedDuas[id];
        rerender();
      });
    }
  }

  function renderDuaList() {
    var list = document.getElementById('duaList');
    if (!list) return;
    var favs = getDuaFavs();
    var query = norm(state.duaQuery);
    var html = '';
    for (var i = 0; i < state.duas.length; i++) {
      var dua = state.duas[i];
      if (!dua || !dua.id) continue;
      var fav = favs.indexOf(dua.id) !== -1;
      if (state.duaFavOnly && !fav) continue;
      var haystack = norm([dua.translation, dua.transcription, dua.source].join(' '));
      if (query && haystack.indexOf(query) === -1) continue;
      html +=
        '<div class="card" data-dua="' + esc(dua.id) + '">' +
          duaToggleHtml(dua) +
          '<p class="card-text">' + esc(dua.translation || '') + '</p>' +
          (dua.source ? '<p class="card-source">' + esc(dua.source) + '</p>' : '') +
          '<div class="card-actions">' +
            listenButton('dua:' + dua.id) +
            '<button type="button" class="btn small" data-dua-share="' + i + '">' + ICONS.story + '<span>Поделиться</span></button>' +
            '<button type="button" class="icon-btn favorite-btn' + (fav ? ' active' : '') + '" data-dua-fav="' + i + '" aria-label="В избранное">' + (fav ? ICONS.heartFill : ICONS.heart) + '</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">' + (state.duaFavOnly ? 'В избранном пока пусто. Отметьте дуа сердечком.' : 'Ничего не найдено.') + '</div>';
    }
    list.innerHTML = html;
    bindListenButtons(list);
    bindDuaToggles(list, renderDuaList);
    var shareButtons = list.querySelectorAll('[data-dua-share]');
    for (var s = 0; s < shareButtons.length; s++) {
      shareButtons[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-dua-share'));
        var dua = state.duas[index];
        if (!dua) return;
        shareStory('dua', dua);
      });
    }
    var favButtons = list.querySelectorAll('[data-dua-fav]');
    for (var f = 0; f < favButtons.length; f++) {
      favButtons[f].addEventListener('click', function (event) {
        var button = event.currentTarget;
        var index = Number(button.getAttribute('data-dua-fav'));
        var id = state.duas[index].id;
        var updated = toggleDuaFav(id);
        var active = updated.indexOf(id) !== -1;
        button.classList.toggle('active', active);
        button.innerHTML = active ? ICONS.heartFill : ICONS.heart;
      });
    }
  }

  function tasbihChainState(count) {
    var sizes = [33, 33, 34];
    var offsets = [0, 33, 66];
    var names = ['Субхана-Ллах', 'Альхамдулиллях', 'Аллаху Акбар'];
    var phase = count < 33 ? 0 : (count < 66 ? 1 : 2);
    return {
      phase: phase,
      shown: count - offsets[phase],
      phrase: names[phase],
      total: sizes[phase]
    };
  }

  function updateTasbihDom() {
    var storedTarget = Number(state.tasbih.target);
    var goal = storedTarget === 99 ? 99 : (storedTarget === 100 ? 100 : 33);
    var count = Math.max(0, Number(state.tasbih.count) || 0);
    var chain = goal === 100;
    var data = chain ? tasbihChainState(count) : null;
    var shown = chain ? data.shown : count;
    var phrase = chain ? data.phrase : 'Субхана-Ллах';
    var frac = chain ? data.shown / data.total : Math.min(1, count / goal);
    var countEl = document.getElementById('tasbihCount');
    if (countEl) countEl.textContent = String(shown);
    var phraseEl = document.getElementById('tasbihPhrase');
    if (phraseEl) phraseEl.textContent = phrase;
    var ring = document.getElementById('tasbihRing');
    if (ring) ring.style.strokeDashoffset = String(TASBIH_LENGTH * (1 - Math.max(0, Math.min(1, frac))));
    if (chain) {
      var phases = document.querySelectorAll('#tasbihPhases [data-phase]');
      for (var i = 0; i < phases.length; i++) {
        phases[i].classList.toggle('active', Number(phases[i].getAttribute('data-phase')) === data.phase);
      }
    }
  }

  function renderTasbih(root) {
    var storedTarget = Number(state.tasbih.target);
    var target = storedTarget === 99 ? 99 : (storedTarget === 100 ? 100 : 33);
    var count = Math.max(0, Number(state.tasbih.count) || 0);
    var chain = target === 100;
    if (chain && count >= 100) count = 0;
    state.tasbih = { count: count, target: target };
    var data = chain ? tasbihChainState(count) : null;
    var shown = chain ? data.shown : count;
    var phrase = chain ? data.phrase : 'Субхана-Ллах';
    var frac = chain ? data.shown / data.total : Math.min(1, count / target);
    var phasesHtml = '';
    if (chain) {
      var sizes = [33, 33, 34];
      phasesHtml = '<span class="tasbih-phases" id="tasbihPhases">';
      for (var p = 0; p < sizes.length; p++) {
        phasesHtml += '<span class="tasbih-phase' + (p === data.phase ? ' active' : '') +
          '" data-phase="' + p + '">×' + sizes[p] + '</span>';
      }
      phasesHtml += '</span>';
    }
    root.innerHTML =
      '<div class="tasbih-wrap">' +
        '<div class="segmented">' +
          '<button type="button" data-target="33" class="' + (target === 33 ? 'active' : '') + '">33</button>' +
          '<button type="button" data-target="99" class="' + (target === 99 ? 'active' : '') + '">99</button>' +
        '</div>' +
        '<button type="button" class="tasbih-circle" id="tasbihTap" aria-label="Увеличить счёт">' +
          '<svg class="tasbih-ring" viewBox="0 0 260 260" aria-hidden="true">' +
            '<circle cx="130" cy="130" r="' + TASBIH_RADIUS + '" fill="none" stroke="rgba(233,195,117,0.14)" stroke-width="7"></circle>' +
            '<circle class="tasbih-progress" id="tasbihRing" cx="130" cy="130" r="' + TASBIH_RADIUS + '" stroke-dasharray="' + TASBIH_LENGTH + '" stroke-dashoffset="' + (TASBIH_LENGTH * (1 - Math.max(0, Math.min(1, frac)))) + '"></circle>' +
          '</svg>' +
          '<span class="tasbih-inner">' +
            '<span class="tasbih-count" id="tasbihCount">' + shown + '</span>' +
            '<span class="tasbih-label" id="tasbihPhrase">' + esc(phrase) + '</span>' +
            phasesHtml +
          '</span>' +
        '</button>' +
        '<button type="button" class="btn' + (chain ? ' gold' : '') + '" id="tasbihAfterBtn" style="width:100%">После намаза · 33 / 33 / 34</button>' +
        '<button type="button" class="btn" id="tasbihReset">Сбросить</button>' +
      '</div>';

    var tap = document.getElementById('tasbihTap');
    tap.addEventListener('click', function () {
      if (state.tasbih.target === 100) {
        var next = state.tasbih.count + 1;
        if (next >= 100) next = 0;
        state.tasbih.count = next;
        if (next === 0 || next === 33 || next === 66) {
          if (navigator.vibrate) navigator.vibrate(60);
        }
      } else {
        state.tasbih.count += 1;
        if (state.tasbih.count === state.tasbih.target) {
          if (navigator.vibrate) navigator.vibrate(60);
        }
      }
      storeSet('tasbih', state.tasbih);
      updateTasbihDom();
    });

    var reset = document.getElementById('tasbihReset');
    reset.addEventListener('click', function () {
      state.tasbih.count = 0;
      storeSet('tasbih', state.tasbih);
      render();
    });

    var afterBtn = document.getElementById('tasbihAfterBtn');
    if (afterBtn) {
      afterBtn.addEventListener('click', function () {
        state.tasbih.target = 100;
        state.tasbih.count = 0;
        storeSet('tasbih', state.tasbih);
        render();
      });
    }

    var choices = root.querySelectorAll('[data-target]');
    for (var i = 0; i < choices.length; i++) {
      choices[i].addEventListener('click', function (event) {
        var value = Number(event.currentTarget.getAttribute('data-target'));
        state.tasbih.target = value === 99 ? 99 : 33;
        storeSet('tasbih', state.tasbih);
        render();
      });
    }
  }

  // MARK: - Favorites screen

  function renderFavorites(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="favBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Избранное</h1>' +
      '</div>' +
      '<input id="favSearch" class="search-input" type="search" placeholder="Поиск по избранному" value="' + esc(state.favQuery) + '" autocomplete="off">' +
      '<div class="segmented" style="align-self:center">' +
        '<button type="button" data-fav-mode="hadiths" class="' + (state.favMode === 'hadiths' ? 'active' : '') + '">Хадисы</button>' +
        '<button type="button" data-fav-mode="duas" class="' + (state.favMode === 'duas' ? 'active' : '') + '">Дуа</button>' +
      '</div>' +
      '<div id="favList" class="list"></div>';

    var back = document.getElementById('favBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'prayer';
        render();
      });
    }
    var search = document.getElementById('favSearch');
    if (search) {
      search.addEventListener('input', function (event) {
        state.favQuery = event.target.value;
        renderFavoritesList();
      });
    }
    var modes = root.querySelectorAll('[data-fav-mode]');
    for (var i = 0; i < modes.length; i++) {
      modes[i].addEventListener('click', function (event) {
        var mode = event.currentTarget.getAttribute('data-fav-mode');
        if (mode === state.favMode) return;
        state.favMode = mode === 'duas' ? 'duas' : 'hadiths';
        render();
      });
    }
    renderFavoritesList();
  }

  function renderFavoritesList() {
    var list = document.getElementById('favList');
    if (!list) return;
    var query = norm(state.favQuery);
    var html = '';
    if (state.favMode === 'duas') {
      var favIds = getDuaFavs();
      for (var f = 0; f < favIds.length; f++) {
        var dua = findDua(favIds[f]);
        if (!dua) continue;
        var haystack = norm([dua.translation, dua.transcription, dua.source].join(' '));
        if (query && haystack.indexOf(query) === -1) continue;
        html +=
          '<div class="card">' +
            duaToggleHtml(dua) +
            '<p class="card-text">' + esc(dua.translation || '') + '</p>' +
            (dua.source ? '<p class="card-source">' + esc(dua.source) + '</p>' : '') +
            '<div class="card-actions">' +
              listenButton('dua:' + dua.id) +
              '<button type="button" class="btn small" data-fav-dua-share="' + esc(dua.id) + '">' + ICONS.story + '<span>Поделиться</span></button>' +
              '<button type="button" class="icon-btn favorite-btn active" data-fav-dua-remove="' + esc(dua.id) + '" aria-label="Убрать из избранного">' + ICONS.heartFill + '</button>' +
            '</div>' +
          '</div>';
      }
      if (!html) {
        html = '<div class="empty">' + (query
          ? 'Ничего не найдено.'
          : 'Здесь появятся дуа, отмеченные сердечком. Отмечайте их на экране «Дуа».') + '</div>';
      }
    } else {
      var favs = getHadithFavs();
      for (var i = 0; i < favs.length; i++) {
        var text = favs[i];
        var index = state.hadiths.indexOf(text);
        if (index === -1) continue;
        if (query && norm(text).indexOf(query) === -1) continue;
        var extra = state.extras[index];
        var extraHtml = '';
        if (extra) {
          extraHtml = '<p class="arabic">' + esc(extra.arabic) + '</p>' +
            '<p class="transcription">' + esc(extra.transcription) + '</p>' +
            '<p class="eyebrow" style="margin-top:0">' + esc(extra.note) + '</p>';
        }
        html +=
          '<div class="card">' +
            extraHtml +
            '<p class="card-text">' + esc(text) + '</p>' +
            '<p class="card-source">' + esc(hadithSource(text)) + '</p>' +
            '<div class="card-actions">' +
              listenButton('hadith:' + index) +
              '<button type="button" class="btn small" data-fav-share="' + index + '">' + ICONS.story + '<span>Поделиться</span></button>' +
              '<button type="button" class="icon-btn favorite-btn active" data-fav-remove="' + index + '" aria-label="Убрать из избранного">' + ICONS.heartFill + '</button>' +
            '</div>' +
          '</div>';
      }
      if (!html) {
        html = '<div class="empty">' + (query
          ? 'Ничего не найдено.'
          : 'Здесь появятся хадисы, отмеченные сердечком. Отмечайте их на экране «Хадисы».') + '</div>';
      }
    }
    list.innerHTML = html;
    bindListenButtons(list);
    bindDuaToggles(list, renderFavoritesList);

    var hadithShares = list.querySelectorAll('[data-fav-share]');
    for (var s = 0; s < hadithShares.length; s++) {
      hadithShares[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-fav-share'));
        var value = state.hadiths[index];
        if (!value) return;
        shareStory('hadith', { text: value, index: index });
      });
    }
    var hadithRemoves = list.querySelectorAll('[data-fav-remove]');
    for (var r = 0; r < hadithRemoves.length; r++) {
      hadithRemoves[r].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-fav-remove'));
        var value = state.hadiths[index];
        if (!value) return;
        toggleHadithFav(value);
        renderFavoritesList();
      });
    }
    var duaShares = list.querySelectorAll('[data-fav-dua-share]');
    for (var ds = 0; ds < duaShares.length; ds++) {
      duaShares[ds].addEventListener('click', function (event) {
        var dua = findDua(event.currentTarget.getAttribute('data-fav-dua-share'));
        if (!dua) return;
        shareStory('dua', dua);
      });
    }
    var duaRemoves = list.querySelectorAll('[data-fav-dua-remove]');
    for (var dr = 0; dr < duaRemoves.length; dr++) {
      duaRemoves[dr].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-fav-dua-remove');
        var favs = getDuaFavs();
        var index = favs.indexOf(id);
        if (index !== -1) {
          favs.splice(index, 1);
          storeSet('duaFavs', favs);
        }
        renderFavoritesList();
      });
    }
  }

  // MARK: - Quran screen

  function renderQuran(root) {
    var cards = '';
    for (var i = 0; i < QURAN_AYATS.length; i++) {
      var ayat = QURAN_AYATS[i];
      cards +=
        '<div class="card ayat-card">' +
          '<p class="eyebrow">Аят из Корана</p>' +
          '<p class="ayat-arabic">' + esc(ayat.arabic) + '</p>' +
          '<p class="ayat-transcription">' + esc(ayat.transcription) + '</p>' +
          '<p class="ayat-translation">' + esc(ayat.translation) + '</p>' +
          '<p class="card-source">' + esc(ayat.source) + '</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn small gold" data-listen="' + esc(ayat.key) + '">' + ICONS.play + '<span>Слушать</span></button>' +
            '<button type="button" class="btn small" data-quran-share="' + i + '">' + ICONS.story + '<span>Поделиться</span></button>' +
          '</div>' +
        '</div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Коран</h1>' +
      '</div>' +
      '<div class="card">' +
        '<p class="card-text muted">Аяты из Корана с арабским текстом, транскрипцией, переводом, озвучкой и карточками для сторис.</p>' +
      '</div>' +
      '<div id="quranList" class="list">' + cards + '</div>';

    var back = document.getElementById('quranBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'settings';
        render();
      });
    }
    var list = document.getElementById('quranList');
    if (!list) return;
    bindListenButtons(list);
    var shareButtons = list.querySelectorAll('[data-quran-share]');
    for (var s = 0; s < shareButtons.length; s++) {
      shareButtons[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-quran-share'));
        var ayat = QURAN_AYATS[index];
        if (ayat) shareStory('dua', ayat);
      });
    }
  }

  // MARK: - Azkar screen

  function azkarForPeriod(period) {
    var list = [];
    for (var i = 0; i < state.azkars.length; i++) {
      var item = state.azkars[i];
      if (item.period === 'both' || item.period === period) list.push(item);
    }
    return list;
  }

  function findAzkar(id) {
    for (var i = 0; i < state.azkars.length; i++) {
      if (state.azkars[i].id === id) return state.azkars[i];
    }
    return null;
  }

  function azkarCount(period, id) {
    var bucket = state.azkarProgress[period];
    return bucket && typeof bucket[id] === 'number' ? bucket[id] : 0;
  }

  function ensureTodayAzkarProgress() {
    if (!state.azkarProgress || state.azkarProgress.date !== todayLocalKey()) {
      state.azkarProgress = normalizeAzkarProgress(null);
    }
    if (!state.azkarProgress.morning) state.azkarProgress.morning = {};
    if (!state.azkarProgress.evening) state.azkarProgress.evening = {};
  }

  function setAzkarCount(period, id, value) {
    ensureTodayAzkarProgress();
    if (value > 0) state.azkarProgress[period][id] = value;
    else delete state.azkarProgress[period][id];
    storeSet('azkarProgress', state.azkarProgress);
  }

  function setAzkarPeriodCounts(period, counts) {
    ensureTodayAzkarProgress();
    state.azkarProgress[period] = counts || {};
    storeSet('azkarProgress', state.azkarProgress);
  }

  function azkarProgressStats(period) {
    var items = azkarForPeriod(period);
    var done = 0;
    for (var i = 0; i < items.length; i++) {
      if (azkarCount(period, items[i].id) >= items[i].count) done += 1;
    }
    return { done: done, total: items.length };
  }

  function updateAzkarProgress(period) {
    var stats = azkarProgressStats(period);
    var text = document.getElementById('azkarProgressText');
    var fill = document.getElementById('azkarProgressFill');
    if (text) text.textContent = 'Выполнено ' + stats.done + ' из ' + stats.total;
    if (fill) fill.style.width = (stats.total ? Math.round(stats.done * 100 / stats.total) : 0) + '%';
  }

  function updateAzkarCard(id, period, item) {
    var button = document.querySelector('[data-azkar-count="' + id + '"]');
    if (!button) return;
    var count = azkarCount(period, id);
    var done = count >= item.count;
    var valueEl = button.querySelector('.azkar-count-value');
    var hintEl = button.querySelector('.azkar-count-hint');
    if (valueEl) valueEl.textContent = count + ' / ' + item.count;
    if (hintEl) hintEl.textContent = done ? 'Готово ✓' : 'Нажимайте, чтобы считать';
    button.classList.toggle('done', done);
    var card = document.querySelector('[data-azkar-card="' + id + '"]');
    if (card) card.classList.toggle('done', done);
  }

  function renderAzkarList() {
    var list = document.getElementById('azkarList');
    if (!list) return;
    var period = state.azkarPeriod === 'evening' ? 'evening' : 'morning';
    var items = azkarForPeriod(period);
    if (!items.length) {
      list.innerHTML = '<div class="empty">Азкары загружаются… Если долго не появляются — проверьте интернет.</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var count = azkarCount(period, item.id);
      var done = count >= item.count;
      html +=
        '<div class="card azkar-card' + (done ? ' done' : '') + '" data-azkar-card="' + esc(item.id) + '">' +
          '<p class="eyebrow">' + esc(item.title) + '</p>' +
          '<p class="arabic">' + esc(item.arabic) + '</p>' +
          '<p class="transcription">' + esc(item.transcription) + '</p>' +
          '<p class="card-text">' + esc(item.translation) + '</p>' +
          (item.source ? '<p class="card-source">' + esc(item.source) + '</p>' : '') +
          '<div class="azkar-counter-row">' +
            '<button type="button" class="azkar-count-btn' + (done ? ' done' : '') + '" data-azkar-count="' + esc(item.id) + '">' +
              '<span class="azkar-count-value">' + count + ' / ' + item.count + '</span>' +
              '<span class="azkar-count-hint">' + (done ? 'Готово ✓' : 'Нажимайте, чтобы считать') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>';
    }
    list.innerHTML = html;
    var buttons = list.querySelectorAll('[data-azkar-count]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-azkar-count');
        var item = findAzkar(id);
        if (!item) return;
        var current = azkarCount(period, id);
        if (current >= item.count) return;
        setAzkarCount(period, id, current + 1);
        updateAzkarCard(id, period, item);
        updateAzkarProgress(period);
      });
    }
  }

  function renderAzkar(root) {
    ensureTodayAzkarProgress();
    var period = state.azkarPeriod === 'evening' ? 'evening' : 'morning';
    var stats = azkarProgressStats(period);
    var percent = stats.total ? Math.round(stats.done * 100 / stats.total) : 0;
    var notifOn = state.notifications && typeof Notification !== 'undefined' && Notification.permission === 'granted';
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="azkarBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Азкары</h1>' +
      '</div>' +
      '<div class="segmented" style="align-self:center">' +
        '<button type="button" data-azkar-period="morning" class="' + (period === 'morning' ? 'active' : '') + '">Утро</button>' +
        '<button type="button" data-azkar-period="evening" class="' + (period === 'evening' ? 'active' : '') + '">Вечер</button>' +
      '</div>' +
      '<div class="card azkar-progress-card">' +
        '<p class="eyebrow">' + (period === 'morning' ? 'Утренние азкары' : 'Вечерние азкары') + '</p>' +
        '<p class="azkar-progress-text" id="azkarProgressText">Выполнено ' + stats.done + ' из ' + stats.total + '</p>' +
        '<div class="azkar-progress-track"><div class="azkar-progress-fill" id="azkarProgressFill" style="width:' + percent + '%"></div></div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" id="azkarResetBtn">Сбросить прогресс</button>' +
        '</div>' +
      '</div>' +
      '<div id="azkarList" class="list"></div>' +
      '<div class="card">' +
        '<p class="eyebrow">Напоминание</p>' +
        '<div class="settings-row">' +
          '<span>Напоминать об азкарах</span>' +
          '<button type="button" class="switch' + (state.azkarNotif ? ' on' : '') + '" id="azkarNotifToggle" aria-label="Напоминать об азкарах"></button>' +
        '</div>' +
        '<div class="settings-row" style="margin-top:8px">' +
          '<span>Утром</span>' +
          '<input type="time" class="time-input" id="azkarMorningTime" value="' + pad2(state.azkarMorning.hour) + ':' + pad2(state.azkarMorning.minute) + '" aria-label="Время утренних азкаров">' +
        '</div>' +
        '<div class="settings-row" style="margin-top:8px">' +
          '<span>Вечером</span>' +
          '<input type="time" class="time-input" id="azkarEveningTime" value="' + pad2(state.azkarEvening.hour) + ':' + pad2(state.azkarEvening.minute) + '" aria-label="Время вечерних азкаров">' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">' +
          (notifOn
            ? 'Напоминания приходят, пока сайт открыт или добавлен на экран «Домой».'
            : 'Чтобы напоминания приходили, включите уведомления в настройках.') +
        '</p>' +
      '</div>';

    var back = document.getElementById('azkarBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'settings';
        render();
      });
    }
    var periodButtons = root.querySelectorAll('[data-azkar-period]');
    for (var i = 0; i < periodButtons.length; i++) {
      periodButtons[i].addEventListener('click', function (event) {
        var value = event.currentTarget.getAttribute('data-azkar-period') === 'evening' ? 'evening' : 'morning';
        if (value === state.azkarPeriod) return;
        state.azkarPeriod = value;
        render();
      });
    }
    var resetBtn = document.getElementById('azkarResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        setAzkarPeriodCounts(period, {});
        render();
      });
    }
    var notifToggle = document.getElementById('azkarNotifToggle');
    if (notifToggle) {
      notifToggle.addEventListener('click', function () {
        state.azkarNotif = !state.azkarNotif;
        storeSet('azkarNotif', state.azkarNotif);
        scheduleNotifications();
        render();
      });
    }
    var morningTime = document.getElementById('azkarMorningTime');
    if (morningTime) {
      morningTime.addEventListener('change', function (event) {
        var parsed = parseClockValue(event.target.value);
        if (!parsed) return;
        state.azkarMorning = parsed;
        storeSet('azkarMorning', parsed);
        scheduleNotifications();
      });
    }
    var eveningTime = document.getElementById('azkarEveningTime');
    if (eveningTime) {
      eveningTime.addEventListener('change', function (event) {
        var parsed = parseClockValue(event.target.value);
        if (!parsed) return;
        state.azkarEvening = parsed;
        storeSet('azkarEvening', parsed);
        scheduleNotifications();
      });
    }
    renderAzkarList();
  }

  // MARK: - Help screen

  var HELP_SECTIONS = [
    {
      title: 'Намаз',
      description: 'Времена намаза на сегодня, обратный отсчёт до следующего намаза, ифтар и сухур, выбор города и метода расчёта, отправка расписания.',
      tab: 'prayer'
    },
    {
      title: 'Кибла',
      description: 'Компас с направлением на Каабу для выбранного города.',
      tab: 'qibla'
    },
    {
      title: 'Мечети',
      description: 'Список мечетей, маршрут до выбранной мечети и добавление своей мечети с городом или селом в общую базу.',
      tab: 'qibla',
      openMosques: true
    },
    {
      title: 'Хадисы',
      description: 'Хадис дня и список «Сахих аль-Бухари» с поиском, избранным, озвучкой и карточками для сторис.',
      tab: 'hadiths'
    },
    {
      title: 'Дуа',
      description: 'Дуа из Корана и сунны с арабским текстом, транскрипцией, переводом, поиском и озвучкой.',
      tab: 'duas'
    },
    {
      title: 'Коран',
      description: 'Аяты из Корана с арабским текстом, транскрипцией, переводом, озвучкой и карточками для сторис.',
      tab: 'quran'
    },
    {
      title: 'Тасбих',
      description: 'Счётчик зикра с целью 33, 99 и режимом «После намаза · 33 / 33 / 34».',
      tab: 'tasbih'
    },
    {
      title: 'Азкары',
      description: 'Утренние и вечерние азкары с арабским текстом, транскрипцией, переводом, счётчиком и напоминанием.',
      tab: 'azkar'
    },
    {
      title: 'Избранное',
      description: 'Все отмеченные сердечком хадисы и дуа в одном месте.',
      tab: 'favorites'
    },
    {
      title: 'Уведомления',
      description: 'Включите уведомления в настройках: время намаза, хадисы дня и напоминание в пятницу в 13:00 приходят, пока сайт открыт или добавлен на экран «Домой».',
      tab: 'settings'
    },
    {
      title: 'Офлайн-режим',
      description: 'Страница, хадисы и дуа сохраняются в памяти, сайт открывается без интернета, а время намаза считается на телефоне.',
      tab: 'prayer'
    }
  ];

  function renderHelp(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="helpBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Помощь</h1>' +
      '</div>' +
      '<input id="helpSearch" class="search-input" type="search" placeholder="Поиск по разделам" value="' + esc(state.helpQuery) + '" autocomplete="off">' +
      '<div id="helpList" class="list"></div>' +
      '<div class="card">' +
        '<p class="eyebrow">На экран «Домой»</p>' +
        '<p class="card-text muted">В Safari нажмите «Поделиться» → «На экран «Домой»». Сайт будет открываться как приложение, без панели браузера, и сможет присылать уведомления.</p>' +
      '</div>';

    var back = document.getElementById('helpBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'settings';
        render();
      });
    }
    var search = document.getElementById('helpSearch');
    if (search) {
      search.addEventListener('input', function (event) {
        state.helpQuery = event.target.value;
        renderHelpList();
      });
    }
    renderHelpList();
  }

  function renderHelpList() {
    var list = document.getElementById('helpList');
    if (!list) return;
    var query = norm(state.helpQuery);
    var html = '';
    for (var i = 0; i < HELP_SECTIONS.length; i++) {
      var section = HELP_SECTIONS[i];
      var haystack = norm(section.title + ' ' + section.description);
      if (query && haystack.indexOf(query) === -1) continue;
      html +=
        '<div class="card">' +
          '<p class="help-title">' + esc(section.title) + '</p>' +
          '<p class="card-text muted" style="margin-top:4px">' + esc(section.description) + '</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn small gold" data-help-index="' + i + '">Открыть</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">Ничего не найдено.</div>';
    }
    list.innerHTML = html;
    var buttons = list.querySelectorAll('[data-help-index]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-help-index'));
        var section = HELP_SECTIONS[index];
        if (!section) return;
        state.prevTab = 'help';
        state.tab = section.tab;
        render();
        if (section.openMosques) openMosqueSheet();
      });
    }
  }

  // MARK: - Settings

  function renderSettings(root) {
    var city = currentCity();
    var method = currentMethod();
    var canNotify = typeof Notification !== 'undefined';
    var notifOn = state.notifications && canNotify && Notification.permission === 'granted';
    var methodRows = '';
    for (var i = 0; i < METHODS.length; i++) {
      var selected = METHODS[i].id === state.method;
      methodRows += '<button type="button" class="radio-row' + (selected ? ' selected' : '') + '" data-method="' + METHODS[i].id + '">' +
        '<span>' + esc(METHODS[i].name) + '</span>' + (selected ? '<span>✓</span>' : '') + '</button>';
    }
    var slots = normalizeHadithSlots(state.hadithSlots);
    var slotsRows = '';
    for (var s = 0; s < slots.length; s++) {
      slotsRows +=
        '<div class="settings-row">' +
          '<input type="time" class="time-input" data-slot-index="' + s + '" value="' + pad2(slots[s].hour) + ':' + pad2(slots[s].minute) + '" aria-label="Время хадиса">' +
          '<button type="button" class="icon-btn plain" data-slot-remove="' + s + '" aria-label="Убрать время">✕</button>' +
        '</div>';
    }
    if (!slotsRows) {
      slotsRows = '<p class="hint" style="padding:4px">Время напоминаний не выбрано</p>';
    }
    var sponsorsHtml = '';
    if (!state.sponsors.length) {
      sponsorsHtml = '<p class="card-text muted">Пока нет спонсоров — станьте первым!</p>';
    } else {
      for (var sp = 0; sp < state.sponsors.length; sp++) {
        sponsorsHtml +=
          '<button type="button" class="settings-row sponsor-row" data-sponsor="' + sp + '">' +
            '<span class="sponsor-name">' + esc(state.sponsors[sp].name) + '</span>' +
            '<span class="value">›</span>' +
          '</button>';
      }
    }
    var aboutFeatures = [
      'Сообщество: лента, фотографии и личные сообщения',
      'Время намаза и обратный отсчёт до следующего намаза',
      'Время намаза без интернета',
      'Уведомления о намазе, хадисах дня и пятнице',
      'Азан в момент намаза и прослушивание азана',
      'Хадисы дня и избранное',
      'Дуа из Корана и сунны с озвучкой и отправкой фото или видео',
      'Раздел «Коран»: аяты 78:8 и 2:183 с озвучкой',
      'Тасбих со счётчиком',
      'Азкары утра и вечера со счётчиком',
      'Кибла: компас и мечети рядом',
      'Сторис для Инстаграма',
      'Выбор города и метода расчёта',
      'Выбор пола: мужской или женский',
      'Сохранение и загрузка данных',
      'Спонсоры и помощь Безликим'
    ];
    var aboutChanges = [
      'Запущено сообщество: лента, личные сообщения и настройки видимости',
      'Расписание намаза отправляется карточкой',
      'Дуа можно отправить фото или видео с озвучкой чтеца',
      'Озвучка дуа реальными чтецами',
      'Выбор пола в настройках',
      'Отдельный раздел «Коран» с аятами 78:8 и 2:183',
      'Аят 2:183 «Аль-Бакара» в разделе «Дуа» с озвучкой',
      'Азкары утра и вечера со счётчиком и напоминанием',
      'Фирменные цвета иконок Instagram и WhatsApp',
      'Аят 78:8 в разделе «Дуа» с озвучкой',
      'Транскрипция дуа по нажатию',
      'Спонсоры и связь через Instagram и WhatsApp',
      'Азан в момент намаза и кнопка прослушивания',
      'Уведомления о намазе, хадисах дня и пятнице',
      'Работа без интернета и обновление на экране «Домой»',
      'Сторис для Инстаграма',
      'Мечети рядом и маршрут',
      'Кибла: компас и мечети рядом',
      'Тасбих',
      'Сохранение и загрузка данных'
    ];
    var aboutFeaturesHtml = '';
    for (var af = 0; af < aboutFeatures.length; af++) {
      aboutFeaturesHtml += '<li>' + esc(aboutFeatures[af]) + '</li>';
    }
    var aboutChangesHtml = '';
    for (var ac = 0; ac < aboutChanges.length; ac++) {
      aboutChangesHtml += '<li>' + esc(aboutChanges[ac]) + '</li>';
    }
    root.innerHTML =
      '<button type="button" class="back-btn" id="settingsBack">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<span>Назад</span>' +
      '</button>' +
      '<div class="card">' +
        '<p class="eyebrow">Профиль</p>' +
        '<p class="hint" style="padding:0 0 8px">Пол сохраняется на этом устройстве и в файле данных.</p>' +
        '<div class="segmented" style="display:flex; width:100%">' +
          '<button type="button" data-gender="male" class="' + (state.gender === 'male' ? 'active' : '') + '" style="flex:1; text-align:center">Мужской</button>' +
          '<button type="button" data-gender="female" class="' + (state.gender === 'female' ? 'active' : '') + '" style="flex:1; text-align:center">Женский</button>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Сообщество</p>' +
        '<p class="hint" style="padding:0 0 8px">Лента, фотографии, личные сообщения и настройки видимости.</p>' +
        '<a class="btn gold" href="social.html" style="width:100%; text-decoration:none">Открыть сообщество</a>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Намаз</p>' +
        '<div class="settings-group">' +
          '<button type="button" class="settings-row" id="settingsCity">' +
            '<span>Город для намаза</span><span class="value">' + esc(city.name) + ' ›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsFavorites">' +
            '<span>Избранное</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsHelp">' +
            '<span>Помощь</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsAzkar">' +
            '<span>Азкары утра и вечера</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsQuran">' +
            '<span>Коран</span><span class="value">›</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Метод расчёта</p>' +
        '<div class="settings-group">' + methodRows + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Уведомления</p>' +
        '<div class="settings-group">' +
          '<div class="settings-row">' +
            '<span>Уведомления</span>' +
            '<button type="button" class="switch' + (notifOn ? ' on' : '') + '" id="notifToggle" aria-label="Уведомления"></button>' +
          '</div>' +
        '</div>' +
        '<p class="eyebrow" style="margin-top:16px">Хадисы дня</p>' +
        '<div class="settings-group">' + slotsRows + '</div>' +
        '<button type="button" class="btn small" id="addHadithSlotBtn" style="margin-top:10px">+ Добавить время</button>' +
        '<div class="settings-row" style="margin-top:10px">' +
          '<span>Только избранные хадисы</span>' +
          '<button type="button" class="switch' + (state.hadithNotifFavOnly ? ' on' : '') + '" id="hadithFavToggle" aria-label="Только избранные хадисы"></button>' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">' +
          (canNotify
            ? 'Уведомления приходят, пока сайт открыт или добавлен на экран «Домой»: время намаза, хадисы в выбранное время и каждую пятницу в 13:00 — «Пусть Аллах примет ваш намаз!».'
            : 'Этот браузер не поддерживает уведомления.') +
        '</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Азан</p>' +
        '<div class="settings-group">' +
          '<div class="settings-row">' +
            '<span>Азан в момент намаза</span>' +
            '<button type="button" class="switch' + (state.adhanEnabled ? ' on' : '') + '" id="adhanToggle" aria-label="Азан в момент намаза"></button>' +
          '</div>' +
          '<button type="button" class="btn small" id="adhanPlayBtn" style="align-self:flex-start">' + ICONS.play + '<span>Послушать</span></button>' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">Азан звучит в момент намаза, пока сайт открыт или добавлен на экран «Домой». Если звук не появляется, нажмите «Послушать» один раз.</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Данные</p>' +
        '<p class="hint" style="padding:0 0 8px">Город, метод расчёта, пол, избранные хадисы и дуа, тасбих.</p>' +
        '<div class="settings-group">' +
          '<button type="button" class="btn gold" id="exportDataBtn" style="width:100%">Сохранить данные</button>' +
          '<button type="button" class="btn" id="importDataBtn" style="width:100%">Загрузить данные</button>' +
          '<input type="file" id="importDataInput" accept="application/json,.json" hidden>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Спонсоры</p>' +
        sponsorsHtml +
        '<p class="hint" style="margin-top:10px">Хотите стать спонсором? Напишите нам:</p>' +
        '<div class="sponsor-links" style="margin-top:8px">' +
          '<a class="sponsor-icon-link sponsor-instagram" href="https://ig.me/m/yahya.namaz.app" target="_blank" rel="noopener" aria-label="Написать в Instagram">' + ICONS.instagram + '</a>' +
          '<a class="sponsor-icon-link sponsor-whatsapp" href="https://wa.me/79019198008" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">' + ICONS.whatsapp + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">О Яхье</p>' +
        '<p class="card-text muted">Яхья — намаз, кибла, хадисы, дуа и тасбих. Веб-версия 1.0.</p>' +
        '<details class="about-details">' +
          '<summary>Что умеет</summary>' +
          '<ul class="about-bullets">' + aboutFeaturesHtml + '</ul>' +
        '</details>' +
        '<details class="about-details">' +
          '<summary>Список изменений</summary>' +
          '<ul class="about-bullets">' + aboutChangesHtml + '</ul>' +
        '</details>' +
        '<a class="about-link" style="margin-top:12px" href="https://github.com/yahyanamazapp/YahyaAndroidAPK/releases/latest/download/Yahya.apk" target="_blank" rel="noopener">Скачать версию для Android</a>' +
      '</div>' +
      '<a class="bezlikie-card" href="' + BEZLIKIE_URL + '" target="_blank" rel="noopener" style="text-decoration:none">' +
        '<span class="bezlikie-shield">' + ICONS.shield + '</span>' +
        '<span class="b-text">' +
          '<span class="b-title">Помощь Безликим</span>' +
          '<span class="b-sub">Пожертвование Безликим</span>' +
        '</span>' +
        '<span class="bezlikie-open">Открыть</span>' +
      '</a>';

    var back = document.getElementById('settingsBack');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'prayer';
        render();
      });
    }
    var cityRow = document.getElementById('settingsCity');
    if (cityRow) cityRow.addEventListener('click', openCitySheet);
    var favRow = document.getElementById('settingsFavorites');
    if (favRow) {
      favRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'favorites';
        render();
      });
    }
    var helpRow = document.getElementById('settingsHelp');
    if (helpRow) {
      helpRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'help';
        render();
      });
    }
    var azkarRow = document.getElementById('settingsAzkar');
    if (azkarRow) {
      azkarRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'azkar';
        render();
      });
    }
    var quranRow = document.getElementById('settingsQuran');
    if (quranRow) {
      quranRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'quran';
        render();
      });
    }
    var sponsorButtons = root.querySelectorAll('[data-sponsor]');
    for (var sb = 0; sb < sponsorButtons.length; sb++) {
      sponsorButtons[sb].addEventListener('click', function (event) {
        openSponsorSheet(Number(event.currentTarget.getAttribute('data-sponsor')));
      });
    }
    var methodButtons = root.querySelectorAll('[data-method]');
    for (var m = 0; m < methodButtons.length; m++) {
      methodButtons[m].addEventListener('click', function (event) {
        var id = Number(event.currentTarget.getAttribute('data-method'));
        if (id === state.method) return;
        state.method = id;
        storeSet('method', id);
        state.schedule = [];
        render();
        loadSchedule().then(function () {
          render();
        });
      });
    }
    var genderButtons = root.querySelectorAll('[data-gender]');
    for (var g = 0; g < genderButtons.length; g++) {
      genderButtons[g].addEventListener('click', function (event) {
        var value = event.currentTarget.getAttribute('data-gender') === 'female' ? 'female' : 'male';
        if (value === state.gender) return;
        state.gender = value;
        storeSet('gender', value);
        render();
        toast(value === 'female' ? 'Выбрано: женский' : 'Выбрано: мужской');
      });
    }
    var notifToggle = document.getElementById('notifToggle');
    if (notifToggle) notifToggle.addEventListener('click', toggleNotifications);
    var timeInputs = root.querySelectorAll('[data-slot-index]');
    for (var t = 0; t < timeInputs.length; t++) {
      timeInputs[t].addEventListener('change', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-slot-index'));
        var value = event.currentTarget.value || '';
        var parts = value.split(':');
        if (parts.length !== 2) return;
        var hour = Number(parts[0]);
        var minute = Number(parts[1]);
        if (isNaN(hour) || isNaN(minute)) return;
        var current = normalizeHadithSlots(state.hadithSlots);
        if (!current[index]) return;
        current[index] = { hour: hour, minute: minute };
        state.hadithSlots = current;
        storeSet('hadithSlots', current);
        scheduleNotifications();
      });
    }
    var removeButtons = root.querySelectorAll('[data-slot-remove]');
    for (var r = 0; r < removeButtons.length; r++) {
      removeButtons[r].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-slot-remove'));
        var current = normalizeHadithSlots(state.hadithSlots);
        current.splice(index, 1);
        state.hadithSlots = current;
        storeSet('hadithSlots', current);
        scheduleNotifications();
        render();
      });
    }
    var addSlot = document.getElementById('addHadithSlotBtn');
    if (addSlot) {
      addSlot.addEventListener('click', function () {
        var current = normalizeHadithSlots(state.hadithSlots);
        var used = {};
        for (var j = 0; j < current.length; j++) {
          used[current[j].hour * 60 + current[j].minute] = true;
        }
        var free = 12 * 60;
        for (var hour = 0; hour < 24; hour++) {
          if (!used[hour * 60]) {
            free = hour * 60;
            break;
          }
        }
        current.push({ hour: Math.floor(free / 60), minute: free % 60 });
        state.hadithSlots = current;
        storeSet('hadithSlots', current);
        scheduleNotifications();
        render();
      });
    }
    var hadithFavToggle = document.getElementById('hadithFavToggle');
    if (hadithFavToggle) {
      hadithFavToggle.addEventListener('click', function () {
        state.hadithNotifFavOnly = !state.hadithNotifFavOnly;
        storeSet('hadithNotifFavOnly', state.hadithNotifFavOnly);
        scheduleNotifications();
        render();
      });
    }
    var exportBtn = document.getElementById('exportDataBtn');
    if (exportBtn) exportBtn.addEventListener('click', exportData);
    var adhanToggle = document.getElementById('adhanToggle');
    if (adhanToggle) {
      adhanToggle.addEventListener('click', function () {
        state.adhanEnabled = !state.adhanEnabled;
        storeSet('adhan', state.adhanEnabled);
        scheduleAdhan();
        render();
      });
    }
    var adhanPlayBtn = document.getElementById('adhanPlayBtn');
    if (adhanPlayBtn) {
      adhanPlayBtn.addEventListener('click', function () {
        var label = adhanPlayBtn.querySelector('span');
        var audio = ensureAdhanAudio();
        if (!audio.paused) {
          audio.pause();
          try { audio.currentTime = 0; } catch (e) {}
          if (label) label.textContent = 'Послушать';
          return;
        }
        if (label) label.textContent = 'Загрузка…';
        audio.muted = false;
        try { audio.currentTime = 0; } catch (e) {}
        function resetLabel() {
          if (label) label.textContent = 'Послушать';
        }
        function onEnded() {
          resetLabel();
          audio.removeEventListener('ended', onEnded);
        }
        audio.addEventListener('ended', onEnded);
        var promise = audio.play();
        if (promise && promise.then) {
          promise.then(function () {
            adhanUnlocked = true;
            if (label) label.textContent = 'Остановить';
          }).catch(function () {
            resetLabel();
            toast('Не удалось включить азан');
          });
        } else {
          adhanUnlocked = true;
          if (label) label.textContent = 'Остановить';
        }
      });
    }
    var importBtn = document.getElementById('importDataBtn');
    var importInput = document.getElementById('importDataInput');
    if (importBtn && importInput) {
      importBtn.addEventListener('click', function () {
        importInput.value = '';
        importInput.click();
      });
      importInput.addEventListener('change', function (event) {
        var file = event.target.files && event.target.files[0];
        if (file) importDataFromFile(file);
      });
    }
  }

  function exportData() {
    var targetRaw = Number(state.tasbih.target);
    var target = targetRaw === 100 ? 100 : (targetRaw === 99 ? 99 : 33);
    var data = {
      app: 'yahya-web',
      version: 1,
      savedAt: new Date().toISOString(),
      city: state.cityId,
      method: state.method,
      gender: state.gender || '',
      hadithFavs: getHadithFavs(),
      duaFavs: getDuaFavs(),
      tasbih: {
        count: Math.max(0, Number(state.tasbih.count) || 0),
        target: target
      }
    };
    try {
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'yahya-backup.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      toast('Файл сохранён');
    } catch (e) {
      toast('Не удалось сохранить файл');
    }
  }

  function importDataFromFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || '{}'));
        if (!data || typeof data !== 'object') throw new Error('bad file');
        var reloadSchedule = false;
        if (typeof data.city === 'string') {
          for (var i = 0; i < CITIES.length; i++) {
            if (CITIES[i].id === data.city) {
              if (state.cityId !== data.city) reloadSchedule = true;
              state.cityId = data.city;
              storeSet('city', data.city);
              break;
            }
          }
        }
        if (typeof data.method === 'number') {
          for (var m = 0; m < METHODS.length; m++) {
            if (METHODS[m].id === data.method) {
              if (state.method !== data.method) reloadSchedule = true;
              state.method = data.method;
              storeSet('method', data.method);
              break;
            }
          }
        }
        if (data.gender === 'male' || data.gender === 'female') {
          state.gender = data.gender;
          storeSet('gender', data.gender);
        }
        if (Array.isArray(data.hadithFavs)) {
          var hadiths = [];
          for (var h = 0; h < data.hadithFavs.length; h++) {
            if (typeof data.hadithFavs[h] === 'string' && data.hadithFavs[h]) {
              hadiths.push(data.hadithFavs[h]);
            }
          }
          storeSet('hadithFavs', hadiths);
        }
        if (Array.isArray(data.duaFavs)) {
          var duas = [];
          for (var d = 0; d < data.duaFavs.length; d++) {
            if (typeof data.duaFavs[d] === 'string' && data.duaFavs[d]) {
              duas.push(data.duaFavs[d]);
            }
          }
          storeSet('duaFavs', duas);
        }
        if (data.tasbih && typeof data.tasbih === 'object') {
          var count = Math.max(0, Number(data.tasbih.count) || 0);
          var targetRaw = Number(data.tasbih.target);
          var target = targetRaw === 100 ? 100 : (targetRaw === 99 ? 99 : 33);
          state.tasbih = { count: count, target: target };
          storeSet('tasbih', state.tasbih);
        }
        if (reloadSchedule) {
          state.schedule = [];
          render();
          loadSchedule().then(function () { render(); }).catch(function () {});
        } else {
          render();
        }
        toast('Данные загружены');
      } catch (e) {
        toast('Не удалось загрузить файл');
      }
    };
    reader.onerror = function () {
      toast('Не удалось загрузить файл');
    };
    reader.readAsText(file);
  }

  function clearNotificationTimers() {
    for (var i = 0; i < notificationTimers.length; i++) {
      clearTimeout(notificationTimers[i]);
    }
    notificationTimers = [];
  }

  function scheduleNotifications() {
    clearNotificationTimers();
    if (!state.notifications) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    var now = Date.now();
    var city = currentCity();
    var scheduled = 0;
    for (var i = 0; i < state.schedule.length && scheduled < 10; i++) {
      var prayer = state.schedule[i];
      if (prayer.date <= now) continue;
      var delay = prayer.date - now;
      if (delay > 2140000000) continue;
      scheduled += 1;
      (function (item, wait) {
        var timer = setTimeout(function () {
          try {
            new Notification('Время намаза: ' + item.name, {
              body: city.name + ', ' + cityClock(city, item.date),
              icon: 'assets/logo.png'
            });
          } catch (e) {}
        }, wait + 500);
        notificationTimers.push(timer);
      })(prayer, delay);
    }

    var nowDate = new Date();
    var friday = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate(), 13, 0, 0, 0);
    var daysUntilFriday = (5 - nowDate.getDay() + 7) % 7;
    friday.setDate(friday.getDate() + daysUntilFriday);
    if (friday.getTime() <= nowDate.getTime()) friday.setDate(friday.getDate() + 7);
    var fridayDelay = friday.getTime() - nowDate.getTime();
    if (fridayDelay > 0 && fridayDelay < 2140000000) {
      var fridayTimer = setTimeout(function () {
        try {
          new Notification('🤲 Пусть Аллах примет ваш намаз!', {
            body: 'Пятничная молитва — Джума. Сегодня лучший день для суры «Аль-Кахф» и салаватов.',
            icon: 'assets/logo.png'
          });
        } catch (e) {}
        scheduleNotifications();
      }, fridayDelay);
      notificationTimers.push(fridayTimer);
    }

    scheduleHadithNotifications(now);
    scheduleAzkarNotifications(now);
  }

  function scheduleAzkarNotifications(now) {
    if (!state.azkarNotif) return;
    var slots = [
      {
        hour: state.azkarMorning.hour,
        minute: state.azkarMorning.minute,
        title: 'Азкары утра',
        body: 'Пора читать утренние азкары — с транскрипцией и счётчиком.'
      },
      {
        hour: state.azkarEvening.hour,
        minute: state.azkarEvening.minute,
        title: 'Азкары вечера',
        body: 'Пора читать вечерние азкары — с транскрипцией и счётчиком.'
      }
    ];
    var base = new Date(now);
    for (var dayOffset = 0; dayOffset < 2; dayOffset++) {
      for (var s = 0; s < slots.length; s++) {
        var slot = slots[s];
        var when = new Date(
          base.getFullYear(),
          base.getMonth(),
          base.getDate() + dayOffset,
          slot.hour,
          slot.minute,
          0,
          0
        );
        if (when.getTime() <= now) continue;
        var delay = when.getTime() - now;
        if (delay > 2140000000) continue;
        (function (title, body, wait) {
          var timer = setTimeout(function () {
            try {
              new Notification(title, {
                body: body,
                icon: 'assets/logo.png'
              });
            } catch (e) {}
            scheduleNotifications();
          }, wait);
          notificationTimers.push(timer);
        })(slot.title, slot.body, delay);
      }
    }
  }

  function scheduleHadithNotifications(now) {
    var slots = normalizeHadithSlots(state.hadithSlots);
    if (!slots.length || !state.hadiths.length) return;
    var pool = state.hadiths.slice();
    if (state.hadithNotifFavOnly) {
      var favs = getHadithFavs();
      var chosen = state.hadiths.filter(function (item) {
        return favs.indexOf(item) !== -1;
      });
      if (chosen.length) pool = chosen;
    }
    if (!pool.length) return;
    var sorted = slots.slice().sort(function (a, b) {
      return (a.hour * 60 + a.minute) - (b.hour * 60 + b.minute);
    });
    var base = new Date(now);
    var startOfYear = new Date(base.getFullYear(), 0, 0);
    var dayNumber = Math.floor((base.getTime() - startOfYear.getTime()) / 86400000) || 1;
    var index = (dayNumber * sorted.length) % pool.length;
    for (var dayOffset = 0; dayOffset < 2; dayOffset++) {
      for (var s = 0; s < sorted.length; s++) {
        var slot = sorted[s];
        var when = new Date(
          base.getFullYear(),
          base.getMonth(),
          base.getDate() + dayOffset,
          slot.hour,
          slot.minute,
          0,
          0
        );
        if (when.getTime() <= now) {
          index += 1;
          continue;
        }
        var delay = when.getTime() - now;
        if (delay > 2140000000) {
          index += 1;
          continue;
        }
        var text = pool[index % pool.length];
        index += 1;
        (function (hadithText, wait) {
          var timer = setTimeout(function () {
            try {
              new Notification('Хадис из «Сахих аль-Бухари»', {
                body: hadithText,
                icon: 'assets/logo.png'
              });
            } catch (e) {}
            scheduleNotifications();
          }, wait);
          notificationTimers.push(timer);
        })(text, delay);
      }
    }
  }

  var adhanTimers = [];
  var adhanAudio = null;
  var adhanUnlocked = false;

  function clearAdhanTimers() {
    for (var i = 0; i < adhanTimers.length; i++) {
      clearTimeout(adhanTimers[i]);
    }
    adhanTimers = [];
  }

  function ensureAdhanAudio() {
    if (!adhanAudio) {
      adhanAudio = new Audio();
      adhanAudio.preload = 'auto';
      adhanAudio.src = 'assets/adhan.mp3';
      adhanAudio.load();
    }
    return adhanAudio;
  }

  function playAdhan() {
    try {
      var audio = ensureAdhanAudio();
      audio.muted = false;
      try { audio.currentTime = 0; } catch (e) {}
      var promise = audio.play();
      if (promise && promise.then) {
        promise.then(function () { adhanUnlocked = true; }).catch(function () {});
      } else {
        adhanUnlocked = true;
      }
    } catch (e) {}
  }

  function unlockAdhanAudio(event) {
    if (adhanUnlocked) return;
    if (event && event.target && event.target.closest && event.target.closest('#adhanPlayBtn')) return;
    try {
      var audio = ensureAdhanAudio();
      audio.muted = true;
      var promise = audio.play();
      if (promise && promise.then) {
        promise.then(function () {
          adhanUnlocked = true;
          if (audio.muted) {
            audio.pause();
            try { audio.currentTime = 0; } catch (e) {}
          }
          audio.muted = false;
        }).catch(function () {
          audio.muted = false;
        });
      } else {
        adhanUnlocked = true;
        audio.pause();
        try { audio.currentTime = 0; } catch (e) {}
        audio.muted = false;
      }
    } catch (e) {}
  }

  function scheduleAdhan() {
    clearAdhanTimers();
    if (!state.adhanEnabled) return;
    var now = Date.now();
    var scheduled = 0;
    for (var i = 0; i < state.schedule.length && scheduled < 12; i++) {
      var prayer = state.schedule[i];
      if (prayer.date <= now) continue;
      var delay = prayer.date - now;
      if (delay > 2140000000) continue;
      scheduled += 1;
      (function (wait) {
        var timer = setTimeout(function () {
          playAdhan();
          scheduleAdhan();
        }, wait);
        adhanTimers.push(timer);
      })(delay);
    }
  }

  function toggleNotifications() {
    if (typeof Notification === 'undefined') {
      toast('Уведомления не поддерживаются');
      return;
    }
    if (state.notifications) {
      state.notifications = false;
      storeSet('notifications', false);
      clearNotificationTimers();
      render();
      return;
    }
    var request = Notification.permission === 'granted'
      ? Promise.resolve('granted')
      : Notification.requestPermission();
    request.then(function (permission) {
      if (permission !== 'granted') {
        toast('Разрешите уведомления в настройках браузера');
        return;
      }
      state.notifications = true;
      storeSet('notifications', true);
      scheduleNotifications();
      render();
    }).catch(function () {
      toast('Не удалось включить уведомления');
    });
  }

  // MARK: - City sheet

  function distanceKm(lat1, lon1, lat2, lon2) {
    var rad = Math.PI / 180;
    var r = 6371;
    var dLat = (lat2 - lat1) * rad;
    var dLon = (lon2 - lon1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * r * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function nearestCity(lat, lon) {
    var best = null;
    var bestDistance = Infinity;
    for (var i = 0; i < CITIES.length; i++) {
      var distance = distanceKm(lat, lon, CITIES[i].lat, CITIES[i].lon);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = CITIES[i];
      }
    }
    return best;
  }

  function locateNearestCity() {
    if (!navigator.geolocation) {
      toast('Геолокация недоступна');
      return;
    }
    var button = document.getElementById('locateCityBtn');
    if (button) {
      button.disabled = true;
      button.textContent = 'Определяю…';
    }
    function restore() {
      if (button) {
        button.disabled = false;
        button.textContent = 'Определить местоположение';
      }
    }
    navigator.geolocation.getCurrentPosition(function (position) {
      restore();
      var city = nearestCity(position.coords.latitude, position.coords.longitude);
      if (!city) {
        toast('Не удалось определить город');
        return;
      }
      selectCity(city.id);
      toast('Город: ' + city.name);
    }, function () {
      restore();
      toast('Не удалось определить местоположение');
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
  }

  function renderCityList() {
    var list = document.getElementById('cityList');
    var search = document.getElementById('citySearch');
    if (!list) return;
    var query = norm(search ? search.value : '');
    var html = '';
    for (var i = 0; i < CITIES.length; i++) {
      var city = CITIES[i];
      if (query && norm(city.name).indexOf(query) === -1) continue;
      html += '<button type="button" class="city-option' + (city.id === state.cityId ? ' selected' : '') +
        '" data-city="' + city.id + '">' + esc(city.name) + '</button>';
    }
    if (!html) html = '<div class="empty">Город не найден</div>';
    list.innerHTML = html;
    var options = list.querySelectorAll('[data-city]');
    for (var j = 0; j < options.length; j++) {
      options[j].addEventListener('click', function (event) {
        selectCity(event.currentTarget.getAttribute('data-city'));
      });
    }
  }

  function selectCity(cityId) {
    for (var i = 0; i < CITIES.length; i++) {
      if (CITIES[i].id === cityId) {
        state.cityId = cityId;
        storeSet('city', cityId);
        break;
      }
    }
    closeCitySheet();
    state.schedule = [];
    render();
    loadSchedule().then(function () {
      render();
    });
  }

  function openCitySheet() {
    var sheet = document.getElementById('sheet');
    if (!sheet) return;
    sheet.hidden = false;
    var search = document.getElementById('citySearch');
    if (search) search.value = '';
    renderCityList();
    if (search) search.focus();
  }

  function closeCitySheet() {
    var sheet = document.getElementById('sheet');
    if (sheet) sheet.hidden = true;
  }

  // MARK: - Sponsor sheet

  function sponsorLinksHtml(sponsor) {
    if (!sponsor || !Array.isArray(sponsor.links)) return '';
    var html = '';
    for (var i = 0; i < sponsor.links.length; i++) {
      var link = sponsor.links[i];
      if (!link || !link.url) continue;
      var title = link.title || 'Ссылка';
      var lower = title.toLowerCase();
      var icon = null;
      var cls = '';
      if (lower.indexOf('instagram') !== -1) {
        icon = ICONS.instagram;
        cls = ' sponsor-instagram';
      } else if (lower.indexOf('whatsapp') !== -1) {
        icon = ICONS.whatsapp;
        cls = ' sponsor-whatsapp';
      }
      if (icon) {
        html += '<a class="sponsor-icon-link' + cls + '" href="' + esc(link.url) + '" target="_blank" rel="noopener" aria-label="' +
          esc(title) + '">' + icon + '</a>';
      } else {
        html += '<a class="btn small" href="' + esc(link.url) + '" target="_blank" rel="noopener">' +
          esc(title) + '</a>';
      }
    }
    return html;
  }

  function openSponsorSheet(index) {
    var sponsor = state.sponsors[index];
    if (!sponsor) return;
    var sheet = document.getElementById('sponsorSheet');
    var title = document.getElementById('sponsorSheetTitle');
    var body = document.getElementById('sponsorSheetBody');
    if (!sheet || !body) return;
    if (title) title.textContent = sponsor.name;
    var html = '';
    if (sponsor.phone) {
      var tel = String(sponsor.phone).replace(/[^+\d]/g, '');
      html += '<div class="sponsor-detail-row">' +
        '<span class="sponsor-detail-label">Телефон</span>' +
        '<a class="sponsor-detail-value" href="tel:' + esc(tel) + '">' + esc(sponsor.phone) + '</a>' +
      '</div>';
    }
    if (sponsor.address) {
      html += '<div class="sponsor-detail-row">' +
        '<span class="sponsor-detail-label">Адрес</span>' +
        '<span class="sponsor-detail-value">' + esc(sponsor.address) + '</span>' +
      '</div>';
    }
    var linksHtml = sponsorLinksHtml(sponsor);
    if (linksHtml) {
      html += '<div class="sponsor-detail-row">' +
        '<span class="sponsor-detail-label">Написать</span>' +
        '<div class="sponsor-links">' + linksHtml + '</div>' +
      '</div>';
    }
    body.innerHTML = html || '<p class="hint">Пока нет подробностей</p>';
    sheet.hidden = false;
  }

  function closeSponsorSheet() {
    var sheet = document.getElementById('sponsorSheet');
    if (sheet) sheet.hidden = true;
  }

  // MARK: - Data and boot

  function fetchJson(path, fallback) {
    return fetch(path)
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        return res.json();
      })
      .catch(function () {
        return fallback;
      });
  }

  function loadContentData() {
    return Promise.all([
      fetchJson('data/hadiths.json', FALLBACK_HADITHS),
      fetchJson('data/hadith_extras.json', []),
      fetchJson('data/duas.json', []),
      fetchJson('data/sponsors.json', FALLBACK_SPONSORS),
      fetchJson('data/azkar.json', [])
    ]).then(function (results) {
      var hadiths = results[0];
      state.hadiths = Array.isArray(hadiths)
        ? hadiths.filter(function (item) { return typeof item === 'string' && item.trim(); })
        : FALLBACK_HADITHS.slice();
      var extras = results[1];
      var map = {};
      if (Array.isArray(extras)) {
        extras.forEach(function (item) {
          if (item && typeof item.index === 'number' && item.arabic && item.transcription) {
            map[item.index] = item;
          }
        });
      }
      state.extras = map;
      var duas = results[2];
      state.duas = Array.isArray(duas) ? duas : [];
      var sponsors = results[3];
      if (Array.isArray(sponsors)) {
        state.sponsors = sponsors.filter(function (item) {
          return item && typeof item.name === 'string' && item.name && Array.isArray(item.links);
        });
      }
      var azkars = results[4];
      state.azkars = Array.isArray(azkars) ? azkars.filter(function (item) {
        return item && typeof item.id === 'string' && item.id && item.arabic && item.transcription && Number(item.count) > 0;
      }).map(function (item) {
        return {
          id: item.id,
          period: item.period === 'morning' || item.period === 'evening' ? item.period : 'both',
          title: item.title || 'Зикр',
          arabic: item.arabic,
          transcription: item.transcription,
          translation: item.translation || '',
          count: Math.max(1, Math.floor(Number(item.count) || 1)),
          source: item.source || ''
        };
      }) : [];
    });
  }

  function bindUI() {
    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function (event) {
        var tab = event.currentTarget.getAttribute('data-tab');
        if (!tab || tab === state.tab) return;
        state.tab = tab;
        render();
      });
    }
    var cityButton = document.getElementById('cityButton');
    if (cityButton) cityButton.addEventListener('click', openCitySheet);
    var brandName = document.querySelector('.brand-name');
    var brandLogo = document.querySelector('.brand-logo');
    var brandHome = function (event) {
      if (event) event.preventDefault();
      window.location.reload();
    };
    if (brandName) {
      brandName.setAttribute('role', 'button');
      brandName.setAttribute('tabindex', '0');
      brandName.addEventListener('click', brandHome);
      brandName.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') brandHome(event);
      });
    }
    if (brandLogo) {
      brandLogo.setAttribute('role', 'button');
      brandLogo.setAttribute('tabindex', '0');
      brandLogo.addEventListener('click', brandHome);
      brandLogo.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') brandHome(event);
      });
    }
    var settingsButton = document.getElementById('settingsButton');
    if (settingsButton) {
      settingsButton.addEventListener('click', function () {
        if (state.tab === 'settings') {
          state.tab = state.prevTab || 'prayer';
        } else {
          state.prevTab = state.tab;
          state.tab = 'settings';
        }
        render();
      });
    }
    var favoritesButton = document.getElementById('favoritesButton');
    if (favoritesButton) {
      favoritesButton.addEventListener('click', function () {
        if (state.tab === 'favorites') {
          state.tab = state.prevTab || 'prayer';
        } else {
          state.prevTab = state.tab;
          state.tab = 'favorites';
        }
        render();
      });
    }
    var closeSheet = document.getElementById('closeSheet');
    if (closeSheet) closeSheet.addEventListener('click', closeCitySheet);
    var sheet = document.getElementById('sheet');
    if (sheet) {
      sheet.addEventListener('click', function (event) {
        if (event.target === sheet) closeCitySheet();
      });
    }
    var search = document.getElementById('citySearch');
    if (search) search.addEventListener('input', renderCityList);
    var locateBtn = document.getElementById('locateCityBtn');
    if (locateBtn) locateBtn.addEventListener('click', locateNearestCity);

    var closeMosque = document.getElementById('closeMosqueSheet');
    if (closeMosque) closeMosque.addEventListener('click', closeMosqueSheet);
    var mosqueSheet = document.getElementById('mosqueSheet');
    if (mosqueSheet) {
      mosqueSheet.addEventListener('click', function (event) {
        if (event.target === mosqueSheet) closeMosqueSheet();
      });
    }
    var closeSponsor = document.getElementById('closeSponsorSheet');
    if (closeSponsor) closeSponsor.addEventListener('click', closeSponsorSheet);
    var sponsorSheet = document.getElementById('sponsorSheet');
    if (sponsorSheet) {
      sponsorSheet.addEventListener('click', function (event) {
        if (event.target === sponsorSheet) closeSponsorSheet();
      });
    }
    var addMosqueBtn = document.getElementById('addMosqueBtn');
    if (addMosqueBtn) {
      addMosqueBtn.addEventListener('click', function () {
        var form = document.getElementById('mosqueAddForm');
        var cityInput = document.getElementById('mosqueCityInput');
        var nameInput = document.getElementById('mosqueNameInput');
        var addrInput = document.getElementById('mosqueAddressInput');
        if (form) form.hidden = false;
        addMosqueBtn.hidden = true;
        if (cityInput) cityInput.value = currentCity().name;
        if (nameInput) nameInput.value = '';
        if (addrInput) addrInput.value = '';
        if (nameInput) nameInput.focus();
      });
    }
    var cancelMosque = document.getElementById('cancelMosqueBtn');
    if (cancelMosque) {
      cancelMosque.addEventListener('click', function () {
        var form = document.getElementById('mosqueAddForm');
        if (form) form.hidden = true;
        var addBtn = document.getElementById('addMosqueBtn');
        if (addBtn) addBtn.hidden = false;
      });
    }
    var saveMosque = document.getElementById('saveMosqueBtn');
    if (saveMosque) saveMosque.addEventListener('click', saveNewMosque);

    state.ticker = setInterval(updateCountdown, 1000);
  }

  function updateServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    }
  }

  function checkForUpdate() {
    if (navigator.onLine === false) return;
    fetch('app.js?check=' + Date.now(), { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        return res.text();
      })
      .then(function (text) {
        var hash = 0;
        for (var i = 0; i < text.length; i++) {
          hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
        }
        var stored = storeGet('appHash', null);
        if (stored === null) {
          storeSet('appHash', hash);
          return;
        }
        if (stored !== hash) {
          storeSet('appHash', hash);
          window.location.reload();
        }
      })
      .catch(function () {});
  }

  function boot() {
    bindUI();
    render();
    document.addEventListener('click', unlockAdhanAudio, { once: true, capture: true });
    document.addEventListener('touchstart', unlockAdhanAudio, { once: true, capture: true, passive: true });
    if ('serviceWorker' in navigator) {
      var hadController = !!navigator.serviceWorker.controller;
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (hadController && !reloaded) {
          reloaded = true;
          window.location.reload();
        }
      });
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        checkForUpdate();
        updateServiceWorker();
      }
    });
    window.addEventListener('pageshow', function () { checkForUpdate(); });
    window.addEventListener('focus', function () { checkForUpdate(); });
    window.addEventListener('online', function () {
      checkForUpdate();
      updateServiceWorker();
    });
    setInterval(function () {
      if (document.visibilityState === 'visible') checkForUpdate();
    }, 120000);
    checkForUpdate();
    window.addEventListener('online', function () {
      loadSchedule().then(function () {
        render();
      }).catch(function () {});
    });
    loadContentData().then(function () {
      render();
    });
    loadSchedule().then(function () {
      render();
    }).catch(function () {
      render();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
