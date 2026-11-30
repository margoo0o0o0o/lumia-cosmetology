// ready: false — страница ещё не создана, ссылка остаётся без действия
export const NAV_ITEMS = [
  { label: 'Главная', to: '/', ready: true, end: true },
  { label: 'Услуги', to: '/services', ready: false },
  { label: 'До и после', to: '/portfolio', ready: false },
  { label: 'Отзывы', to: '/reviews', ready: false },
  { label: 'Полезное', to: '/blog', ready: false },
  { label: 'Обо мне', to: '/about', ready: false },
  { label: 'Контакты', to: '/contacts', ready: false },
  { label: 'Личный кабинет', to: '/cabinet', ready: false },
];

export const CTA = { label: 'Записаться', to: '/contacts', ready: false };

export const INSTAGRAM = {
  label: 'Instagram @darya.r_cosmetolog',
  href: 'https://www.instagram.com/darya.r_cosmetolog/',
};

export const FOOTER_COLUMNS = [
  {
    title: 'Навигация',
    links: [
      { label: 'Главная', to: '/', ready: true, end: true },
      { label: 'Услуги и цены', to: '/services', ready: false },
      { label: 'Обо мне', to: '/about', ready: false },
      { label: 'До и после', to: '/portfolio', ready: false },
    ],
  },
  {
    title: 'Пациентам',
    links: [
      { label: 'Отзывы', to: '/reviews', ready: false },
      { label: 'Полезное', to: '/blog', ready: false },
      { label: 'Контакты', to: '/contacts', ready: false },
    ],
  },
  {
    title: 'Связь',
    links: [
      { label: 'Запись на приём', to: '/contacts', ready: false },
      { label: INSTAGRAM.label, href: INSTAGRAM.href, external: true },
    ],
  },
];