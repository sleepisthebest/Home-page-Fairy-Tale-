

var TEXT = {
  en: { home: 'Home', kicker: 'Magical playtime', title: 'Little stories. Big dreams.',
        blurb: 'A joyful audio world for curious little listeners.', listenNow: 'Listen now',
        genresTitle: 'Find a story for every moment', all: 'All', Bedtime: 'Bedtime', Animals: 'Animals',
        Adventure: 'Adventure', Learning: 'Learning', FairyTales: 'Fairy Tales', listen: '▶ Listen to the story',
        nowPlaying: 'Now playing', min: 'min', ages: 'Ages', english: 'Audio is in English',
        dark: 'Dark', light: 'Light', footer: '✦ WonderTales • Magical playtime' },
  km: { home: 'ទំព័រដើម', kicker: 'ម៉ោងលេងដ៏អស្ចារ្យ', title: 'រឿងតូចៗ សុបិនធំៗ។',
        blurb: 'ពិភពសំឡេងដ៏រីករាយសម្រាប់អ្នកស្តាប់តូចៗដែលចង់ដឹងចង់ឃើញ។', listenNow: 'ស្តាប់ឥឡូវនេះ',
        genresTitle: 'ស្វែងរករឿងសម្រាប់គ្រប់ពេល', all: 'ទាំងអស់', Bedtime: 'មុនពេលគេង', Animals: 'សត្វ',
        Adventure: 'ដំណើរផ្សងព្រេង', Learning: 'ការរៀន', FairyTales: 'រឿងនិទាន', listen: '▶ ស្តាប់រឿង',
        nowPlaying: 'កំពុងចាក់', min: 'នាទី', ages: 'អាយុ', english: 'សំឡេងជាភាសាអង់គ្លេស',
        dark: 'ងងឹត', light: 'ភ្លឺ', footer: '✦ WonderTales • ម៉ោងលេងដ៏អស្ចារ្យ' },
  zh: { home: '首页', kicker: '神奇的游戏时光', title: '小故事，大梦想。',
        blurb: '为好奇的小听众准备的快乐有声世界。', listenNow: '立即收听',
        genresTitle: '每个时刻都有合适的故事', all: '全部', Bedtime: '睡前故事', Animals: '动物',
        Adventure: '冒险', Learning: '学习', FairyTales: '童话', listen: '▶ 收听故事',
        nowPlaying: '正在播放', min: '分钟', ages: '年龄', english: '音频为英语',
        dark: '深色', light: '浅色', footer: '✦ WonderTales • 神奇的游戏时光' }
};

var GENRES = [
  { key: 'Bedtime',    icon: '🌙', chip: 'bg-[#E4DCFF] text-[#4B2A99]' },
  { key: 'Animals',    icon: '🐰', chip: 'bg-[#FFEBCC] text-[#8A4B00]' },
  { key: 'Adventure',  icon: '🧭', chip: 'bg-[#DDF4EA] text-[#0F6B4B]' },
  { key: 'Learning',   icon: '🌱', chip: 'bg-[#FFE0EA] text-[#9B1F4F]' },
  { key: 'FairyTales', icon: '✨', chip: 'bg-[#F1E6FF] text-[#6A35C4]' }
];

var STORIES = [
  { id: 1, genre: 0, ages: '6–8', seconds: 57, pos: '70% 50%', title: { en: "The Little Prince", km: "ព្រះអង្គម្ចាស់តូច", zh: "小王子" } },
  { id: 2, genre: 0, ages: '3–5', seconds: 102, pos: '50% 45%', title: { en: "Bear’s Cosy Den", km: "រូងដ៏កក់ក្តៅរបស់ខ្លាឃ្មុំ", zh: "小熊温暖的洞穴" } },
  { id: 3, genre: 0, ages: '3–5', seconds: 96, pos: '50% 45%', title: { en: "The Sleepy Cloud", km: "ពពកងងុយដេក", zh: "瞌睡云朵" } },
  { id: 4, genre: 1, ages: '4–8', seconds: 100, pos: '50% 60%', title: { en: "The Moon Rabbit", km: "ទន្សាយព្រះចន្ទ", zh: "月亮兔" } },
  { id: 5, genre: 1, ages: '3–5', seconds: 101, pos: '50% 60%', title: { en: "The Hedgehog’s Umbrella", km: "ឆត្ររបស់ហាតធី", zh: "刺猬的雨伞" } },
  { id: 6, genre: 1, ages: '4–8', seconds: 90, pos: '50% 45%', title: { en: "Fern the Shy Firefly", km: "ផើន សត្វល្អិតភ្លឺដ៏ខ្មាស់អៀន", zh: "害羞的萤火虫小芽" } },
  { id: 7, genre: 2, ages: '5–9', seconds: 91, pos: '50% 50%', title: { en: "The Tiny Dragon", km: "នាគតូច", zh: "小小龙" } },
  { id: 8, genre: 2, ages: '3–5', seconds: 94, pos: '50% 78%', title: { en: "Little Duck and the Lantern", km: "កូនទាតូច និងចង្កៀង", zh: "小鸭子和灯笼" } },
  { id: 9, genre: 2, ages: '5–9', seconds: 96, pos: '50% 50%', title: { en: "The Treasure of Pebble Beach", km: "កំណប់នៅឆ្នេរថ្មគ្រួស", zh: "鹅卵石海滩的宝藏" } },
  { id: 10, genre: 3, ages: '6–8', seconds: 99, pos: '50% 55%', title: { en: "A Garden at Dusk", km: "សួនច្បារនៅពេលព្រលប់", zh: "黄昏的花园" } },
  { id: 11, genre: 3, ages: '3–5', seconds: 91, pos: '50% 10%', title: { en: "Captain Button Counts to Ten", km: "ប្រធានប៊ូតុងរាប់ដល់ដប់", zh: "纽扣船长数到十" } },
  { id: 12, genre: 3, ages: '4–8', seconds: 93, pos: '50% 40%', title: { en: "Poppy and the Colour Brush", km: "ផប៉ី និងជក់ពណ៌", zh: "波比和彩色画笔" } },
  { id: 13, genre: 4, ages: '5–9', seconds: 102, pos: '50% 50%', title: { en: "The Three Wishes of Wren", km: "បំណងបីរបស់វ៉េន", zh: "小鹪鹩的三个愿望" } },
  { id: 14, genre: 4, ages: '4–8', seconds: 102, pos: '50% 47%', title: { en: "The Lantern Fairy of Willow Lane", km: "ទេពធីតាចង្កៀងនៃផ្លូវវីលូ", zh: "柳树小巷的灯笼仙子" } },
  { id: 15, genre: 4, ages: '5–9', seconds: 98, pos: '50% 50%', title: { en: "The Princess and the Golden Key", km: "ម្ចាស់ក្សត្រី និងកូនសោមាស", zh: "公主和金钥匙" } }
];


var $ = function (selector) { return document.querySelector(selector); };

var lang = 'en';
var genreFilter = -1;
var current = 0;
var audio = $('#audio');

function t(key) { return TEXT[lang][key]; }
function minutes(s) { return Math.max(1, Math.round(s.seconds / 60)); }
function clock(n) {
  n = Math.floor(n || 0);
  return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
}


function drawFilters() {
  var html = '';
  var all = [{ key: 'all', icon: '', chip: 'bg-secondary text-primary dark:bg-secondary-dark dark:text-primary-dark' }].concat(GENRES);
  all.forEach(function (g, i) {
    var number = i - 1;
    var selected = number === genreFilter ? 'ring-4 ring-primary dark:ring-primary-dark' : '';
    html += '<button data-genre="' + number + '" class="rounded-full px-5 py-3 font-medium transition hover:-translate-y-0.5 ' +
            g.chip + ' ' + selected + '">' + g.icon + ' ' + t(g.key) + '</button>';
  });
  $('#filters').innerHTML = html;
}

function cardHTML(s) {
  var g = GENRES[s.genre];
  var playing = s.id === current ? 'ring-4 ring-accent' : '';
  return '' +
    '<button data-id="' + s.id + '" class="block w-full overflow-hidden rounded-[26px] border-[3px] border-line bg-card text-left transition hover:-translate-y-1 hover:shadow-lg dark:border-line-dark dark:bg-card-dark ' + playing + '">' +
      '<img src="assets/images/story-' + s.id + '.jpg" alt="" class="aspect-[4/3] w-full object-cover" style="object-position:' + s.pos + '">' +
      '<div class="p-4">' +
        '<span class="mb-2 inline-block rounded-full px-3 py-0.5 text-sm font-semibold ' + g.chip + '">' + g.icon + ' ' + t(g.key) + '</span>' +
        '<h3 class="font-heading text-xl font-semibold">' + s.title[lang] + '</h3>' +
        '<p class="text-sm text-muted dark:text-muted-dark">' + minutes(s) + ' ' + t('min') + ' • ' + t('ages') + ' ' + s.ages + '</p>' +
        '<p class="mt-2 font-semibold text-primary dark:text-primary-dark">' + t('listen') + '</p>' +
      '</div>' +
    '</button>';
}

function drawCards() {
  var html = '';
  STORIES.forEach(function (s) {
    if (genreFilter === -1 || s.genre === genreFilter) html += cardHTML(s);
  });
  $('#cards').innerHTML = html;
}


function currentStory() { return STORIES.filter(function (s) { return s.id === current; })[0]; }

function drawPlayerText() {
  $('#pLabel').textContent = t('nowPlaying');
  if (current) $('#pTitle').textContent = currentStory().title[lang];
  $('#pNote').textContent = t('english');
  $('#pNote').classList.toggle('hidden', lang === 'en');
}

function playStory(id) {
  current = id;
  var s = currentStory();
  audio.src = 'assets/audio/en/' + id + '.mp3';
  audio.play();
  $('#pImg').src = 'assets/images/story-' + id + '.jpg';
  $('#player').classList.remove('hidden');
  document.body.classList.add('pb-32');
  drawPlayerText();
  drawCards();
}

audio.addEventListener('timeupdate', function () {
  var d = audio.duration || currentStory().seconds;
  $('#pCur').textContent = clock(audio.currentTime);
  $('#pDur').textContent = clock(d);
  $('#pSeek').value = Math.round(audio.currentTime / d * 1000);
});
audio.addEventListener('play',  function () { $('#pPlay').textContent = '❚❚'; });
audio.addEventListener('pause', function () { $('#pPlay').textContent = '▶'; });


$('#cards').addEventListener('click', function (e) {
  var card = e.target.closest('button[data-id]');
  if (card) playStory(Number(card.dataset.id));
});

$('#filters').addEventListener('click', function (e) {
  var b = e.target.closest('button[data-genre]');
  if (!b) return;
  genreFilter = Number(b.dataset.genre);
  drawFilters();
  drawCards();
});

$('#pPlay').addEventListener('click', function () { if (audio.paused) audio.play(); else audio.pause(); });
$('#pBack').addEventListener('click', function () { audio.currentTime = Math.max(0, audio.currentTime - 15); });
$('#pFwd').addEventListener('click',  function () { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 15); });
$('#pSeek').addEventListener('input', function () { if (audio.duration) audio.currentTime = this.value / 1000 * audio.duration; });
$('#pClose').addEventListener('click', function () {
  audio.pause();
  current = 0;
  $('#player').classList.add('hidden');
  document.body.classList.remove('pb-32');
  drawCards();
});

function setLanguage(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
  $('#footerText').textContent = t('footer');
  $('#langSelect').value = l;
  drawFilters(); drawCards(); drawPlayerText(); setThemeButton();
  try { localStorage.setItem('wt-lang', l); } catch (e) {}
}
$('#langSelect').addEventListener('change', function () { setLanguage(this.value); });

function setThemeButton() {
  var dark = document.documentElement.classList.contains('dark');
  $('#themeBtn').textContent = dark ? '☀ ' + t('light') : '☾ ' + t('dark');
}
$('#themeBtn').addEventListener('click', function () {
  document.documentElement.classList.toggle('dark');
  setThemeButton();
  try { localStorage.setItem('wt-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
});


var savedLang = 'en', savedTheme = '';
try { savedLang = localStorage.getItem('wt-lang') || 'en'; savedTheme = localStorage.getItem('wt-theme') || ''; } catch (e) {}
var wantsDark = savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
if (wantsDark) document.documentElement.classList.add('dark');
setLanguage(savedLang);
