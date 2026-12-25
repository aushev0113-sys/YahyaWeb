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

  var ICONS = {
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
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

  var state = {
    cityId: storeGet('city', 'nazran'),
    method: storeGet('method', 1),
    notifications: storeGet('notifications', false),
    tab: 'prayer',
    prevTab: 'prayer',
    schedule: [],
    nextAt: 0,
    hadiths: [],
    extras: {},
    duas: [],
    hadithQuery: '',
    hadithFavOnly: false,
    duaQuery: '',
    duaFavOnly: false,
    tasbih: storeGet('tasbih', { count: 0, target: 33 }),
    heading: null,
    ticker: 0,
    compassBound: false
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
        return fetchAladhan(city, day).then(function (fetched) {
          var timings = fetched || localTimings(city, day);
          writeTimingCache(city, day, timings);
          appendDay(all, timings);
        });
      });
    });
    return chain.then(function () {
      all.sort(function (a, b) { return a.date - b.date; });
      state.schedule = all;
      scheduleNotifications();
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

  function qiblaBearing(city) {
    var rad = Math.PI / 180;
    var lat1 = city.lat * rad;
    var lat2 = KAABA.lat * rad;
    var dLon = (KAABA.lon - city.lon) * rad;
    var y = Math.sin(dLon) * Math.cos(lat2);
    var x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
    return ((Math.atan2(y, x) / rad) + 360) % 360;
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
    var view = document.getElementById('view');
    if (!view) return;
    if (state.tab === 'settings') renderSettings(view);
    else if (state.tab === 'prayer') renderPrayer(view);
    else if (state.tab === 'qibla') renderQibla(view);
    else if (state.tab === 'hadiths') renderHadiths(view);
    else if (state.tab === 'duas') renderDuas(view);
    else renderTasbih(view);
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
    for (var j = 0; j < state.schedule.length; j++) {
      var prayer = state.schedule[j];
      if (cityDayKey(city, new Date(prayer.date)) !== todayKey) continue;
      var isNext = prayer.date === next.date;
      var isPast = prayer.date <= now;
      var cls = 'time-row' + (isNext ? ' next' : '') + (isPast && !isNext ? ' past' : '');
      rows += '<div class="' + cls + '"><span class="name">' + esc(prayer.name) +
        '</span><span class="clock">' + cityClock(city, prayer.date) + '</span></div>';
    }
    var hadith = hadithOfDay();
    var favs = getHadithFavs();
    var isFav = favs.indexOf(hadith) !== -1;
    var extra = state.extras[state.hadiths.indexOf(hadith)];
    var arabicBlock = '';
    if (extra) {
      arabicBlock = '<p class="arabic">' + esc(extra.arabic) + '</p>' +
        '<p class="transcription">' + esc(extra.transcription) + '</p>' +
        '<p class="eyebrow" style="margin-top:0">' + esc(extra.note) + '</p>';
    }
    var total = next.date - (prev ? prev.date : now);
    var elapsed = prev ? now - prev.date : 0;
    var frac = total > 0 ? Math.max(0, Math.min(1, elapsed / total)) : 0;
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
        '<p class="eyebrow">Время намаза сегодня</p>' +
        '<div class="times">' + rows + '</div>' +
      '</div>' +
      (hadith ?
      '<div class="card">' +
        '<p class="eyebrow">Хадис дня</p>' +
        arabicBlock +
        '<p class="card-text">' + esc(hadith) + '</p>' +
        '<p class="card-source">' + esc(hadithSource(hadith)) + '</p>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" id="homeShare">' + ICONS.share + '<span>Поделиться</span></button>' +
          '<button type="button" class="icon-btn favorite-btn' + (isFav ? ' active' : '') + '" id="homeFav" aria-label="В избранное">' + (isFav ? ICONS.heartFill : ICONS.heart) + '</button>' +
        '</div>' +
      '</div>' : '');

    var shareBtn = document.getElementById('homeShare');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        shareText(hadith + '\n\n' + hadithSource(hadith));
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
  }

  function renderQibla(root) {
    var city = currentCity();
    var bearing = qiblaBearing(city);
    root.innerHTML =
      '<div class="card qibla-wrap">' +
        '<div class="compass" id="compass">' +
          '<div class="compass-dial" id="compassDial"></div>' +
          '<div class="compass-arrow" id="compassArrow">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 19 21l-7-4-7 4Z" fill="currentColor"/></svg>' +
          '</div>' +
          '<div class="compass-center"></div>' +
        '</div>' +
        '<div class="big-degree">' + Math.round(bearing) + '°</div>' +
        '<p class="muted" style="text-align:center;margin:0">Направление киблы для города ' + esc(city.name) +
        ' — ' + Math.round(bearing) + '° по часовой стрелке от севера. ' +
        'Держите телефон ровно и поворачивайтесь, пока стрелка не совпадёт с меткой сверху.</p>' +
        '<button type="button" class="btn gold" id="compassBtn">Включить компас</button>' +
      '</div>';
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
    applyHeading();
  }

  function drawCompassDial() {
    var dial = document.getElementById('compassDial');
    if (!dial) return;
    var html = '';
    for (var deg = 0; deg < 360; deg += 10) {
      var cardinal = deg % 90 === 0;
      html += '<span class="compass-mark' + (cardinal ? ' cardinal' : '') +
        '" style="transform: rotate(' + deg + 'deg) translateY(-134px)"></span>';
    }
    var labels = ['С', 'В', 'Ю', 'З'];
    for (var i = 0; i < labels.length; i++) {
      var angle = i * 90;
      html += '<span class="compass-degree" style="transform: rotate(' + angle + 'deg) translateY(-110px) rotate(' + (-angle) + 'deg)">' +
        labels[i] + '</span>';
    }
    dial.innerHTML = html;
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
    if (state.heading === null) {
      arrow.style.transform = 'rotate(' + qiblaBearing(currentCity()) + 'deg)';
      return;
    }
    var heading = state.heading;
    dial.style.transform = 'rotate(' + (-heading) + 'deg)';
    arrow.style.transform = 'rotate(' + (qiblaBearing(currentCity()) - heading) + 'deg)';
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
            '<button type="button" class="btn small" data-share="' + i + '">' + ICONS.share + '<span>Поделиться</span></button>' +
            '<button type="button" class="icon-btn favorite-btn' + (fav ? ' active' : '') + '" data-fav="' + i + '" aria-label="В избранное">' + (fav ? ICONS.heartFill : ICONS.heart) + '</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">' + (state.hadithFavOnly ? 'В избранном пока пусто. Отметьте хадис сердечком.' : 'Ничего не найдено.') + '</div>';
    }
    list.innerHTML = html;
    var shareButtons = list.querySelectorAll('[data-share]');
    for (var s = 0; s < shareButtons.length; s++) {
      shareButtons[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-share'));
        var value = state.hadiths[index];
        shareText(value + '\n\n' + hadithSource(value));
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
          '<p class="arabic">' + esc(dua.arabic || '') + '</p>' +
          (dua.transcription ? '<p class="transcription">' + esc(dua.transcription) + '</p>' : '') +
          '<p class="card-text">' + esc(dua.translation || '') + '</p>' +
          (dua.source ? '<p class="card-source">' + esc(dua.source) + '</p>' : '') +
          '<div class="card-actions">' +
            '<button type="button" class="btn small" data-dua-share="' + i + '">' + ICONS.share + '<span>Поделиться</span></button>' +
            '<button type="button" class="icon-btn favorite-btn' + (fav ? ' active' : '') + '" data-dua-fav="' + i + '" aria-label="В избранное">' + (fav ? ICONS.heartFill : ICONS.heart) + '</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">' + (state.duaFavOnly ? 'В избранном пока пусто. Отметьте дуа сердечком.' : 'Ничего не найдено.') + '</div>';
    }
    list.innerHTML = html;
    var shareButtons = list.querySelectorAll('[data-dua-share]');
    for (var s = 0; s < shareButtons.length; s++) {
      shareButtons[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-dua-share'));
        var dua = state.duas[index];
        shareText([dua.arabic, dua.transcription, dua.translation, dua.source].filter(Boolean).join('\n\n'));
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

  function renderTasbih(root) {
    var target = state.tasbih.target === 99 ? 99 : 33;
    var count = Math.max(0, Number(state.tasbih.count) || 0);
    state.tasbih = { count: count, target: target };
    var frac = Math.min(1, count / target);
    root.innerHTML =
      '<div class="tasbih-wrap">' +
        '<div class="segmented">' +
          '<button type="button" data-target="33" class="' + (target === 33 ? 'active' : '') + '">33</button>' +
          '<button type="button" data-target="99" class="' + (target === 99 ? 'active' : '') + '">99</button>' +
        '</div>' +
        '<button type="button" class="tasbih-circle" id="tasbihTap" aria-label="Увеличить счёт">' +
          '<svg class="tasbih-ring" viewBox="0 0 260 260" aria-hidden="true">' +
            '<circle cx="130" cy="130" r="' + TASBIH_RADIUS + '" fill="none" stroke="rgba(233,195,117,0.14)" stroke-width="7"></circle>' +
            '<circle class="tasbih-progress" id="tasbihRing" cx="130" cy="130" r="' + TASBIH_RADIUS + '" stroke-dasharray="' + TASBIH_LENGTH + '" stroke-dashoffset="' + (TASBIH_LENGTH * (1 - frac)) + '"></circle>' +
          '</svg>' +
          '<span class="tasbih-inner">' +
            '<span class="tasbih-count" id="tasbihCount">' + count + '</span>' +
            '<span class="tasbih-label">Субхана-Ллах</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="btn" id="tasbihReset">Сбросить</button>' +
      '</div>';

    var tap = document.getElementById('tasbihTap');
    tap.addEventListener('click', function () {
      state.tasbih.count += 1;
      storeSet('tasbih', state.tasbih);
      var countEl = document.getElementById('tasbihCount');
      if (countEl) countEl.textContent = String(state.tasbih.count);
      var ring = document.getElementById('tasbihRing');
      if (ring) {
        var value = Math.min(1, state.tasbih.count / state.tasbih.target);
        ring.style.strokeDashoffset = String(TASBIH_LENGTH * (1 - value));
      }
      if (state.tasbih.count === state.tasbih.target) {
        if (navigator.vibrate) navigator.vibrate(60);
      }
    });

    var reset = document.getElementById('tasbihReset');
    reset.addEventListener('click', function () {
      state.tasbih.count = 0;
      storeSet('tasbih', state.tasbih);
      render();
    });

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
    root.innerHTML =
      '<button type="button" class="back-btn" id="settingsBack">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<span>Назад</span>' +
      '</button>' +
      '<div class="card">' +
        '<p class="eyebrow">Намаз</p>' +
        '<div class="settings-group">' +
          '<button type="button" class="settings-row" id="settingsCity">' +
            '<span>Город для намаза</span><span class="value">' + esc(city.name) + ' ›</span>' +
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
            '<span>Намаз в момент начала</span>' +
            '<button type="button" class="switch' + (notifOn ? ' on' : '') + '" id="notifToggle" aria-label="Уведомления о намазе"></button>' +
          '</div>' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">' +
          (canNotify
            ? 'Уведомления приходят, пока сайт открыт или добавлен на экран «Домой».'
            : 'Этот браузер не поддерживает уведомления.') +
        '</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">О приложении</p>' +
        '<p class="card-text muted">Яхья — намаз, кибла, хадисы, дуа и тасбих. Веб-версия 1.0.</p>' +
        '<a class="about-link" style="margin-top:12px" href="https://github.com/aushev0113-sys/YahyaAndroidAPK/releases/latest/download/Yahya.apk" target="_blank" rel="noopener">Скачать версию для Android</a>' +
      '</div>';

    var back = document.getElementById('settingsBack');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'prayer';
        render();
      });
    }
    var cityRow = document.getElementById('settingsCity');
    if (cityRow) cityRow.addEventListener('click', openCitySheet);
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
    var notifToggle = document.getElementById('notifToggle');
    if (notifToggle) notifToggle.addEventListener('click', toggleNotifications);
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
              body: city.name + ', ' + cityClock(city, item.date)
            });
          } catch (e) {}
        }, wait + 500);
        notificationTimers.push(timer);
      })(prayer, delay);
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
      fetchJson('data/duas.json', [])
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

    state.ticker = setInterval(updateCountdown, 1000);
  }

  function boot() {
    bindUI();
    render();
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
