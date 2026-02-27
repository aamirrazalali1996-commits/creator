/* =========================================================
   ISLAMIC CREATOR SUITE — app.js
   ========================================================= */

// ── Navigation ──────────────────────────────────────────
function showPanel(id, navEl) {
  document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  if (navEl) navEl.classList.add('active');
  const titles = {
    welcome: ['🕌 Islamic Creator Suite', 'AI-powered content generation for Muslims worldwide'],
    'quran-pak': ['📖 قرآن پاک — مکمل (30 پارے)', 'تمام 114 سورتیں، آیات نمبر، zoom in/out'],
    'prayer-times': ['🕌 نماز اوقات — پاکستان', 'پاکستانی وقت کے مطابق نمازوں اور نفل کے اوقات'],
    'ramadan-2026': ['🌙 رمضان 2026 کیلنڈر', '30 دن کی مکمل سحری و افطاری ٹائم ٹیبل'],
    quran: ['📖 Quran Video Generator', 'Create beautiful ayah video overlays'],
    caption: ['✍️ Caption + Hashtag Tool', 'Generate viral Islamic captions and hashtag sets'],
    dua: ['🤲 Dua Generator', 'Authentic duas for every occasion'],
    poster: ['🖼️ Islamic Poster Generator', 'Create shareable Islamic posters'],
    ramadan: ['📅 Ramadan Content Pack', 'Full content calendars for the blessed month'],
  };
  if (titles[id]) {
    document.getElementById('topbarTitle').textContent = titles[id][0];
    document.getElementById('topbarSub').textContent = titles[id][1];
  }
  if (window.innerWidth <= 900) closeSidebar();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('visible');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('visible');
}

function switchTab(btn, groupId, targetId) {
  const parent = btn.closest('.output-section') || document.body;
  parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(targetId).classList.add('active');
}

function resetOutput(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('visible');
}

// ── Copy helpers ────────────────────────────────────────
function copyText(text, btn, label) {
  navigator.clipboard.writeText(text).catch(() => { });
  if (btn) { btn.textContent = '✓ Copied!'; btn.classList.add('copied'); setTimeout(() => { btn.textContent = label || 'Copy'; btn.classList.remove('copied'); }, 2000); }
}

function copyBlockText(btn) {
  const text = btn.closest('.output-block').querySelector('.output-text').innerText;
  copyText(text, btn, 'Copy');
}

// ── Simulated delay ──────────────────────────────────────
function fakeGenerate(outputId, ms, callback) {
  const el = document.getElementById(outputId);
  el.classList.remove('visible');
  setTimeout(() => { callback(); el.classList.add('visible'); }, ms || 900);
}

// ================================================================
// 1. QURAN VIDEO GENERATOR
// ================================================================
const QURAN_DATA = {
  '1': { arabic: 'ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ', translit: 'Al-ḥamdu lillāhi rabbi l-ʿālamīn', en: 'All praise is due to Allah, Lord of all the worlds.', ref: 'Surah Al-Fatiha 1:2' },
  '2': { arabic: 'ذَٰلِكَ ٱلۡكِتَٰبُ لَا رَيۡبَۛ فِيهِۛ هُدٗى لِّلۡمُتَّقِينَ', translit: 'Dhālikal-kitābu lā rayba fīh, hudal lil-muttaqīn', en: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.', ref: 'Surah Al-Baqarah 2:2' },
  '112': { arabic: 'قُلۡ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ', translit: 'Qul huwa Allāhu aḥad. Allāhuṣ-ṣamad.', en: 'Say: He is Allah, the One. Allah, the Eternal Refuge.', ref: 'Surah Al-Ikhlas 112:1-2' },
  '113': { arabic: 'قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ مِن شَرِّ مَا خَلَقَ', translit: "Qul a'ūdhu bi-rabbil-falaq. Min sharri mā khalaq.", en: 'Say: I seek refuge in the Lord of daybreak. From the evil of that which He created.', ref: 'Surah Al-Falaq 113:1-2' },
  '114': { arabic: 'قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَٰهِ ٱلنَّاسِ', translit: "Qul a'ūdhu bi-rabbin-nās. Malikin-nās. Ilāhin-nās.", en: 'Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind.', ref: 'Surah An-Nas 114:1-3' },
  '67': { arabic: 'تَبَٰرَكَ ٱلَّذِي بِيَدِهِ ٱلۡمُلۡكُ وَهُوَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٌ', translit: 'Tabārakal-ladhī biyadihil-mulku wa-huwa ʿalā kulli shayʾin qadīr.', en: 'Blessed is He in whose hand is dominion, and He is over all things competent.', ref: 'Surah Al-Mulk 67:1' },
  '36': { arabic: 'يسٓ وَٱلۡقُرۡءَانِ ٱلۡحَكِيمِ', translit: 'Yā-Sīn. Wal-Qurʾānil-ḥakīm.', en: 'Yā-Sīn. By the wise Quran.', ref: 'Surah Ya-Sin 36:1-2' },
  '55': { arabic: 'فَبِأَيِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ', translit: "Fabi-ayyi ālāʾi rabbikumā tukadhdhibān.", en: 'So which of the favours of your Lord would you deny?', ref: 'Surah Ar-Rahman 55:13' },
  '18': { arabic: 'ٱلۡحَمۡدُ لِلَّهِ ٱلَّذِيٓ أَنزَلَ عَلَىٰ عَبۡدِهِ ٱلۡكِتَٰبَ وَلَمۡ يَجۡعَل لَّهُۥ عِوَجَاۜ', translit: 'Al-ḥamdu lillāhil-ladhī anzala ʿalā ʿabdihil-kitāba wa-lam yajʿal lahū ʿiwajā.', en: 'Praise is for Allah who revealed the Book to His servant and allowed no crookedness in it.', ref: 'Surah Al-Kahf 18:1' },
  '2_255': { arabic: 'ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُ', translit: 'Allāhu lā ilāha illā huw, al-ḥayyul-qayyūm.', en: 'Allah — there is no god except Him, the Ever-Living, the Sustainer of existence.', ref: 'Ayat-ul-Kursi 2:255' },
};

function generateQuranVideo() {
  const surahKey = document.getElementById('qSurah').value;
  const style = document.getElementById('qStyle').value;
  const reciter = document.getElementById('qReciter').value;
  const data = QURAN_DATA[surahKey] || QURAN_DATA['1'];

  const bgMap = { 'Peaceful Nature': 'linear-gradient(135deg,#0f2027,#1a4a2e)', 'Starry Night': 'linear-gradient(135deg,#0d0221,#1a1a4e)', 'Masjid Architecture': 'linear-gradient(135deg,#1a0a00,#3a2000)', 'Desert Sunrise': 'linear-gradient(135deg,#2d1b00,#7a3d00)', 'Minimalist Dark': 'linear-gradient(135deg,#0a0a0a,#1a1a1a)', 'Golden Gradient': 'linear-gradient(135deg,#1a0d00,#4a2800)' };

  fakeGenerate('qOutput', 800, () => {
    const vp = document.getElementById('qVideoPreview');
    vp.style.background = bgMap[style] || bgMap['Starry Night'];
    document.getElementById('qArabic').textContent = data.arabic;
    document.getElementById('qTransliteration').textContent = data.translit;
    document.getElementById('qTranslation').textContent = data.en;
    document.getElementById('qMeta').textContent = `${data.ref} • ${reciter} • ${style}`;
  });
}

// ================================================================
// 2. CAPTION + HASHTAG GENERATOR
// ================================================================
const CAPTION_BANK = {
  reflective: [
    `✨ Every hardship is a reminder that we are being tested, and every ease is a reminder to be grateful.\n\nAllah does not burden a soul beyond what it can bear. Trust His plan. Have sabr. Have tawakkul.\n\n💫 "Indeed, with hardship will be ease." — Quran 94:5`,
    `🤍 In the quiet moments — between adhan and iqamah, between dusk and dawn — remember that Allah is always listening.\n\nYou are never alone in your struggle. Turn to Him. He is Al-Qarib, the Ever-Near.`,
    `🌙 Your dua is never wasted. Even if you don't see the answer, know that Allah is planning something far greater for you.\n\n"Perhaps you hate a thing and it is good for you." — Quran 2:216\n\nKeep making dua. Keep having hope.`,
  ],
  motivational: [
    `💪 A believer wakes up before the sun does.\nA believer finds strength in sujood.\nA believer never gives up — because they know Who they belong to.\n\nYou are stronger than you think. 🌟`,
    `🔥 The world tells you to hustle. Islam tells you to be consistent — even in small deeds.\n\n"The most beloved deeds to Allah are the most consistent ones, even if small." — Bukhari\n\nBe consistent. Be sincere. Be blessed.`,
    `🌸 Don't wait for Ramadan. Don't wait for Jummah. The best time to turn to Allah is RIGHT NOW.\n\nToday can be the day that changes everything. Take one step toward Him, and He will run to you.`,
  ],
  educational: [
    `📚 Did you know? The word "Sabr" (patience) appears 90 times in the Quran.\n\nAllah emphasises patience more than almost any other virtue. Because the believers who endure — they are the ones closest to Jannah. 🕊️`,
    `🌿 The 5 pillars of Islam aren't just rituals — they are a complete system:\n\n• Shahadah — identity\n• Salah — connection\n• Zakat — community\n• Sawm — discipline\n• Hajj — unity\n\nSubhanAllah, what a perfect way of life.`,
    `✨ Fun fact: The Quran was revealed over 23 years, not all at once — so that the hearts of the believers would be strengthened gradually.\n\n"And We have sent it down in successive revelations." — Quran 17:106`,
  ],
};

const HASHTAG_BANK = {
  Islam: ['#Islam', '#Muslim', '#Quran', '#Alhamdulillah', '#SubhanAllah', '#MashaAllah', '#Bismillah', '#Islamic', '#Ummah', '#Deen', '#Salah', '#Fajr', '#Jummah', '#Hadith', '#Sunnah', '#Tawakkul', '#Sabr', '#Taqwa', '#Dua', '#InshAllah', '#Dawah', '#IslamicReminder', '#MuslimCommunity', '#Hijab', '#PeaceInIslam', '#QuranVerse', '#DailyReminds', '#Azan', '#Masjid', '#Ramadan'],
  Urdu: ['#اسلام', '#قرآن', '#مسلمان', '#دعا', '#صبر', '#الحمداللہ', '#سبحاناللہ', '#رمضان', '#جمعہ', '#نماز', '#Islam', '#Quran', '#Muslim', '#Urdu', '#UrduPoetry', '#UrduQuotes', '#Islamic', '#Deen', '#SubhanAllah', '#Alhamdulillah', '#Sabr', '#Tawakkul', '#Ramzan', '#Jummah', '#NaatSharif', '#Bayan', '#MuslimPakistan', '#PakistanMuslim', '#IslamicReminder', '#Dua'],
};

function generateCaption() {
  const topic = document.getElementById('capTopic').value.trim() || 'faith';
  const tone = document.getElementById('capTone').value;
  const lang = document.getElementById('capLang').value;
  const hashNum = parseInt(document.getElementById('capHashCount').value) || 20;

  const toneKey = tone.toLowerCase().includes('motiv') ? 'motivational' : tone.toLowerCase().includes('edu') ? 'educational' : 'reflective';
  const bank = CAPTION_BANK[toneKey];
  const langHash = lang === 'Urdu' ? HASHTAG_BANK.Urdu : HASHTAG_BANK.Islam;

  fakeGenerate('capOutput', 1000, () => {
    // personalise captions
    const topicTag = topic ? ` around the theme of "${topic}"` : '';
    document.getElementById('cap1Text').textContent = bank[0].replace(/faith/g, topic || 'faith') + topicTag.replace(/around the theme of ""/, '');
    document.getElementById('cap2Text').textContent = bank[1];
    document.getElementById('cap3Text').textContent = bank[2];

    const grid = document.getElementById('hashtagGrid');
    grid.innerHTML = '';
    const tags = [...langHash].sort(() => Math.random() - 0.5).slice(0, hashNum);
    tags.forEach(tag => {
      const pill = document.createElement('span');
      pill.className = 'hashtag-pill';
      pill.textContent = tag;
      pill.onclick = () => copyText(tag, null, '');
      grid.appendChild(pill);
    });
  });
}

function copyAllHashtags() {
  const tags = [...document.querySelectorAll('#hashtagGrid .hashtag-pill')].map(p => p.textContent).join(' ');
  const btn = document.querySelector('#capHash .copy-btn');
  copyText(tags, btn, 'Copy All');
}

// ================================================================
// 3. BAYAN / KHUTBAH WRITER
// ================================================================
const KHUTBAH_TEMPLATES = {
  'Tawakkul': { ayah: 'وَمَن يَتَوَكَّلۡ عَلَى ٱللَّهِ فَهُوَ حَسۡبُهُۥٓ', ayahEn: 'And whoever relies upon Allah — then He is sufficient for him. (65:3)', hadith: '"If you were to rely upon Allah with the reliance He is due, He would provide for you just as He provides for the birds." (Tirmidhi)', points: ['Understanding Tawakkul — Trust, not passivity', 'The story of Prophet Ibrahim (AS) and unwavering trust', 'Practical Tawakkul in modern life: career, family and trials'] },
  'Brotherhood': { ayah: 'إِنَّمَا ٱلۡمُؤۡمِنُونَ إِخۡوَةٞ', ayahEn: 'Indeed, the believers are brothers. (49:10)', hadith: '"A Muslim is a brother to a Muslim. He does not oppress him, nor does he fail him, nor does he hand him over." (Muslim)', points: ['Unity of the Ummah — a divine command, not a suggestion', 'Historical strength of brotherhood in early Islam', 'How to build brotherhood in our masjids and communities today'] },
  'Taqwa': { ayah: 'يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ ٱللَّهَ حَقَّ تُقَاتِهِۦ', ayahEn: 'O you who have believed, fear Allah as He should be feared. (3:102)', hadith: '"Taqwa is here" — pointing to his heart three times. (Muslim)', points: ['What is Taqwa? More than just avoiding haram', 'How Taqwa transforms relationships, business, and worship', 'Building Taqwa through daily habits and dhikr'] },
  'DEFAULT': { ayah: 'وَمَا خَلَقۡتُ ٱلۡجِنَّ وَٱلۡإِنسَ إِلَّا لِيَعۡبُدُونِ', ayahEn: 'I did not create jinn and humans except to worship Me. (51:56)', hadith: '"The best of you are those who learn the Quran and teach it." (Bukhari)', points: ['The foundations of our topic and its Quranic basis', 'Lessons from the Seerah and Hadith literature', 'Implementation in our daily lives as Muslims today'] },
};

function generateKhutbah() {
  const topic = document.getElementById('kTopic').value.trim() || 'Tawakkul';
  const type = document.getElementById('kType').value;
  const duration = document.getElementById('kDuration').value;
  const audience = document.getElementById('kAudience').value;

  const tData = KHUTBAH_TEMPLATES[topic] || KHUTBAH_TEMPLATES['DEFAULT'];

  fakeGenerate('kOutput', 1400, () => {
    const el = document.getElementById('khutbahContent');
    el.innerHTML = `
      <div class="khutbah-section">
        <div class="khutbah-section-title">🌿 Opening — Al-Hamdulillah</div>
        <div class="khutbah-section-body">
          <div class="arabic-text" style="font-size:1.1rem;text-align:right;margin-bottom:8px">إِنَّ الْحَمْدَ لِلَّهِ، نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ</div>
          Indeed, all praise is due to Allah. We praise Him, seek His help and His forgiveness. We seek refuge in Allah from the evil of ourselves and from our evil deeds. Whoever Allah guides, no one can misguide, and whoever He leads astray, no one can guide.
          <br/><br/>
          <em>Today's ${type} will address the vital topic of: <strong style="color:var(--gold)">${topic}</strong> — particularly important for ${audience.toLowerCase()}.</em>
        </div>
      </div>
      <div class="khutbah-section">
        <div class="khutbah-section-title">📖 Quranic Foundation</div>
        <div class="khutbah-section-body">
          <div class="arabic-text" style="font-size:1.15rem">${tData.ayah}</div>
          <em style="color:var(--teal-l)">${tData.ayahEn}</em>
          <br/><br/>Dear brothers and sisters, Allah has clearly addressed this matter in His Noble Book. Let us reflect deeply on this verse and extract the lessons it contains for us today.
        </div>
      </div>
      ${tData.points.map((pt, i) => `
      <div class="khutbah-section">
        <div class="khutbah-section-title">✦ Point ${i + 1}: ${pt}</div>
        <div class="khutbah-section-body">${generatePointBody(pt, topic, i)}</div>
      </div>`).join('')}
      <div class="khutbah-section">
        <div class="khutbah-section-title">📚 Hadith Evidence</div>
        <div class="khutbah-section-body">
          The Prophet ﷺ reminded us: <em style="color:var(--teal-l)">${tData.hadith}</em>
          <br/><br/>This narration beautifully complements our Quranic evidence and shows us that ${topic} is a lived, practical reality — not merely a theological concept.
        </div>
      </div>
      <div class="khutbah-section">
        <div class="khutbah-section-title">🤲 Closing Dua — Second Khutbah</div>
        <div class="khutbah-section-body">
          <div class="arabic-text" style="font-size:1rem;text-align:right">رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ</div>
          <em style="color:var(--teal-l)">"Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire." (2:201)</em>
          <br/><br/>May Allah accept from all of us. May He grant us understanding of ${topic} and allow us to implement it in our lives. Ameen. • Duration: ~${duration}
        </div>
      </div>
    `;
  });
}

function generatePointBody(point, topic, idx) {
  const bodies = [
    `When we study ${topic} in the light of the Quran and Sunnah, we find that it encompasses far more than our surface understanding. The scholars of Tafseer have written extensively on this, and there is consensus among the major madhabs on its importance. Let us examine the primary sources carefully before we draw conclusions.`,
    `Looking at the blessed lives of the Sahabah (RA), we see vivid examples of ${topic} put into practice. The companions were not perfect people — but their relationship with Allah guided them through every trial. We find in their stories a blueprint for our own lives, fourteen centuries later.`,
    `In our modern context, implementing ${topic} requires wisdom and consistency. Whether at work, at home, with our children or in our communities — the principles of Islam remain timeless. Begin with small, sincere actions. Allah loves what is consistent, even if it is small.`,
  ];
  return bodies[idx] || bodies[0];
}

function copyFullKhutbah() {
  const text = document.getElementById('khutbahContent').innerText;
  const btn = document.querySelector('#kOutput .copy-btn');
  copyText(text, btn, 'Copy Full Text');
}

// ================================================================
// 4. DUA GENERATOR
// ================================================================
const DUA_DATA = {
  'Morning (Subah)': [
    { arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ', translit: "Allāhumma bika aṣbaḥnā wa-bika amsaynā wa-bika naḥyā wa-bika namūtu wa-ilaykan-nushūr.", en: "O Allah, by You we have entered the morning and by You we have entered the evening, by You we live and by You we die, and unto You is the resurrection.", source: 'Abu Dawud 5068' },
    { arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ', translit: "Aṣbaḥnā wa-aṣbaḥal-mulku lillāhi walḥamdu lillāh.", en: "We have entered the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah.", source: 'Muslim 2723' },
    { arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ', translit: "Subḥānallāhi wa-biḥamdihī ʿadada khalqih.", en: "Glory and praise be to Allah, as many times as the number of His creatures.", source: 'Muslim 2726' },
  ],
  'Evening (Shaam)': [
    { arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ', translit: "Allāhumma bika amsaynā wa-bika aṣbaḥnā wa-bika naḥyā wa-bika namūtu wa-ilaykal-maṣīr.", en: "O Allah, by You we have entered the evening and by You we have entered the morning, by You we live and by You we die, and to You is the final return.", source: 'Abu Dawud 5068' },
  ],
  'For Forgiveness (Istigfar)': [
    { arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ', translit: "Astaghfirullāhal-ʿaẓīmal-ladhī lā ilāha illā huwal-ḥayyul-qayyūmu wa-atūbu ilayh.", en: "I seek forgiveness from Allah, the Magnificent, besides Whom there is none worthy of worship, the Ever-Living, the Sustainer, and I repent to Him.", source: 'Tirmidhi 3577 — Removes sins even like foam on the sea' },
    { arabic: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ', translit: "Rabbighfir lī wa-tub ʿalayya innaka antat-tawwābur-raḥīm.", en: "My Lord, forgive me and accept my repentance. Indeed You are the Accepter of Repentance, the Most Merciful.", source: 'Abu Dawud 1516 — The Prophet ﷺ said this 100 times a day' },
  ],
  'For Anxiety & Stress': [
    { arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحُزْنِ', translit: "Allāhumma innī aʿūdhu bika minal-hammi wal-ḥuzn.", en: "O Allah, I seek refuge in You from anxiety and sorrow.", source: 'Bukhari 2893 — Dua for grief and worry' },
    { arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', translit: "Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn.", en: "There is none worthy of worship except You. Glory be to You. Indeed, I have been of the wrongdoers.", source: "Quran 21:87 — Dua of Prophet Yunus (AS) in the whale" },
  ],
  'For Health & Shifa': [
    { arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ وَاشْفِهِ وَأَنْتَ الشَّافِي لَا شِفَاءَ إِلَّا شِفَاؤُكَ', translit: "Allāhumma rabban-nāsi adh-hibil-baʾsa washfihī wa-antash-shāfī, lā shifāʾa illā shifāʾuk.", en: "O Allah, Lord of mankind, remove the harm and heal him. You are the Healer. There is no cure except Your cure.", source: 'Bukhari 5742 — The Prophet ﷺ used to recite this for the sick' },
  ],
  'DEFAULT': [
    { arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', translit: "Rabbanā ātinā fid-dunyā ḥasanatan wa-fil-ākhirati ḥasanatan wa-qinā ʿadhāban-nār.", en: "Our Lord, give us good in this world and good in the Hereafter, and save us from the torment of the Fire.", source: 'Quran 2:201 — Most comprehensive dua in the Quran' },
    { arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', translit: "Rabbish-raḥ lī ṣadrī wa-yassir lī amrī.", en: "My Lord, expand my chest and ease my task for me.", source: "Quran 20:25-26 — Dua of Prophet Musa (AS)" },
    { arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', translit: "Ḥasbunallāhu wa-niʿmal-wakīl.", en: "Allah is sufficient for us, and He is the best disposer of affairs.", source: 'Quran 3:173 — Said by Ibrahim (AS) when thrown into the fire' },
  ],
};

function generateDua() {
  const occasion = document.getElementById('duaOccasion').value;
  const count = parseInt(document.getElementById('duaCount').value) || 1;
  const pool = DUA_DATA[occasion] || DUA_DATA['DEFAULT'];
  const duas = pool.slice(0, Math.min(count, pool.length));

  // fill with DEFAULT if not enough
  while (duas.length < count) duas.push(...DUA_DATA['DEFAULT'].slice(0, count - duas.length));

  fakeGenerate('duaOutput', 900, () => {
    const container = document.getElementById('duaCards');
    container.innerHTML = '';
    duas.forEach((d, i) => {
      container.innerHTML += `
        <div class="dua-card" style="margin-bottom:16px">
          <div class="dua-arabic">${d.arabic}</div>
          <div class="dua-transliteration">${d.translit}</div>
          <div class="dua-translation">${d.en}</div>
          <div class="dua-source">📚 Source: ${d.source}</div>
          <div class="btn-group" style="justify-content:center;margin-top:14px">
            <button class="btn btn-outline btn-sm" onclick="copyText('${d.arabic}\\n${d.translit}\\n${d.en}\\nSource: ${d.source}',this,'Copy Dua')">Copy Dua</button>
          </div>
        </div>`;
    });
  });
}

// ================================================================
// 5. ISLAMIC POSTER GENERATOR (HTML5 Canvas)
// ================================================================
const POSTER_THEMES = {
  night: { bg: ['#0d0221', '#1a1a4e'], text: '#e6c96a', sub: '#a0c4e8', border: 'rgba(230,201,106,0.4)' },
  gold: { bg: ['#0a1a28', '#0d2235'], text: '#e6c96a', sub: '#8aaabb', border: 'rgba(201,168,76,0.5)' },
  forest: { bg: ['#0a1a0a', '#0d2e0d'], text: '#a8e6a0', sub: '#c8e6c8', border: 'rgba(168,230,160,0.4)' },
  sunset: { bg: ['#1a0500', '#4a1500'], text: '#ffd580', sub: '#ffc0b0', border: 'rgba(255,200,100,0.4)' },
  ocean: { bg: ['#001a3a', '#002a5a'], text: '#80d4ff', sub: '#a0d8ef', border: 'rgba(128,212,255,0.4)' },
  rose: { bg: ['#1a0a10', '#2a0a18'], text: '#ffb0c8', sub: '#ffc8d8', border: 'rgba(255,176,200,0.4)' },
};

const POSTER_SIZES = {
  sq: { w: 640, h: 640 },
  port: { w: 540, h: 675 },
  story: { w: 405, h: 720 },
  land: { w: 720, h: 405 },
};

function generatePoster() {
  const quote = document.getElementById('posterQuote').value.trim() || 'Verily, with hardship comes ease.';
  const ara = document.getElementById('posterArabic').value.trim();
  const theme = document.getElementById('posterTheme').value;
  const size = document.getElementById('posterSize').value;
  const attr = document.getElementById('posterAttr').value.trim() || '@IslamicCreator';

  const th = POSTER_THEMES[theme] || POSTER_THEMES.gold;
  const sz = POSTER_SIZES[size] || POSTER_SIZES.sq;

  const canvas = document.getElementById('posterCanvas');
  canvas.width = sz.w;
  canvas.height = sz.h;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, sz.w, sz.h);
  grad.addColorStop(0, th.bg[0]);
  grad.addColorStop(1, th.bg[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, sz.w, sz.h);

  // Geometric pattern overlay
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = th.text;
  ctx.lineWidth = 1;
  for (let x = 0; x < sz.w; x += 50) {
    for (let y = 0; y < sz.h; y += 50) {
      ctx.beginPath();
      ctx.moveTo(x + 25, y);
      ctx.lineTo(x + 50, y + 25);
      ctx.lineTo(x + 25, y + 50);
      ctx.lineTo(x, y + 25);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();

  // Decorative border
  const pad = 18;
  ctx.strokeStyle = th.border;
  ctx.lineWidth = 1.5;
  roundRect(ctx, pad, pad, sz.w - pad * 2, sz.h - pad * 2, 12);
  ctx.stroke();

  const innerPad = pad + 12;
  ctx.strokeStyle = th.border.replace('0.4', '0.2');
  ctx.lineWidth = 0.8;
  roundRect(ctx, innerPad, innerPad, sz.w - innerPad * 2, sz.h - innerPad * 2, 8);
  ctx.stroke();

  // Star decoration top
  ctx.fillStyle = th.text;
  ctx.font = `${sz.w * 0.05}px serif`;
  ctx.textAlign = 'center';
  ctx.fillText('✦', sz.w / 2, pad + 42);

  // Bismillah line
  ctx.fillStyle = th.text;
  ctx.globalAlpha = 0.7;
  ctx.font = `${sz.w * 0.04}px 'Noto Naskh Arabic', serif`;
  ctx.textAlign = 'center';
  ctx.fillText('بِسْمِ اللَّهِ', sz.w / 2, pad + 72);
  ctx.globalAlpha = 1;

  // Gold separator
  const sepY = pad + 90;
  const sepW = sz.w * 0.4;
  const gradSep = ctx.createLinearGradient(sz.w / 2 - sepW / 2, 0, sz.w / 2 + sepW / 2, 0);
  gradSep.addColorStop(0, 'transparent');
  gradSep.addColorStop(0.5, th.text);
  gradSep.addColorStop(1, 'transparent');
  ctx.fillStyle = gradSep;
  ctx.fillRect(sz.w / 2 - sepW / 2, sepY, sepW, 1);

  const bodyY = sepY + 30;

  // Arabic text if provided
  let curY = bodyY;
  if (ara) {
    ctx.fillStyle = th.text;
    ctx.textAlign = 'center';
    curY = wrapText(ctx, ara, sz.w / 2, curY, sz.w - 90, sz.w * 0.055, `'Noto Naskh Arabic'`, 'rtl') + 24;
  }

  // Main quote
  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = 0.92;
  curY = wrapText(ctx, `"${quote}"`, sz.w / 2, curY, sz.w - 90, sz.w * 0.036, 'Inter, sans-serif', 'ltr') + 14;
  ctx.globalAlpha = 1;

  // Attribution
  ctx.fillStyle = th.sub;
  ctx.font = `${sz.w * 0.028}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText(attr, sz.w / 2, sz.h - pad - 36);

  // Bottom star
  ctx.fillStyle = th.text;
  ctx.font = `${sz.w * 0.045}px serif`;
  ctx.fillText('✦', sz.w / 2, sz.h - pad - 14);

  document.getElementById('posterOutput').classList.add('visible');
}

function wrapText(ctx, text, x, startY, maxW, fontSize, fontFace, dir) {
  ctx.font = `${fontSize}px ${fontFace}`;
  ctx.textAlign = 'center';
  const words = text.split(' ');
  let line = '', y = startY;
  const lh = fontSize * 1.55;
  words.forEach(w => {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y);
      line = w;
      y += lh;
    } else {
      line = test;
    }
  });
  if (line) { ctx.fillText(line, x, y); y += lh; }
  return y;
}

function roundRect(ctx, x, y, w, h, r) {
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

function downloadPoster() {
  const canvas = document.getElementById('posterCanvas');
  const link = document.createElement('a');
  link.download = 'islamic-poster.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ================================================================
// 6. RAMADAN CONTENT PACK GENERATOR
// ================================================================
const RAM_THEMES = [
  { theme: 'The Purpose of Fasting', dua: 'Dua for breaking fast', caption: 'Ramadan is not just about leaving food — it is about attaining Taqwa. 🌙✨ #Ramadan #Fasting #Taqwa', types: ['ct-post', 'ct-story', 'ct-dua'] },
  { theme: 'Night of Qadr — The Hidden Gift', dua: 'Laylatul Qadr dua', caption: 'One night greater than a thousand months. Are you ready to seek it? 🌟 #LaylatulQadr #PowerNight #Ramadan', types: ['ct-reel', 'ct-story', 'ct-dua'] },
  { theme: 'Suhoor Blessings', dua: 'Dua for Suhoor time', caption: 'Wake up 10 minutes before Suhoor ends and use that time for dua. That time is precious. 🤲 #Suhoor #Ramadan', types: ['ct-post', 'ct-story'] },
  { theme: 'The Quran & Ramadan', dua: 'Dua for Quran recitation', caption: 'Ramadan is the month of the Quran. Even one ayah a day counts. 📖 #Quran #Ramadan #DailyAyah', types: ['ct-post', 'ct-reel'] },
  { theme: 'Charity — Zakat & Sadaqah', dua: 'Dua for giving charity', caption: 'The Prophet ﷺ was most generous in Ramadan. Be like him. 💛 #Zakat #Sadaqah #Ramadan #Charity', types: ['ct-post', 'ct-story', 'ct-reel'] },
  { theme: 'Family Iftaar Moments', dua: 'Dua at Iftaar', caption: 'The best Iftaar is one shared with family. Cherish every moment. 🍽️❤️ #Iftaar #FamilyFirst #Ramadan', types: ['ct-story', 'ct-reel'] },
  { theme: 'Tarawih — Night Prayers', dua: 'Dua before Tarawih', caption: 'Tarawih is your nightly gift of connection with Allah. Don\'t miss it. 🕌✨ #Tarawih #NightPrayer #Ramadan', types: ['ct-post', 'ct-story'] },
  { theme: 'Seeking Forgiveness', dua: 'Sayyidul Istigfar', caption: 'Ramadan is your reset button. Seek forgiveness — Allah is Al-Ghafour. 🌸 #Istigfar #Tawbah #Ramadan', types: ['ct-post', 'ct-dua'] },
  { theme: 'The Last 10 Nights Begin', dua: 'Dua for last 10 nights', caption: 'The final stretch. Intensify your worship. The best nights of the year are here. 🌟 #Last10Nights #Ramadan', types: ['ct-reel', 'ct-story', 'ct-dua'] },
  { theme: 'Eid Mubarak — Celebration!', dua: 'Eid Takbeer', caption: 'Eid Mubarak! May Allah accept our fasts, prayers and duas. Taqabbal Allahu minna wa minkum! 🌙🎉 #EidMubarak', types: ['ct-post', 'ct-story', 'ct-reel', 'ct-dua'] },
];

const WEEK_THEMES = {
  week1: RAM_THEMES.slice(0, 3),
  week2: RAM_THEMES.slice(3, 7),
  week3: RAM_THEMES.slice(7, 10),
  full: RAM_THEMES,
};

const TYPE_LABELS = { 'ct-post': '📌 Post', 'ct-story': '📱 Story', 'ct-reel': '🎬 Reel', 'ct-dua': '🤲 Dua' };

function generateRamadan() {
  const pack = document.getElementById('ramPack').value;
  const days = WEEK_THEMES[pack] || WEEK_THEMES.full;

  fakeGenerate('ramOutput', 1100, () => {
    const grid = document.getElementById('ramCalendar');
    grid.innerHTML = '';
    days.forEach((day, i) => {
      const types = day.types.map(t => `<span class="ct-badge ${t}">${TYPE_LABELS[t]}</span>`).join('');
      grid.innerHTML += `
        <div class="day-card">
          <div class="day-num">Day ${i + 1} — ${pack === 'full' ? 'Full Ramadan' : pack.replace('week', 'Week ')}</div>
          <div class="day-theme">${day.theme}</div>
          <div class="day-caption" style="font-size:.79rem;color:var(--muted)">${day.caption}</div>
          <div style="font-size:.76rem;color:var(--teal-l);margin-top:6px">🤲 ${day.dua}</div>
          <div class="content-types">${types}</div>
          <button class="btn btn-outline btn-sm" style="margin-top:12px;width:100%" onclick="copyText('${day.caption.replace(/'/g, "\\'")}',this,'Copy Caption')">Copy Caption</button>
        </div>`;
    });
  });
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const ct = document.getElementById('capTopic');
  if (ct) ct.placeholder = 'e.g. Sabr, Ramadan, Jummah, Taqwa...';
  const pq = document.getElementById('posterQuote');
  if (pq) pq.placeholder = 'Enter an Islamic quote, ayah, or hadith...';
  // Init Quran grid
  if (typeof initQuranGrid === 'function') initQuranGrid();
  // Init prayer times
  if (typeof renderPrayerTimes === 'function') renderPrayerTimes();
  if (typeof startClock === 'function') startClock();
  // Init Ramadan 2026 calendar
  if (typeof renderRamadanCalendar === 'function') renderRamadanCalendar();
  // Draw background orbs
  initBackground();
});

function initBackground() {
  // Stars
  const sf = document.getElementById('starField');
  if (sf) {
    sf.innerHTML = '';
    for (let i = 0; i < 120; i++) {
      const s = document.createElement('div');
      s.className = 'star';
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${Math.random() * 3 + 1}px;height:${s.style.width};--dur:${Math.random() * 4 + 2}s;--op:${Math.random() * .8 + .2};animation-delay:${Math.random() * 5}s`;
      sf.appendChild(s);
    }
  }
  // Canvas orbs
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const orbs = [{ x: .2, y: .3, r: 350, c: 'rgba(13,115,119,.12)' }, { x: .8, y: .1, r: 280, c: 'rgba(201,168,76,.08)' }, { x: .5, y: .8, r: 300, c: 'rgba(13,115,119,.07)' }];
  orbs.forEach(o => {
    const g = ctx.createRadialGradient(o.x * canvas.width, o.y * canvas.height, 0, o.x * canvas.width, o.y * canvas.height, o.r);
    g.addColorStop(0, o.c); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
  });
}
