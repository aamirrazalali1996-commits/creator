/* =========================================================
   quran.js — Full Quran Reader with 30 Paras & Zoom
   ========================================================= */

// Full 114 Surahs: [number, arabic name, english name, para, ayahs, type]
const SURAHS = [
    [1, 'الفاتحة', 'Al-Fatiha', 1, 7, 'مکی'], [2, 'البقرة', 'Al-Baqarah', 1, 286, 'مدنی'],
    [3, 'آل عمران', 'Ali Imran', 3, 200, 'مدنی'], [4, 'النساء', 'An-Nisa', 4, 176, 'مدنی'],
    [5, 'المائدة', 'Al-Maida', 6, 120, 'مدنی'], [6, 'الأنعام', 'Al-Anam', 7, 165, 'مکی'],
    [7, 'الأعراف', 'Al-Araf', 8, 206, 'مکی'], [8, 'الأنفال', 'Al-Anfal', 9, 75, 'مدنی'],
    [9, 'التوبة', 'At-Tawbah', 10, 129, 'مدنی'], [10, 'يونس', 'Yunus', 11, 109, 'مکی'],
    [11, 'هود', 'Hud', 11, 123, 'مکی'], [12, 'يوسف', 'Yusuf', 12, 111, 'مکی'],
    [13, 'الرعد', 'Ar-Rad', 13, 43, 'مدنی'], [14, 'إبراهيم', 'Ibrahim', 13, 52, 'مکی'],
    [15, 'الحجر', 'Al-Hijr', 14, 99, 'مکی'], [16, 'النحل', 'An-Nahl', 14, 128, 'مکی'],
    [17, 'الإسراء', 'Al-Isra', 15, 111, 'مکی'], [18, 'الكهف', 'Al-Kahf', 15, 110, 'مکی'],
    [19, 'مريم', 'Maryam', 16, 98, 'مکی'], [20, 'طه', 'Ta-Ha', 16, 135, 'مکی'],
    [21, 'الأنبياء', 'Al-Anbiya', 17, 112, 'مکی'], [22, 'الحج', 'Al-Hajj', 17, 78, 'مدنی'],
    [23, 'المؤمنون', 'Al-Muminun', 18, 118, 'مکی'], [24, 'النور', 'An-Nur', 18, 64, 'مدنی'],
    [25, 'الفرقان', 'Al-Furqan', 18, 77, 'مکی'], [26, 'الشعراء', 'Ash-Shuara', 19, 227, 'مکی'],
    [27, 'النمل', 'An-Naml', 19, 93, 'مکی'], [28, 'القصص', 'Al-Qasas', 20, 88, 'مکی'],
    [29, 'العنكبوت', 'Al-Ankabut', 20, 69, 'مکی'], [30, 'الروم', 'Ar-Rum', 21, 60, 'مکی'],
    [31, 'لقمان', 'Luqman', 21, 34, 'مکی'], [32, 'السجدة', 'As-Sajdah', 21, 30, 'مکی'],
    [33, 'الأحزاب', 'Al-Ahzab', 21, 73, 'مدنی'], [34, 'سبأ', 'Saba', 22, 54, 'مکی'],
    [35, 'فاطر', 'Fatir', 22, 45, 'مکی'], [36, 'يس', 'Ya-Sin', 22, 83, 'مکی'],
    [37, 'الصافات', 'As-Saffat', 23, 182, 'مکی'], [38, 'ص', 'Sad', 23, 88, 'مکی'],
    [39, 'الزمر', 'Az-Zumar', 23, 75, 'مکی'], [40, 'غافر', 'Ghafir', 24, 85, 'مکی'],
    [41, 'فصلت', 'Fussilat', 24, 54, 'مکی'], [42, 'الشورى', 'Ash-Shura', 25, 53, 'مکی'],
    [43, 'الزخرف', 'Az-Zukhruf', 25, 89, 'مکی'], [44, 'الدخان', 'Ad-Dukhan', 25, 59, 'مکی'],
    [45, 'الجاثية', 'Al-Jathiya', 25, 37, 'مکی'], [46, 'الأحقاف', 'Al-Ahqaf', 26, 35, 'مکی'],
    [47, 'محمد', 'Muhammad', 26, 38, 'مدنی'], [48, 'الفتح', 'Al-Fath', 26, 29, 'مدنی'],
    [49, 'الحجرات', 'Al-Hujurat', 26, 18, 'مدنی'], [50, 'ق', 'Qaf', 26, 45, 'مکی'],
    [51, 'الذاريات', 'Adh-Dhariyat', 26, 60, 'مکی'], [52, 'الطور', 'At-Tur', 27, 49, 'مکی'],
    [53, 'النجم', 'An-Najm', 27, 62, 'مکی'], [54, 'القمر', 'Al-Qamar', 27, 55, 'مکی'],
    [55, 'الرحمن', 'Ar-Rahman', 27, 78, 'مدنی'], [56, 'الواقعة', 'Al-Waqi\'ah', 27, 96, 'مکی'],
    [57, 'الحديد', 'Al-Hadid', 27, 29, 'مدنی'], [58, 'المجادلة', 'Al-Mujadila', 28, 22, 'مدنی'],
    [59, 'الحشر', 'Al-Hashr', 28, 24, 'مدنی'], [60, 'الممتحنة', 'Al-Mumtahanah', 28, 13, 'مدنی'],
    [61, 'الصف', 'As-Saf', 28, 14, 'مدنی'], [62, 'الجمعة', 'Al-Jumuah', 28, 11, 'مدنی'],
    [63, 'المنافقون', 'Al-Munafiqun', 28, 11, 'مدنی'], [64, 'التغابن', 'At-Taghabun', 28, 18, 'مدنی'],
    [65, 'الطلاق', 'At-Talaq', 28, 12, 'مدنی'], [66, 'التحريم', 'At-Tahrim', 28, 12, 'مدنی'],
    [67, 'الملك', 'Al-Mulk', 29, 30, 'مکی'], [68, 'القلم', 'Al-Qalam', 29, 52, 'مکی'],
    [69, 'الحاقة', 'Al-Haqqah', 29, 52, 'مکی'], [70, 'المعارج', 'Al-Maarij', 29, 44, 'مکی'],
    [71, 'نوح', 'Nuh', 29, 28, 'مکی'], [72, 'الجن', 'Al-Jinn', 29, 28, 'مکی'],
    [73, 'المزمل', 'Al-Muzzammil', 29, 20, 'مکی'], [74, 'المدثر', 'Al-Muddaththir', 29, 56, 'مکی'],
    [75, 'القيامة', 'Al-Qiyamah', 29, 40, 'مکی'], [76, 'الإنسان', 'Al-Insan', 29, 31, 'مدنی'],
    [77, 'المرسلات', 'Al-Mursalat', 29, 50, 'مکی'], [78, 'النبأ', 'An-Naba', 30, 40, 'مکی'],
    [79, 'النازعات', 'An-Naziat', 30, 46, 'مکی'], [80, 'عبس', 'Abasa', 30, 42, 'مکی'],
    [81, 'التكوير', 'At-Takwir', 30, 29, 'مکی'], [82, 'الانفطار', 'Al-Infitar', 30, 19, 'مکی'],
    [83, 'المطففين', 'Al-Mutaffifin', 30, 36, 'مکی'], [84, 'الانشقاق', 'Al-Inshiqaq', 30, 25, 'مکی'],
    [85, 'البروج', 'Al-Buruj', 30, 22, 'مکی'], [86, 'الطارق', 'At-Tariq', 30, 17, 'مکی'],
    [87, 'الأعلى', 'Al-Ala', 30, 19, 'مکی'], [88, 'الغاشية', 'Al-Ghashiyah', 30, 26, 'مکی'],
    [89, 'الفجر', 'Al-Fajr', 30, 30, 'مکی'], [90, 'البلد', 'Al-Balad', 30, 20, 'مکی'],
    [91, 'الشمس', 'Ash-Shams', 30, 15, 'مکی'], [92, 'الليل', 'Al-Layl', 30, 21, 'مکی'],
    [93, 'الضحى', 'Ad-Dhuha', 30, 11, 'مکی'], [94, 'الشرح', 'Ash-Sharh', 30, 8, 'مکی'],
    [95, 'التين', 'At-Tin', 30, 8, 'مکی'], [96, 'العلق', 'Al-Alaq', 30, 19, 'مکی'],
    [97, 'القدر', 'Al-Qadr', 30, 5, 'مکی'], [98, 'البينة', 'Al-Bayyinah', 30, 8, 'مدنی'],
    [99, 'الزلزلة', 'Az-Zalzalah', 30, 8, 'مدنی'], [100, 'العاديات', 'Al-Adiyat', 30, 11, 'مکی'],
    [101, 'القارعة', 'Al-Qariah', 30, 11, 'مکی'], [102, 'التكاثر', 'At-Takathur', 30, 8, 'مکی'],
    [103, 'العصر', 'Al-Asr', 30, 3, 'مکی'], [104, 'الهمزة', 'Al-Humazah', 30, 9, 'مکی'],
    [105, 'الفيل', 'Al-Fil', 30, 5, 'مکی'], [106, 'قريش', 'Quraysh', 30, 4, 'مکی'],
    [107, 'الماعون', 'Al-Maun', 30, 7, 'مکی'], [108, 'الكوثر', 'Al-Kawther', 30, 3, 'مکی'],
    [109, 'الكافرون', 'Al-Kafirun', 30, 6, 'مکی'], [110, 'النصر', 'An-Nasr', 30, 3, 'مدنی'],
    [111, 'المسد', 'Al-Masad', 30, 5, 'مکی'], [112, 'الإخلاص', 'Al-Ikhlas', 30, 4, 'مکی'],
    [113, 'الفلق', 'Al-Falaq', 30, 5, 'مکی'], [114, 'الناس', 'An-Nas', 30, 6, 'مکی']
];

// Sample ayat data for key surahs (Arabic text)
const AYAT_DATA = {
    1: [
        'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
        'ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ',
        'ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
        'مَٰلِكِ يَوۡمِ ٱلدِّينِ',
        'إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ',
        'ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ',
        'صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ'
    ],
    112: [
        'قُلۡ هُوَ ٱللَّهُ أَحَدٌ',
        'ٱللَّهُ ٱلصَّمَدُ',
        'لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ',
        'وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ'
    ],
    113: [
        'قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ',
        'مِن شَرِّ مَا خَلَقَ',
        'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ',
        'وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ',
        'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ'
    ],
    114: [
        'قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ',
        'مَلِكِ ٱلنَّاسِ',
        'إِلَٰهِ ٱلنَّاسِ',
        'مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ',
        'ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ',
        'مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ'
    ]
};

const URDU_TRANS = {
    1: ['اللہ کے نام سے جو رحمن و رحیم ہے', 'سب تعریفیں اللہ کے لیے جو تمام جہانوں کا رب ہے', 'جو بڑا رحمن و رحیم ہے', 'روزِ جزا کا مالک ہے', 'ہم صرف تیری ہی عبادت کرتے ہیں اور صرف تجھ سے مدد مانگتے ہیں', 'ہمیں سیدھے راستے پر چلا', 'ان لوگوں کے راستے پر جن پر تو نے انعام کیا، نہ ان کے جن پر تیرا غضب ہوا اور نہ گمراہوں کے'],
    112: ['کہو وہ اللہ ایک ہے', 'اللہ بے نیاز ہے', 'نہ اس نے کسی کو جنا نہ وہ کسی سے جنا گیا', 'اور کوئی اس کے برابر نہیں'],
    113: ['کہو میں پناہ لیتا ہوں پو پھٹنے کے رب کی', 'ہر اس چیز کے شر سے جو اس نے پیدا کی', 'اور اندھیری رات کے شر سے جب وہ چھا جائے', 'اور گرہوں میں پھونکنے والیوں کے شر سے', 'اور حاسد کے شر سے جب وہ حسد کرے'],
    114: ['کہو میں پناہ لیتا ہوں لوگوں کے رب کی', 'لوگوں کے بادشاہ کی', 'لوگوں کے معبود کی', 'وسوسہ ڈالنے والے پیٹھ پھیرنے والے کے شر سے', 'جو لوگوں کے سینوں میں وسوسہ ڈالتا ہے', 'جنوں میں سے ہو یا انسانوں میں سے']
};

let currentFontSize = 2.2;   // rem
let showTranslation = false;
let currentOpenSurah = null;

function initQuranGrid() {
    renderSurahGrid(SURAHS);
    initParaTabs();
}

function renderSurahGrid(list) {
    const grid = document.getElementById('surahGrid');
    if (!grid) return;
    grid.innerHTML = list.map(s => `
    <div class="surah-card" data-para="${s[3]}" onclick="openSurah(${s[0]})">
      <div class="sc-num">${s[0]}</div>
      <div class="sc-body">
        <div class="sc-arabic">${s[1]}</div>
        <div class="sc-english">${s[2]}</div>
        <div class="sc-meta"><span class="sc-para">پارہ ${s[3]}</span> <span class="sc-type">${s[5]}</span> <span class="sc-ayahs">${s[4]} آیات</span></div>
      </div>
    </div>`).join('');
}

function filterSurahs(q) {
    if (!q) { renderSurahGrid(SURAHS); return; }
    const qL = q.toLowerCase();
    renderSurahGrid(SURAHS.filter(s =>
        s[1].includes(q) || s[2].toLowerCase().includes(qL) || String(s[0]).includes(q)
    ));
    document.getElementById('paraFilter').value = '';
}

function filterByPara(p) {
    if (!p) { renderSurahGrid(SURAHS); return; }
    renderSurahGrid(SURAHS.filter(s => s[3] === parseInt(p)));
    document.querySelectorAll('.para-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.para === p);
    });
    document.getElementById('surahSearch').value = '';
}

function initParaTabs() {
    const tabs = document.getElementById('paraTabs');
    if (!tabs) return;
    tabs.innerHTML = Array.from({ length: 30 }, (_, i) => i + 1).map(p =>
        `<button class="para-tab" data-para="${p}" onclick="filterByPara('${p}'); setParaTabActive(this)">
      <div class="pt-num">${p}</div>
      <div class="pt-label">پارہ</div>
    </button>`
    ).join('');
}

function setParaTabActive(btn) {
    document.querySelectorAll('.para-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
}

function openSurah(num) {
    currentOpenSurah = num;
    const surah = SURAHS.find(s => s[0] === num);
    if (!surah) return;

    document.getElementById('readerSurahInfo').innerHTML =
        `<span class="rs-arabic">${surah[1]}</span> <span class="rs-en">${surah[2]}</span>
     <span class="rs-meta">پارہ ${surah[3]} — ${surah[4]} آیات</span>`;

    const hasBismillah = num !== 1 && num !== 9;
    document.getElementById('readerBismillah').style.display = hasBismillah ? 'flex' : 'none';

    renderAyat(num);
    document.getElementById('surahGrid').style.display = 'none';
    document.getElementById('surahReader').classList.add('open');
    document.querySelector('.quran-search-bar').style.display = 'none';
    document.querySelector('.para-tabs-wrap').style.display = 'none';
    updateZoomDisplay();
}

function renderAyat(num) {
    const container = document.getElementById('ayatContainer');
    const surah = SURAHS.find(s => s[0] === num);
    const ayatAr = AYAT_DATA[num];
    const ayatUr = URDU_TRANS[num];

    if (ayatAr) {
        container.innerHTML = ayatAr.map((a, i) => `
      <div class="ayat-block">
        <div class="ayat-arabic" style="font-size:${currentFontSize}rem">${a}
          <span class="ayat-num">﴿${i + 1}﴾</span>
        </div>
        ${showTranslation && ayatUr ? `<div class="ayat-urdu">${ayatUr[i] || ''}</div>` : ''}
      </div>`).join('');
    } else {
        // Generic placeholder for surahs without stored ayat
        const count = surah ? surah[4] : 7;
        container.innerHTML = `
      <div class="ayat-placeholder">
        <div class="ap-icon">📖</div>
        <div class="ap-title">${surah ? surah[1] : ''}</div>
        <div class="ap-info">اس سورۃ میں ${count} آیات ہیں</div>
        <div class="ap-note">مکمل عربی متن کے لیے قرآن پاک کا استعمال کریں۔<br>
        آپ <a href="https://quran.com/${num}" target="_blank" style="color:var(--gold)">Quran.com</a> پر پڑھ سکتے ہیں۔</div>
      </div>`;
    }
}

function closeReader() {
    document.getElementById('surahGrid').style.display = 'grid';
    document.getElementById('surahReader').classList.remove('open');
    document.querySelector('.quran-search-bar').style.display = 'flex';
    document.querySelector('.para-tabs-wrap').style.display = 'block';
    currentOpenSurah = null;
}

function toggleReaderMode() {
    showTranslation = !showTranslation;
    if (currentOpenSurah) renderAyat(currentOpenSurah);
}

function zoomIn() {
    if (currentFontSize < 4.5) {
        currentFontSize = Math.round((currentFontSize + 0.3) * 10) / 10;
        applyZoom();
    }
}

function zoomOut() {
    if (currentFontSize > 1.2) {
        currentFontSize = Math.round((currentFontSize - 0.3) * 10) / 10;
        applyZoom();
    }
}

function applyZoom() {
    document.querySelectorAll('.ayat-arabic').forEach(el => {
        el.style.fontSize = currentFontSize + 'rem';
    });
    updateZoomDisplay();
}

function updateZoomDisplay() {
    const pct = Math.round((currentFontSize / 2.2) * 100);
    const el = document.getElementById('zoomLevel');
    if (el) el.textContent = pct + '%';
}
