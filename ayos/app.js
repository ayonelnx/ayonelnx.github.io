/* AyOS — статичный сайт: i18n (RU/EN), roadmap, мобильное меню */

/* ---------- словарь ---------- */
const I18N = {
  ru: {
    'nav.features': 'Возможности',
    'nav.why': 'Почему AyOS',
    'nav.roadmap': 'Roadmap',
    'nav.download': 'Скачать',
    'hero.beta': 'AyOS в бета-тесте. Пробуйте на свой страх и риск!',
    'hero.title': 'Linux, который не мешает жить',
    'hero.sub': 'Свежий Arch внутри. Понятный установщик снаружи. Система в духе EndeavourOS — но без мусора, который тащит за собой чужой «дружелюбный» софт.',
    'hero.download': 'Скачать AyOS',
    'hero.features': 'Посмотреть возможности',
    'hero.badge.privacy': 'Без телеметрии',
    'hero.badge.arch': 'На базе Arch',
    'features.title': 'Возможности',
    'features.sub': 'То, что есть, и то, чего сознательно нет.',
    'features.f1.title': 'Arch без боли',
    'features.f1.desc': 'Свежие пакеты, pacman и AUR из коробки. Но установщик Calamares проведёт от ISO до рабочего стола за несколько кликов — без ручной разметки диска.',
    'features.f2.title': 'Ноль мусора',
    'features.f2.desc': 'Ни предустановленных «магазинов», ни промо-приложений, ни софта, за который кто-то заплатил. Только система и KDE Plasma.',
    'features.f3.title': 'Приватность по умолчанию',
    'features.f3.desc': 'Ноль телеметрии. AyOS не собирает данные об использовании — твой компьютер остаётся твоим.',
    'features.f4.title': 'Plasma без перекройки',
    'features.f4.desc': 'Аккуратная тема в духе Material You, но стандартное поведение Plasma сохранено: любые гайды и виджеты работают как в вики.',
    'features.f5.title': 'Честный Arch, не форк',
    'features.f5.desc': 'Свои репозитории не заменяют архивные. Обновления приходят от Arch напрямую, система остаётся совместимой с любыми инструкциями для Arch.',
    'features.f6.title': 'Welcome-экран',
    'features.f6.desc': 'После установки — короткая стартовая точка: обновить систему, поставить драйверы, почитать советы. И всё, дальше система не лезет с подсказками.',
    'why.title': 'Почему AyOS',
    'why.sub': 'В духе EndeavourOS — но строже к содержимому.',
    'why.like.title': 'Что взято как в EndeavourOS',
    'why.like.l1': 'Близкая к чистому Arch система',
    'why.like.l2': 'Графический установщик вместо ручной консоли',
    'why.like.l3': 'Rolling release без переходов на «версии»',
    'why.like.l4': 'Уважение к выбору пользователя',
    'why.unlike.title': 'Чего здесь нет',
    'why.unlike.l1': 'Навязанных snap и flatpak-прослойки «на всякий случай»',
    'why.unlike.l2': 'Собственных репозиториев, отстающих от Arch',
    'why.unlike.l3': 'Телеметрии и отчётов «для улучшения продукта»',
    'why.unlike.l4': 'Десятков предустановленных приложений для галочки',
    'roadmap.title': 'Путь к стабильному релизу',
    'roadmap.done': 'готово',
    'roadmap.item.done': 'Готово',
    'roadmap.item.planned': 'В планах',
    'roadmap.note': 'Список живёт в репозитории и обновляется вместе с разработкой.',
    'cta.title': 'Твоя система. Твои правила.',
    'cta.sub': 'Скачай AyOS Latest — одна редакция, ничего выбирать не нужно.',
    'cta.download': 'Скачать релиз',
    'footer.source': 'Исходники сайта',
    'menu.open': 'Открыть меню',
    'menu.close': 'Закрыть меню',
  },
  en: {
    'nav.features': 'Features',
    'nav.why': 'Why AyOS',
    'nav.roadmap': 'Roadmap',
    'nav.download': 'Download',
    'hero.beta': 'AyOS is in beta. Try it at your own risk!',
    'hero.title': 'Linux that stays out of your way',
    'hero.sub': 'Fresh Arch under the hood, a friendly installer on the surface. Built in the spirit of EndeavourOS — but without the junk that comes bundled with someone else’s idea of “user-friendly”.',
    'hero.download': 'Download AyOS',
    'hero.features': 'See the features',
    'hero.badge.privacy': 'No telemetry',
    'hero.badge.arch': 'Arch-based',
    'features.title': 'Features',
    'features.sub': 'What’s here — and what’s deliberately not.',
    'features.f1.title': 'Arch without the pain',
    'features.f1.desc': 'Fresh packages, pacman and AUR out of the box. But the Calamares installer takes you from ISO to desktop in a few clicks — no manual disk partitioning.',
    'features.f2.title': 'Zero junk',
    'features.f2.desc': 'No bundled “stores”, no promo apps, no sponsored software. Just the system and KDE Plasma.',
    'features.f3.title': 'Private by default',
    'features.f3.desc': 'Zero telemetry. AyOS doesn’t collect usage data — your computer stays yours.',
    'features.f4.title': 'Plasma, not a re-skin',
    'features.f4.desc': 'A tidy Material You-inspired theme, but Plasma behaves stock: any guide or widget from the wiki works as documented.',
    'features.f5.title': 'Honest Arch, not a fork',
    'features.f5.desc': 'No custom repos shadowing the archives. Updates come straight from Arch, so the system stays compatible with every Arch guide.',
    'features.f6.title': 'Welcome screen',
    'features.f6.desc': 'After install, one short starting point: update the system, install drivers, read a few tips. After that, the system leaves you alone.',
    'why.title': 'Why AyOS',
    'why.sub': 'EndeavourOS spirit — stricter about what’s inside.',
    'why.like.title': 'Kept from the EndeavourOS way',
    'why.like.l1': 'A system close to vanilla Arch',
    'why.like.l2': 'A graphical installer instead of console work',
    'why.like.l3': 'Rolling release, no “version” jumps',
    'why.like.l4': 'Respect for the user’s choices',
    'why.unlike.title': 'What you won’t find here',
    'why.unlike.l1': 'Forced snap or a flatpak layer “just in case”',
    'why.unlike.l2': 'Custom repositories lagging behind Arch',
    'why.unlike.l3': 'Telemetry and “product improvement” reports',
    'why.unlike.l4': 'A dozen bundled apps ticking boxes nobody asked for',
    'roadmap.title': 'Road to the stable release',
    'roadmap.done': 'done',
    'roadmap.item.done': 'Done',
    'roadmap.item.planned': 'Planned',
    'roadmap.note': 'The list lives in the repository and updates along with development.',
    'cta.title': 'Your system. Your rules.',
    'cta.sub': 'Download AyOS Latest — one edition, nothing to choose.',
    'cta.download': 'Download the release',
    'footer.source': 'Website source',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
  },
};

const roadmap = [
  { ru: 'Создание образа', en: 'Building the image', done: true },
  { ru: 'Создание оформления', en: 'Creating the theme', done: true },
  { ru: 'Полное тестирование', en: 'Full testing', done: false },
  { ru: 'Появление логотипа в fastfetch', en: 'Logo in fastfetch', done: false },
  { ru: 'Добавление новых сборок для новичков', en: 'More beginner builds', done: false },
  { ru: 'Создание своего GUI-менеджера приложений', en: 'Own GUI package manager', done: false },
  { ru: 'Адаптация под новичков', en: 'Beginner-friendly polish', done: false },
  { ru: 'Создание дистрибутива на другой базе', en: 'A distro on another base', done: false },
];

const releaseUrl = 'https://github.com/AyOS-Linux/ayosiso/releases/tag/26.2.1';

let lang = 'ru';
try { lang = localStorage.getItem('ayos-lang') || 'ru'; } catch (e) {}

/* ---------- i18n ---------- */
function applyLang(next) {
  lang = next;
  try { localStorage.setItem('ayos-lang', lang); } catch (e) {}
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = I18N[lang][key];
    if (val != null) el.textContent = val;
  });

  document.title = lang === 'ru'
    ? 'AyOS — Linux, который не мешает жить'
    : 'AyOS — Linux that stays out of your way';

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const [attr, key] = el.getAttribute('data-i18n-attr').split(':');
    const val = I18N[lang][key];
    if (val != null) el.setAttribute(attr, val);
  });

  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = lang === 'ru' ? 'EN' : 'RU';

  renderRoadmap();
}

/* ---------- roadmap ---------- */
function renderRoadmap() {
  const list = document.getElementById('roadmap-list');
  if (!list) return;
  list.innerHTML = '';

  roadmap.forEach((item, i) => {
    const card = document.createElement('article');
    card.className = 'card roadmap-item' + (item.done ? ' done' : '');
    const num = item.done
      ? '<span class="material-symbols-rounded">check</span>'
      : String(i + 1).padStart(2, '0');
    card.innerHTML = `
      <span class="step-num${item.done ? ' done' : ''}">${num}</span>
      <div>
        <h3>${lang === 'ru' ? item.ru : item.en}</h3>
        <div class="state">${item.done ? I18N[lang]['roadmap.item.done'] : I18N[lang]['roadmap.item.planned']}</div>
      </div>`;
    list.appendChild(card);
  });

  const doneCount = roadmap.filter((r) => r.done).length;
  const progress = document.getElementById('roadmap-progress');
  if (progress) progress.textContent = `${doneCount} / ${roadmap.length}`;
}

/* ---------- мобильное меню ---------- */
function initMenu() {
  const btn = document.getElementById('menu-button');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  const setOpen = (open) => {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.material-symbols-rounded').textContent = open ? 'close' : 'menu';
  };

  btn.addEventListener('click', () => setOpen(menu.hidden));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target) && e.target !== btn) setOpen(false);
  });
}

/* ---------- go ---------- */
initMenu();
document.getElementById('lang-toggle')?.addEventListener('click', () => {
  applyLang(lang === 'ru' ? 'en' : 'ru');
});
applyLang(lang);
