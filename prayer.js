/* =========================================================
   prayer.js — Pakistan Prayer Times & Ramadan 2026 Calendar
   ========================================================= */

// ── Pakistan Prayer Times (monthly averages, PKT UTC+5) ──────────
const PRAYER_DB = {
    lahore: [
        { fajr: '5:47', sunrise: '7:10', dhuhr: '12:13', asr: '3:27', maghrib: '5:15', isha: '6:39' },// Jan
        { fajr: '5:31', sunrise: '6:56', dhuhr: '12:13', asr: '3:44', maghrib: '5:30', isha: '6:52' },// Feb
        { fajr: '5:05', sunrise: '6:30', dhuhr: '12:05', asr: '3:52', maghrib: '5:39', isha: '7:01' },// Mar
        { fajr: '4:30', sunrise: '5:56', dhuhr: '11:54', asr: '3:58', maghrib: '5:52', isha: '7:11' },// Apr
        { fajr: '3:57', sunrise: '5:25', dhuhr: '11:45', asr: '4:05', maghrib: '6:05', isha: '7:22' },// May
        { fajr: '3:37', sunrise: '5:08', dhuhr: '11:42', asr: '4:09', maghrib: '6:16', isha: '7:32' },// Jun
        { fajr: '3:41', sunrise: '5:12', dhuhr: '11:46', asr: '4:08', maghrib: '6:19', isha: '7:34' },// Jul
        { fajr: '4:00', sunrise: '5:28', dhuhr: '11:50', asr: '4:03', maghrib: '6:12', isha: '7:28' },// Aug
        { fajr: '4:22', sunrise: '5:47', dhuhr: '11:51', asr: '3:54', maghrib: '5:55', isha: '7:12' },// Sep
        { fajr: '4:45', sunrise: '6:08', dhuhr: '11:52', asr: '3:42', maghrib: '5:36', isha: '6:54' },// Oct
        { fajr: '5:11', sunrise: '6:34', dhuhr: '11:55', asr: '3:30', maghrib: '5:16', isha: '6:38' },// Nov
        { fajr: '5:36', sunrise: '7:01', dhuhr: '12:05', asr: '3:21', maghrib: '5:10', isha: '6:33' } // Dec
    ],
    karachi: [
        { fajr: '5:45', sunrise: '7:01', dhuhr: '12:22', asr: '3:42', maghrib: '5:44', isha: '7:03' },
        { fajr: '5:30', sunrise: '6:48', dhuhr: '12:22', asr: '3:56', maghrib: '5:57', isha: '7:14' },
        { fajr: '5:05', sunrise: '6:25', dhuhr: '12:16', asr: '4:02', maghrib: '6:07', isha: '7:22' },
        { fajr: '4:33', sunrise: '5:54', dhuhr: '12:07', asr: '4:05', maghrib: '6:19', isha: '7:31' },
        { fajr: '4:04', sunrise: '5:28', dhuhr: '11:58', asr: '4:08', maghrib: '6:29', isha: '7:41' },
        { fajr: '3:47', sunrise: '5:14', dhuhr: '11:54', asr: '4:10', maghrib: '6:35', isha: '7:48' },
        { fajr: '3:51', sunrise: '5:17', dhuhr: '11:57', asr: '4:11', maghrib: '6:38', isha: '7:51' },
        { fajr: '4:08', sunrise: '5:31', dhuhr: '12:01', asr: '4:08', maghrib: '6:33', isha: '7:45' },
        { fajr: '4:28', sunrise: '5:48', dhuhr: '12:01', asr: '4:01', maghrib: '6:14', isha: '7:28' },
        { fajr: '4:49', sunrise: '6:06', dhuhr: '12:01', asr: '3:51', maghrib: '5:57', isha: '7:10' },
        { fajr: '5:13', sunrise: '6:29', dhuhr: '12:03', asr: '3:41', maghrib: '5:38', isha: '6:54' },
        { fajr: '5:36', sunrise: '6:52', dhuhr: '12:13', asr: '3:35', maghrib: '5:35', isha: '6:51' }
    ],
    islamabad: [
        { fajr: '5:40', sunrise: '7:06', dhuhr: '12:10', asr: '3:24', maghrib: '5:14', isha: '6:38' },
        { fajr: '5:24', sunrise: '6:51', dhuhr: '12:10', asr: '3:41', maghrib: '5:29', isha: '6:51' },
        { fajr: '4:58', sunrise: '6:25', dhuhr: '12:02', asr: '3:49', maghrib: '5:38', isha: '7:01' },
        { fajr: '4:23', sunrise: '5:51', dhuhr: '11:51', asr: '3:56', maghrib: '5:50', isha: '7:10' },
        { fajr: '3:50', sunrise: '5:20', dhuhr: '11:42', asr: '4:02', maghrib: '6:03', isha: '7:21' },
        { fajr: '3:30', sunrise: '5:03', dhuhr: '11:39', asr: '4:07', maghrib: '6:14', isha: '7:31' },
        { fajr: '3:34', sunrise: '5:06', dhuhr: '11:43', asr: '4:06', maghrib: '6:17', isha: '7:33' },
        { fajr: '3:53', sunrise: '5:23', dhuhr: '11:47', asr: '4:01', maghrib: '6:11', isha: '7:27' },
        { fajr: '4:16', sunrise: '5:43', dhuhr: '11:48', asr: '3:52', maghrib: '5:53', isha: '7:11' },
        { fajr: '4:39', sunrise: '6:04', dhuhr: '11:49', asr: '3:40', maghrib: '5:34', isha: '6:53' },
        { fajr: '5:05', sunrise: '6:30', dhuhr: '11:52', asr: '3:28', maghrib: '5:15', isha: '6:37' },
        { fajr: '5:30', sunrise: '6:57', dhuhr: '12:02', asr: '3:20', maghrib: '5:08', isha: '6:31' }
    ],
    peshawar: [
        { fajr: '5:36', sunrise: '7:01', dhuhr: '12:05', asr: '3:18', maghrib: '5:09', isha: '6:33' },
        { fajr: '5:20', sunrise: '6:46', dhuhr: '12:05', asr: '3:35', maghrib: '5:24', isha: '6:46' },
        { fajr: '4:54', sunrise: '6:20', dhuhr: '11:57', asr: '3:44', maghrib: '5:33', isha: '6:56' },
        { fajr: '4:18', sunrise: '5:46', dhuhr: '11:46', asr: '3:51', maghrib: '5:46', isha: '7:06' },
        { fajr: '3:44', sunrise: '5:15', dhuhr: '11:37', asr: '3:57', maghrib: '5:58', isha: '7:17' },
        { fajr: '3:23', sunrise: '4:57', dhuhr: '11:34', asr: '4:01', maghrib: '6:10', isha: '7:27' },
        { fajr: '3:28', sunrise: '5:01', dhuhr: '11:38', asr: '4:01', maghrib: '6:12', isha: '7:29' },
        { fajr: '3:47', sunrise: '5:18', dhuhr: '11:42', asr: '3:56', maghrib: '6:07', isha: '7:22' },
        { fajr: '4:11', sunrise: '5:39', dhuhr: '11:43', asr: '3:47', maghrib: '5:49', isha: '7:07' },
        { fajr: '4:34', sunrise: '5:59', dhuhr: '11:44', asr: '3:35', maghrib: '5:29', isha: '6:49' },
        { fajr: '5:00', sunrise: '6:25', dhuhr: '11:47', asr: '3:23', maghrib: '5:10', isha: '6:33' },
        { fajr: '5:25', sunrise: '6:52', dhuhr: '11:57', asr: '3:15', maghrib: '5:03', isha: '6:27' }
    ],
    quetta: [
        { fajr: '5:32', sunrise: '6:55', dhuhr: '12:19', asr: '3:33', maghrib: '5:44', isha: '7:04' },
        { fajr: '5:16', sunrise: '6:40', dhuhr: '12:18', asr: '3:49', maghrib: '5:57', isha: '7:16' },
        { fajr: '4:51', sunrise: '6:14', dhuhr: '12:10', asr: '3:57', maghrib: '6:06', isha: '7:23' },
        { fajr: '4:16', sunrise: '5:41', dhuhr: '11:59', asr: '4:02', maghrib: '6:17', isha: '7:33' },
        { fajr: '3:43', sunrise: '5:10', dhuhr: '11:50', asr: '4:07', maghrib: '6:29', isha: '7:43' },
        { fajr: '3:22', sunrise: '4:53', dhuhr: '11:46', asr: '4:10', maghrib: '6:38', isha: '7:51' },
        { fajr: '3:27', sunrise: '4:57', dhuhr: '11:50', asr: '4:10', maghrib: '6:41', isha: '7:53' },
        { fajr: '3:46', sunrise: '5:12', dhuhr: '11:54', asr: '4:06', maghrib: '6:36', isha: '7:47' },
        { fajr: '4:09', sunrise: '5:31', dhuhr: '11:55', asr: '3:58', maghrib: '6:18', isha: '7:32' },
        { fajr: '4:32', sunrise: '5:52', dhuhr: '11:55', asr: '3:48', maghrib: '6:00', isha: '7:14' },
        { fajr: '4:58', sunrise: '6:18', dhuhr: '11:57', asr: '3:37', maghrib: '5:37', isha: '6:57' },
        { fajr: '5:23', sunrise: '6:45', dhuhr: '12:08', asr: '3:29', maghrib: '5:31', isha: '6:50' }
    ]
};

// Urdu day names
const UR_DAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
const UR_MONTHS = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];

let currentPrayerCity = 'lahore';
let clockInterval = null;

function getCityData(city) {
    const now = new Date(new Date().toLocaleString('en', { timeZone: 'Asia/Karachi' }));
    return PRAYER_DB[city][now.getMonth()];
}

function setCityPrayer(city, btn) {
    currentPrayerCity = city;
    document.querySelectorAll('#panel-prayer-times .city-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPrayerTimes();
}

function renderPrayerTimes() {
    const d = getCityData(currentPrayerCity);
    const now = new Date(new Date().toLocaleString('en', { timeZone: 'Asia/Karachi' }));
    const day = now.getDate(), mon = now.getMonth(), yr = now.getFullYear();

    document.getElementById('prayerDate').textContent =
        `${UR_DAYS[now.getDay()]}، ${day} ${UR_MONTHS[mon]} ${yr} ء`;

    const prayers = [
        { name: 'فجر', arabic: 'الفجر', time: d.fajr, icon: '🌙', color: '#5e81f4' },
        { name: 'ظہر', arabic: 'الظہر', time: d.dhuhr, icon: '☀️', color: '#f4a261' },
        { name: 'عصر', arabic: 'العصر', time: d.asr, icon: '🌤️', color: '#e9c46a' },
        { name: 'مغرب', arabic: 'المغرب', time: d.maghrib, icon: '🌅', color: '#e76f51' },
        { name: 'عشاء', arabic: 'العشاء', time: d.isha, icon: '🌙', color: '#264653' },
    ];

    const nowMins = now.getHours() * 60 + now.getMinutes();
    function toMins(t) { const [h, m] = t.split(':').map(Number); return h * 60 + m; }

    let nextP = prayers.find(p => toMins(p.time) > nowMins) || prayers[0];
    document.getElementById('nextPrayerInfo').textContent = `اگلی نماز: ${nextP.name} — ${nextP.time}`;

    const grid = document.getElementById('prayerGrid');
    grid.innerHTML = prayers.map(p => {
        const active = p === nextP ? 'prayer-card next-prayer' : 'prayer-card';
        return `<div class="${active}" style="border-top:3px solid ${p.color}">
      <div class="pc-icon">${p.icon}</div>
      <div class="pc-urdu">${p.name}</div>
      <div class="pc-arabic">${p.arabic}</div>
      <div class="pc-time">${p.time}</div>
      ${p === nextP ? '<div class="pc-next">اگلی نماز</div>' : ''}
    </div>`;
    }).join('');

    // Sun times
    document.getElementById('sunTimesGrid').innerHTML = `
    <div class="sun-card"><div class="sun-icon">🌅</div><div class="sun-label">طلوع آفتاب</div><div class="sun-time">${d.sunrise}</div></div>
    <div class="sun-card"><div class="sun-icon">🌇</div><div class="sun-label">غروب آفتاب</div><div class="sun-time">${d.maghrib}</div></div>
  `;

    // Nafil
    const [fh, fm] = d.fajr.split(':').map(Number);
    const [sh, sm] = d.sunrise.split(':').map(Number);
    const [dh, dm] = d.dhuhr.split(':').map(Number);
    const [ah, am] = d.asr.split(':').map(Number);
    const [mh, mm] = d.maghrib.split(':').map(Number);
    const [ih, im] = d.isha.split(':').map(Number);

    const fmt = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const tahajjudEnd = fmt(fh - 1, fm);
    const ishraqStart = fmt(sh, sm + 15 > 59 ? sm - 45 : sm + 15);
    const chaasht = fmt(sh + Math.floor((dh - sh) * 0.5), 0);
    const awwabeen = fmt(mh, mm + 20 > 59 ? mm - 40 : mm + 20);

    const nafil = [
        { name: 'تہجد', desc: 'آدھی رات کے بعد — فجر سے پہلے', time: `رات — ${tahajjudEnd} تک`, icon: '⭐' },
        { name: 'اشراق', desc: 'طلوع آفتاب کے 15-20 منٹ بعد', time: ishraqStart, icon: '🌄' },
        { name: 'چاشت', desc: 'اشراق اور ظہر کے درمیان', time: chaasht, icon: '☀️' },
        { name: 'اوابین', desc: 'مغرب کے فوراً بعد', time: awwabeen, icon: '🌆' },
    ];
    document.getElementById('nafilGrid').innerHTML = nafil.map(n => `
    <div class="nafil-card">
      <div class="nafil-icon">${n.icon}</div>
      <div class="nafil-name">${n.name}</div>
      <div class="nafil-desc">${n.desc}</div>
      <div class="nafil-time">${n.time}</div>
    </div>`).join('');
}

function startClock() {
    if (clockInterval) clearInterval(clockInterval);
    function tick() {
        const now = new Date(new Date().toLocaleString('en', { timeZone: 'Asia/Karachi' }));
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        const el = document.getElementById('liveClock');
        if (el) el.textContent = `⏰ ${hh}:${mm}:${ss} PKT`;
        const pt = document.getElementById('prayerTimeBig');
        if (pt) pt.textContent = `${hh}:${mm}:${ss}`;
    }
    tick(); clockInterval = setInterval(tick, 1000);
}

// ── Ramadan 2026 Data (Lahore base, PKT) ────────────────────────
// Ramadan 2026 starts ~17 March 2026 (1447 AH)
const RAM2026_LAHORE = [
    ['17 مارچ', '5:08', '6:22'], ['18 مارچ', '5:06', '6:23'], ['19 مارچ', '5:04', '6:24'],
    ['20 مارچ', '5:02', '6:24'], ['21 مارچ', '5:01', '6:25'], ['22 مارچ', '4:59', '6:26'],
    ['23 مارچ', '4:57', '6:27'], ['24 مارچ', '4:55', '6:27'], ['25 مارچ', '4:53', '6:28'],
    ['26 مارچ', '4:51', '6:29'], ['27 مارچ', '4:49', '6:30'], ['28 مارچ', '4:47', '6:30'],
    ['29 مارچ', '4:45', '6:31'], ['30 مارچ', '4:43', '6:32'], ['31 مارچ', '4:41', '6:33'],
    ['1 اپریل', '4:39', '6:33'], ['2 اپریل', '4:37', '6:34'], ['3 اپریل', '4:35', '6:35'],
    ['4 اپریل', '4:33', '6:36'], ['5 اپریل', '4:31', '6:36'], ['6 اپریل', '4:29', '6:37'],
    ['7 اپریل', '4:27', '6:38'], ['8 اپریل', '4:25', '6:39'], ['9 اپریل', '4:23', '6:39'],
    ['10 اپریل', '4:21', '6:40'], ['11 اپریل', '4:19', '6:41'], ['12 اپریل', '4:17', '6:42'],
    ['13 اپریل', '4:15', '6:42'], ['14 اپریل', '4:13', '6:43'], ['15 اپریل', '4:11', '6:44']
];
// Offset minutes per city vs Lahore
const RAM_CITY_OFFSET = { lahore: 0, islamabad: -3, karachi: 9, peshawar: -5, quetta: 6 };
const UR_WEEK_DAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];

let currentRamCity = 'lahore';

function setRamCity(city, btn) {
    currentRamCity = city;
    document.querySelectorAll('#panel-ramadan-2026 .city-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderRamadanCalendar();
}

function addMinutes(timeStr, mins) {
    const [h, m] = timeStr.split(':').map(Number);
    let total = h * 60 + m + mins;
    if (total < 0) total += 24 * 60;
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function renderRamadanCalendar() {
    const offset = RAM_CITY_OFFSET[currentRamCity] || 0;
    const tbody = document.getElementById('ramadanTableBody');
    // Today's date for highlighting
    const todayStr = new Date().toDateString();
    const tbody_html = RAM2026_LAHORE.map(([date, sehri, iftar], i) => {
        const ramDay = i + 1;
        const gregDate = new Date(2026, 2, 17 + i); // March 17 + i
        const dayName = UR_WEEK_DAYS[gregDate.getDay()];
        const sehriAdj = addMinutes(sehri, offset);
        const iftarAdj = addMinutes(iftar, offset - 0); // Iftar = Maghrib so slightly different
        const isLaylatul = [21, 23, 25, 27, 29].includes(ramDay);
        const rowClass = isLaylatul ? 'laylatul-row' : '';
        const durationH = 12, durationM = 30; // approx fasting duration
        return `<tr class="${rowClass}">
      <td><span class="ram-day-num">${ramDay}</span>${isLaylatul ? ' ⭐' : ''}</td>
      <td>${date}</td>
      <td>${dayName}</td>
      <td class="sehri-time">🌅 ${sehriAdj}</td>
      <td class="iftar-time">🌇 ${iftarAdj}</td>
      <td><span class="fast-duration">~${durationH}h ${durationM + (i > 15 ? 5 : 0) + (i > 20 ? 5 : 0)}m</span></td>
    </tr>`;
    }).join('');
    tbody.innerHTML = tbody_html;
}
