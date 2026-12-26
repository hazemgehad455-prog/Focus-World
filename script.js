const SPLASH_DURATION_MS = 2500;

const LANGUAGES = [
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
  { code: 'it', label: 'Italiano', dir: 'ltr' },
  { code: 'pt', label: 'Português', dir: 'ltr' },
  { code: 'ru', label: 'Русский', dir: 'ltr' },
  { code: 'zh', label: '中文 (简体)', dir: 'ltr' },
  { code: 'zh-TW', label: '中文 (繁體)', dir: 'ltr' },
  { code: 'ja', label: '日本語', dir: 'ltr' },
  { code: 'ko', label: '한국어', dir: 'ltr' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr' },
  { code: 'fa', label: 'فارسی', dir: 'rtl' },
  { code: 'ur', label: 'اردو', dir: 'rtl' },
  { code: 'hi', label: 'हिन्दी', dir: 'ltr' },
  { code: 'bn', label: 'বাংলা', dir: 'ltr' },
  { code: 'id', label: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'vi', label: 'Tiếng Việt', dir: 'ltr' },
  { code: 'nl', label: 'Nederlands', dir: 'ltr' },
  { code: 'pl', label: 'Polski', dir: 'ltr' },
  { code: 'sv', label: 'Svenska', dir: 'ltr' },
  { code: 'el', label: 'Ελληνικά', dir: 'ltr' },
  { code: 'he', label: 'עברית', dir: 'rtl' }
];

const UI = {
  ar: {
    back: '← رجوع',
    score: 'النقاط',
    chooseLang: 'اختر اللغة',
    allLangs: 'جميع اللغات متاحة',
    categories: 'اختر القسم',
    catSub: '5 أقسام • كل قسم 5 ألعاب (25 لعبة)',
    solved: 'تم الحل',
    play: 'العب',
    stage: (catName, num) => `${catName} • مرحلة ${num} / 25`,
    correct: 'أحسنت! ننتقل للعبة التالية...',
    gameOver: 'انتهت المحاولة!',
    gameOverDesc: 'لا بأس، حاول مرة أخرى لتتعلم!',
    stageLabel: 'المرحلة',
    curScoreLabel: 'النقاط الحالية',
    restart: '↻ إعادة اللعب',
    backCats: 'العودة للأقسام',
    win: 'مبروك! أنت بطل عالم التركيز',
    winDesc: 'أكملت جميع المراحل الـ 25 بنجاح!',
    fullScore: 'النقاط كاملة!',
    backHome: 'العودة للبداية',
    certBtn: 'عرض الشهادة / الإنجازات',
    certText: 'شهادة إتمام: أتممت 25/25 لعبة في عالم التركيز (Focus World).'
  },
  en: {
    back: '← Back',
    score: 'Points',
    chooseLang: 'Choose Language',
    allLangs: 'All languages available',
    categories: 'Choose Category',
    catSub: '5 categories • 5 games each (25 games)',
    solved: 'Solved',
    play: 'Play',
    stage: (catName, num) => `${catName} • Stage ${num} / 25`,
    correct: 'Great! Moving to the next game...',
    gameOver: 'Game Over!',
    gameOverDesc: 'No worries, try again to learn!',
    stageLabel: 'Stage',
    curScoreLabel: 'Current Points',
    restart: '↻ Play Again',
    backCats: 'Back to Categories',
    win: 'Congrats! Focus World Champion',
    winDesc: 'You completed all 25 stages!',
    fullScore: 'Full Score!',
    backHome: 'Back to Start',
    certBtn: 'View Certificate / Achievements',
    certText: 'Completion Certificate: 25/25 Focus World games completed.'
  }
};

const QUESTION_TRANSLATIONS = {
  ar: {
    'لون 1: أحمر': { title: 'لون 1: أحمر', q: 'اختر اللون الأحمر' },
    'لون 2: أزرق': { title: 'لون 2: أزرق', q: 'اختر اللون الأزرق' },
    'لون 3: أخضر': { title: 'لون 3: أخضر', q: 'اختر اللون الأخضر' },
    'لون 4: أصفر': { title: 'لون 4: أصفر', q: 'اختر اللون الأصفر' },
    'لون 5: بنفسجي': { title: 'لون 5: بنفسجي', q: 'اختر اللون البنفسجي' },
    'نمط 1': { title: 'نمط 1', q: 'ما التالي؟ 🔴 🔵 🔴 ❓' },
    'نمط 2': { title: 'نمط 2', q: 'ما التالي؟ ⭐ ⭐ 🌙 ❓' },
    'نمط 3': { title: 'نمط 3', q: 'ما التالي؟ 🍎 🍌 🍎 ❓' },
    'نمط 4': { title: 'نمط 4', q: 'ما التالي؟ ▲ ■ ▲ ❓' },
    'نمط 5': { title: 'نمط 5', q: 'ما التالي؟ 🐱 🐶 🐱 ❓' },
    'شعور 1: سعيد': { title: 'شعور 1: سعيد', q: 'اختر وجه سعيد' },
    'شعور 2: حزين': { title: 'شعور 2: حزين', q: 'اختر وجه حزين' },
    'شعور 3: غاضب': { title: 'شعور 3: غاضب', q: 'اختر وجه غاضب' },
    'شعور 4: متفاجئ': { title: 'شعور 4: متفاجئ', q: 'اختر وجه متفاجئ' },
    'شعور 5: هادئ': { title: 'شعور 5: هادئ', q: 'اختر وجه هادئ' },
    'مختلف 1': { title: 'مختلف 1', q: 'أي شكل هو المختلف في المجموعة؟' },
    'مختلف 2': { title: 'مختلف 2', q: 'أي شكل هو المختلف في المجموعة؟' },
    'مختلف 3': { title: 'مختلف 3', q: 'أي شكل هو المختلف في المجموعة؟' },
    'مختلف 4': { title: 'مختلف 4', q: 'أي شكل هو المختلف في المجموعة؟' },
    'مختلف 5': { title: 'مختلف 5', q: 'أي شكل هو المختلف في المجموعة؟' },
    'رقم 1': { title: 'رقم 1', q: '2 + 3 = ؟' },
    'رقم 2': { title: 'رقم 2', q: '10 - 4 = ؟' },
    'رقم 3': { title: 'رقم 3', q: '3 × 3 = ؟' },
    'رقم 4': { title: 'رقم 4', q: '12 ÷ 3 = ؟' },
    'رقم 5': { title: 'رقم 5', q: '7 + 8 = ؟' }
  },
  en: {
    'لون 1: أحمر': { title: 'Color 1: Red', q: 'Pick the red color' },
    'لون 2: أزرق': { title: 'Color 2: Blue', q: 'Pick the blue color' },
    'لون 3: أخضر': { title: 'Color 3: Green', q: 'Pick the green color' },
    'لون 4: أصفر': { title: 'Color 4: Yellow', q: 'Pick the yellow color' },
    'لون 5: بنفسجي': { title: 'Color 5: Purple', q: 'Pick the purple color' },
    'نمط 1': { title: 'Pattern 1', q: 'What comes next? 🔴 🔵 🔴 ❓' },
    'نمط 2': { title: 'Pattern 2', q: 'What comes next? ⭐ ⭐ 🌙 ❓' },
    'نمط 3': { title: 'Pattern 3', q: 'What comes next? 🍎 🍌 🍎 ❓' },
    'نمط 4': { title: 'Pattern 4', q: 'What comes next? ▲ ■ ▲ ❓' },
    'نمط 5': { title: 'Pattern 5', q: 'What comes next? 🐱 🐶 🐱 ❓' },
    'شعور 1: سعيد': { title: 'Emotion 1: Happy', q: 'Pick the happy face' },
    'شعور 2: حزين': { title: 'Emotion 2: Sad', q: 'Pick the sad face' },
    'شعور 3: غاضب': { title: 'Emotion 3: Angry', q: 'Pick the angry face' },
    'شعور 4: متفاجئ': { title: 'Emotion 4: Surprised', q: 'Pick the surprised face' },
    'شعور 5: هادئ': { title: 'Emotion 5: Calm', q: 'Pick the calm face' },
    'مختلف 1': { title: 'Odd 1', q: 'Which item is the odd one out?' },
    'مختلف 2': { title: 'Odd 2', q: 'Which item is the odd one out?' },
    'مختلف 3': { title: 'Odd 3', q: 'Which item is the odd one out?' },
    'مختلف 4': { title: 'Odd 4', q: 'Which item is the odd one out?' },
    'مختلف 5': { title: 'Odd 5', q: 'Which item is the odd one out?' },
    'رقم 1': { title: 'Number 1', q: '2 + 3 = ?' },
    'رقم 2': { title: 'Number 2', q: '10 - 4 = ?' },
    'رقم 3': { title: 'Number 3', q: '3 × 3 = ?' },
    'رقم 4': { title: 'Number 4', q: '12 ÷ 3 = ?' },
    'رقم 5': { title: 'Number 5', q: '7 + 8 = ?' }
  }
};

function t(key) {
  const dict = UI[state.lang] || UI.en;
  return dict[key] !== undefined ? dict[key] : UI.en[key];
}

function getLocalizedGame(game) {
  const langMap = QUESTION_TRANSLATIONS[state.lang] || QUESTION_TRANSLATIONS.en;
  const tr = langMap[game.title] || QUESTION_TRANSLATIONS.en[game.title];
  return {
    title: tr ? tr.title : game.title,
    q: tr ? tr.q : game.q
  };
}

const CATEGORIES = [
  {
    id: 'colors',
    icon: '🎨',
    nameAr: 'الألوان',
    nameEn: 'Colors',
    games: [
      { title: 'لون 1: أحمر', q: 'اختر اللون الأحمر', type: 'color', target: '#ef4444', opts: ['#ef4444', '#3b82f6', '#22c55e', '#eab308'] },
      { title: 'لون 2: أزرق', q: 'اختر اللون الأزرق', type: 'color', target: '#3b82f6', opts: ['#a855f7', '#3b82f6', '#f97316', '#ef4444'] },
      { title: 'لون 3: أخضر', q: 'اختر اللون الأخضر', type: 'color', target: '#22c55e', opts: ['#eab308', '#ef4444', '#22c55e', '#3b82f6'] },
      { title: 'لون 4: أصفر', q: 'اختر اللون الأصفر', type: 'color', target: '#eab308', opts: ['#3b82f6', '#eab308', '#a855f7', '#22c55e'] },
      { title: 'لون 5: بنفسجي', q: 'اختر اللون البنفسجي', type: 'color', target: '#a855f7', opts: ['#f97316', '#22c55e', '#ef4444', '#a855f7'] }
    ]
  },
  {
    id: 'patterns',
    icon: '🧩',
    nameAr: 'الأنماط',
    nameEn: 'Patterns',
    games: [
      { title: 'نمط 1', q: 'ما التالي؟ 🔴 🔵 🔴 ❓', type: 'choice', ans: '🔵', opts: ['🔵', '🟢', '🟡', '🟣'] },
      { title: 'نمط 2', q: 'ما التالي؟ ⭐ ⭐ 🌙 ❓', type: 'choice', ans: '⭐', opts: ['🌙', '⭐', '☀️', '⚡'] },
      { title: 'نمط 3', q: 'ما التالي؟ 🍎 🍌 🍎 ❓', type: 'choice', ans: '🍌', opts: ['🍇', '🍊', '🍌', '🍉'] },
      { title: 'نمط 4', q: 'ما التالي؟ ▲ ■ ▲ ❓', type: 'choice', ans: '■', opts: ['■', '●', '◆', '★'] },
      { title: 'نمط 5', q: 'ما التالي؟ 🐱 🐶 🐱 ❓', type: 'choice', ans: '🐶', opts: ['🐰', '🐼', '🦊', '🐶'] }
    ]
  },
  {
    id: 'emotions',
    icon: '😊',
    nameAr: 'المشاعر',
    nameEn: 'Emotions',
    games: [
      { title: 'شعور 1: سعيد', q: 'اختر وجه سعيد', type: 'choice', ans: '😊', opts: ['😢', '😊', '😡', '😮'] },
      { title: 'شعور 2: حزين', q: 'اختر وجه حزين', type: 'choice', ans: '😢', opts: ['😢', '😌', '😁', '😎'] },
      { title: 'شعور 3: غاضب', q: 'اختر وجه غاضب', type: 'choice', ans: '😡', opts: ['😊', '😴', '😡', '🙂'] },
      { title: 'شعور 4: متفاجئ', q: 'اختر وجه متفاجئ', type: 'choice', ans: '😮', opts: ['😮', '😢', '😠', '😇'] },
      { title: 'شعور 5: هادئ', q: 'اختر وجه هادئ', type: 'choice', ans: '😌', opts: ['😜', '🤯', '😌', '😭'] }
    ]
  },
  {
    id: 'odd',
    icon: '🔍',
    nameAr: 'المختلف',
    nameEn: 'Odd One Out',
    games: [
      { title: 'مختلف 1', q: 'أي شكل هو المختلف في المجموعة؟', visual: ['🍎', '🍎', '🍊', '🍎'], type: 'choice', ans: '🍊', opts: ['🍎', '🍊', '🍎', '🍎'] },
      { title: 'مختلف 2', q: 'أي شكل هو المختلف في المجموعة؟', visual: ['🚗', '🚌', '🚗', '🚗'], type: 'choice', ans: '🚌', opts: ['🚗', '🚌', '🚗', '🚗'] },
      { title: 'مختلف 3', q: 'أي شكل هو المختلف في المجموعة؟', visual: ['⭐', '⭐', '⭐', '🌙'], type: 'choice', ans: '🌙', opts: ['⭐', '🌙', '⭐', '⭐'] },
      { title: 'مختلف 4', q: 'أي شكل هو المختلف في المجموعة؟', visual: ['🐱', '🐱', '🐶', '🐱'], type: 'choice', ans: '🐶', opts: ['🐱', '🐶', '🐱', '🐱'] },
      { title: 'مختلف 5', q: 'أي شكل هو المختلف في المجموعة؟', visual: ['⚽', '⚽', '🏀', '⚽'], type: 'choice', ans: '🏀', opts: ['⚽', '🏀', '⚽', '⚽'] }
    ]
  },
  {
    id: 'numbers',
    icon: '🔢',
    nameAr: 'الأرقام',
    nameEn: 'Numbers',
    games: [
      { title: 'رقم 1', q: '2 + 3 = ؟', type: 'choice', ans: '5', opts: ['4', '5', '6', '7'] },
      { title: 'رقم 2', q: '10 - 4 = ؟', type: 'choice', ans: '6', opts: ['5', '6', '8', '9'] },
      { title: 'رقم 3', q: '3 × 3 = ؟', type: 'choice', ans: '9', opts: ['6', '7', '9', '12'] },
      { title: 'رقم 4', q: '12 ÷ 3 = ؟', type: 'choice', ans: '4', opts: ['3', '4', '5', '6'] },
      { title: 'رقم 5', q: '7 + 8 = ؟', type: 'choice', ans: '15', opts: ['13', '14', '15', '16'] }
    ]
  }
];

const FLAT_GAMES = [];
CATEGORIES.forEach((cat, ci) => {
  cat.games.forEach((g, gi) => {
    FLAT_GAMES.push({ catIndex: ci, gameIndex: gi, cat, game: g });
  });
});

let state = {
  screen: 'screen-logo',
  lang: 'ar',
  score: 0,
  solved: new Set(),
  currentCatIndex: 0,
  currentGameIndex: 0,
  locked: false,
  timer: null,
  splashTimer: null
};

function clearTimer() {
  if (state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
  }
}

function clearSplashTimer() {
  if (state.splashTimer) {
    clearTimeout(state.splashTimer);
    state.splashTimer = null;
  }
}

function updateHud() {
  const hud = document.getElementById('top-hud');
  const backBtn = document.getElementById('back-btn');
  const isLogo = state.screen === 'screen-logo';
  const showBackFromHere = [
    'screen-categories',
    'screen-games',
    'screen-play',
    'screen-gameover',
    'screen-win'
  ].includes(state.screen);

  hud.classList.toggle('hidden', isLogo);
  backBtn.classList.toggle('hidden', !showBackFromHere);
  backBtn.textContent = t('back');
  document.getElementById('score-label').textContent = t('score');
  document.getElementById('global-score').textContent = state.score;
}

function showScreen(id) {
  clearTimer();
  if (id !== 'screen-logo') {
    clearSplashTimer();
  }
  state.locked = false;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  state.screen = id;
  updateHud();
}

function scheduleSplashToLanguages() {
  clearSplashTimer();
  const wrap = document.querySelector('.splash-wrap');
  if (wrap) wrap.classList.remove('fade-out');

  state.splashTimer = setTimeout(() => {
    if (state.screen !== 'screen-logo') return;
    if (wrap) wrap.classList.add('fade-out');
    state.splashTimer = setTimeout(() => {
      if (state.screen === 'screen-logo') {
        goToLanguages();
      }
    }, 420);
  }, SPLASH_DURATION_MS);
}

function goToLanguages() {
  renderLanguages();
  showScreen('screen-lang');
}

function goBack() {
  if (state.screen === 'screen-categories') {
    showScreen('screen-lang');
  } else if (state.screen === 'screen-games') {
    renderCategories();
    showScreen('screen-categories');
  } else if (state.screen === 'screen-play') {
    renderGames(state.currentCatIndex);
    showScreen('screen-games');
  } else if (state.screen === 'screen-gameover' || state.screen === 'screen-win') {
    renderCategories();
    showScreen('screen-categories');
  }
}

function goCategoriesFromResult() {
  renderCategories();
  showScreen('screen-categories');
}

function renderLanguages() {
  const grid = document.getElementById('lang-grid');
  document.getElementById('lang-heading').textContent = t('chooseLang');
  document.getElementById('lang-sub').textContent = t('allLangs');
  grid.innerHTML = '';

  LANGUAGES.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn' + (state.lang === item.code ? ' selected' : '');
    btn.textContent = item.label;
    btn.onclick = () => {
      state.lang = item.code;
      document.documentElement.lang = item.code;
      document.documentElement.dir = item.dir;
      renderCategories();
      showScreen('screen-categories');
    };
    grid.appendChild(btn);
  });
}

function renderCategories() {
  const grid = document.getElementById('categories-grid');
  document.getElementById('cat-heading').textContent = t('categories');
  document.getElementById('cat-sub').textContent = t('catSub');
  grid.innerHTML = '';

  CATEGORIES.forEach((cat, idx) => {
    const solvedCount = cat.games.filter((_, gi) => state.solved.has(`${idx}-${gi}`)).length;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'cat-card';
    card.innerHTML = `
      <div class="cat-left">
        <span class="cat-icon">${cat.icon}</span>
        <div>
          <strong>${state.lang === 'ar' ? cat.nameAr : cat.nameEn}</strong>
          <small>${solvedCount} / 5</small>
        </div>
      </div>
      <span>←</span>
    `;
    card.onclick = () => openCategory(idx);
    grid.appendChild(card);
  });
}

function openCategory(catIndex) {
  state.currentCatIndex = catIndex;
  renderGames(catIndex);
  showScreen('screen-games');
}

function renderGames(catIndex) {
  const cat = CATEGORIES[catIndex];
  const list = document.getElementById('games-list');
  document.getElementById('games-heading').textContent =
    state.lang === 'ar' ? cat.nameAr : cat.nameEn;
  const solvedCount = cat.games.filter((_, gi) => state.solved.has(`${catIndex}-${gi}`)).length;
  document.getElementById('games-progress').textContent = `${t('solved')}: ${solvedCount} / 5`;
  list.innerHTML = '';

  cat.games.forEach((g, gi) => {
    const isSolved = state.solved.has(`${catIndex}-${gi}`);
    const localized = getLocalizedGame(g);
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'game-row' + (isSolved ? ' solved' : '');
    row.innerHTML = `<span>${localized.title}</span><span>${isSolved ? '✔' : t('play')}</span>`;
    row.onclick = () => startSingleGame(catIndex, gi);
    list.appendChild(row);
  });
}

function startSingleGame(catIndex, gameIndex) {
  state.currentCatIndex = catIndex;
  state.currentGameIndex = gameIndex;
  const cat = CATEGORIES[catIndex];
  const game = cat.games[gameIndex];
  const localized = getLocalizedGame(game);

  const flatIndex = FLAT_GAMES.findIndex(
    item => item.catIndex === catIndex && item.gameIndex === gameIndex
  );
  const catName = state.lang === 'ar' ? cat.nameAr : cat.nameEn;
  document.getElementById('stage-banner').textContent = t('stage')(catName, flatIndex + 1);
  document.getElementById('play-cat-badge').textContent = catName;
  document.getElementById('play-game-badge').textContent = localized.title;
  document.getElementById('question-title').textContent = localized.q;

  const visual = document.getElementById('question-visual');
  const box = document.getElementById('options-box');
  const fb = document.getElementById('play-feedback');
  visual.innerHTML = '';
  box.innerHTML = '';
  fb.textContent = '';

  if (game.type === 'color') {
    visual.innerHTML = `<span class="swatch" style="background:${game.target}"></span>`;
    game.opts.forEach(hex => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn';
      btn.innerHTML = `<span class="swatch" style="background:${hex};width:52px;height:52px;"></span>`;
      btn.onclick = () => handleAnswer(hex === game.target);
      box.appendChild(btn);
    });
  } else {
    if (Array.isArray(game.visual)) {
      visual.textContent = game.visual.join('  ');
    }
    game.opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn';
      btn.textContent = opt;
      btn.onclick = () => handleAnswer(opt === game.ans);
      box.appendChild(btn);
    });
  }

  showScreen('screen-play');
}

function handleAnswer(isCorrect) {
  if (state.locked) return;
  state.locked = true;
  document.querySelectorAll('#options-box .opt-btn').forEach(b => (b.disabled = true));

  const flatIndex = FLAT_GAMES.findIndex(
    item => item.catIndex === state.currentCatIndex && item.gameIndex === state.currentGameIndex
  );

  if (!isCorrect) {
    document.getElementById('gameover-title').textContent = t('gameOver');
    document.getElementById('gameover-desc').textContent = t('gameOverDesc');
    document.getElementById('go-stage-label').textContent = t('stageLabel');
    document.getElementById('go-stage').textContent = `${flatIndex + 1} / 25`;
    document.getElementById('go-progress-fill').style.width = `${((flatIndex + 1) / 25) * 100}%`;
    document.getElementById('go-score-label').textContent = t('curScoreLabel');
    document.getElementById('go-score').textContent = state.score;
    document.getElementById('go-restart-btn').textContent = t('restart');
    document.getElementById('go-cats-btn').textContent = t('backCats');
    showScreen('screen-gameover');
    return;
  }

  const key = `${state.currentCatIndex}-${state.currentGameIndex}`;
  if (!state.solved.has(key)) {
    state.solved.add(key);
    state.score = state.solved.size;
  }
  updateHud();

  if (state.solved.size >= FLAT_GAMES.length) {
    document.getElementById('win-title').textContent = t('win');
    document.getElementById('win-desc').textContent = t('winDesc');
    document.getElementById('win-score').textContent = `${state.score} / 25`;
    document.getElementById('win-full-label').textContent = t('fullScore');
    document.getElementById('win-home-btn').textContent = t('backHome');
    document.getElementById('win-cert-btn').textContent = t('certBtn');
    document.getElementById('cert-note').classList.add('hidden');
    showScreen('screen-win');
    return;
  }

  document.getElementById('play-feedback').textContent = t('correct');
  const nextItem = FLAT_GAMES[(flatIndex + 1) % FLAT_GAMES.length];

  state.timer = setTimeout(() => {
    startSingleGame(nextItem.catIndex, nextItem.gameIndex);
  }, 650);
}

function toggleCertNote() {
  const note = document.getElementById('cert-note');
  note.textContent = t('certText');
  note.classList.toggle('hidden');
}

function restartGame() {
  state.score = 0;
  state.solved.clear();
  state.currentCatIndex = 0;
  state.currentGameIndex = 0;
  renderCategories();
  showScreen('screen-categories');
}

updateHud();
scheduleSplashToLanguages();
