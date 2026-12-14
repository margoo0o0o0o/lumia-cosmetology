import { REVIEWS } from './reviews.js';
import { STORY_SLIDES } from './about.js';
import { INSTAGRAM_CARD, CONTACT_CARDS, MAP, SCHEDULE, SCHEDULE_ORDER, TIME_SLOTS } from './contacts.js';

/*
  Тестовые данные админ-панели. Реального сервера пока нет, поэтому всё лежит в памяти
  браузера,когда появится база данных, эти массивы заменятся ответами сервера
*/

export const ADMIN_TABS = [
  { id: 'records', label: 'Записи', icon: 'calendar' },
  { id: 'services', label: 'Услуги', icon: 'layers' },
  { id: 'reviews', label: 'Отзывы', icon: 'star' },
  { id: 'about', label: 'Обо мне', icon: 'info' },
  { id: 'contacts', label: 'Контакты', icon: 'phone' },
];

/* Услуги */

export const ADMIN_CATEGORIES = [
  { id: 'clean', label: 'Очищение и обновление' },
  { id: 'tone', label: 'Тонус, сияние и омоложение' },
  { id: 'care', label: 'Консультации и домашний уход' },
];

// id услуг совпадают с SERVICES из reviews.js, чтобы отзывы ссылались на настоящие услуги.
// цены и тексты ниже тестовые.
export const ADMIN_SERVICES = [
  {
    id: 'uz-clean',
    category: 'clean',
    title: 'Ультразвуковая чистка лица',
    label: '~60 минут · Деликатное очищение',
    price: 'от 70 BYN',
    description: 'Бережное аппаратное очищение поверхности кожи с помощью ультразвуковых волн высокой частоты.',
    forWhom: 'Тусклый, неровный цвет лица, поверхностные чёрные точки.',
    includes: 'Очищение, тонизация, ультразвуковая чистка, маска.',
    howToBook: 'Подходит для первичной записи без консультации.',
    hashtags: '#узчистка #чистаякожа',
    buttonText: 'Записаться на УЗ-чистку',
  },
  {
    id: 'combo-clean',
    category: 'clean',
    title: 'Комбинированная чистка + пилинг',
    label: '~90 минут · Глубокое очищение',
    price: 'от 110 BYN',
    description: 'Сочетание аппаратной и ручной чистки с энзимным пилингом для гладкой и ровной кожи.',
    forWhom: 'Закрытые комедоны, расширенные поры, жирная и комбинированная кожа.',
    includes: 'Очищение, ручная чистка, энзимный пилинг, успокаивающая маска.',
    howToBook: 'Лучше начать с консультации, чтобы подобрать схему.',
    hashtags: '#чистка #пилинг',
    buttonText: 'Записаться на чистку',
  },
  {
    id: 'biorepeel',
    category: 'clean',
    title: 'Пилинг BioRePeel',
    label: '~45 минут · Мягкое обновление',
    price: 'от 95 BYN',
    description: 'Поверхностно-срединный пилинг для выравнивания тона и текстуры без сильного шелушения.',
    forWhom: 'Следы постакне, неровный тон, возрастные изменения.',
    includes: 'Очищение, нанесение пилинга, нейтрализация, SPF-защита.',
    howToBook: 'Рекомендуется курс из нескольких процедур.',
    hashtags: '#biorepeel #пилинг',
    buttonText: 'Записаться на пилинг',
  },
  {
    id: 'carboxy',
    category: 'tone',
    title: 'Карбокситерапия',
    label: '~45 минут · Свежий цвет лица',
    price: 'от 80 BYN',
    description: 'Безынъекционная процедура с углекислым газом для насыщения кожи кислородом и улучшения тонуса.',
    forWhom: 'Усталая кожа, отёки, тусклый цвет лица.',
    includes: 'Очищение, нанесение геля, активация, маска.',
    howToBook: 'Курс обычно состоит из 5–8 процедур.',
    hashtags: '#карбокситерапия #сияние',
    buttonText: 'Записаться на карбокситерапию',
  },
  {
    id: 'massage',
    category: 'tone',
    title: 'Массаж лица',
    label: '~50 минут · Лифтинг и расслабление',
    price: 'от 60 BYN',
    description: 'Моделирующий массаж, который снимает отёк, подтягивает овал и расслабляет мышцы лица.',
    forWhom: 'Отёчность, мышечные зажимы, подготовка к важному событию.',
    includes: 'Очищение, массаж по линиям лица, маска.',
    howToBook: 'Подходит для регулярного ухода раз в неделю.',
    hashtags: '#массажлица #лифтинг',
    buttonText: 'Записаться на массаж',
  },
  {
    id: 'biorev',
    category: 'tone',
    title: 'Биоревитализация',
    label: '~60 минут · Увлажнение изнутри',
    price: 'от 150 BYN',
    description: 'Инъекционное введение гиалуроновой кислоты для глубокого увлажнения и упругости кожи.',
    forWhom: 'Сухая, обезвоженная кожа, первые признаки возрастных изменений.',
    includes: 'Консультация, подбор препарата, процедура, рекомендации по уходу.',
    howToBook: 'Предварительно нужна консультация врача.',
    hashtags: '#биоревитализация #увлажнение',
    buttonText: 'Записаться на консультацию',
  },
  {
    id: 'consult',
    category: 'care',
    title: 'Консультация и подбор ухода',
    label: '~45 минут · Разбор вашей кожи',
    price: '40 BYN',
    description: 'Осмотр кожи, разбор домашнего ухода и подбор схемы под ваш тип кожи и бюджет.',
    forWhom: 'Тем, кто не знает, с чего начать, или хочет пересмотреть уход.',
    includes: 'Осмотр, разбор косметички, схема ухода на утро и вечер.',
    howToBook: 'Хороший первый шаг перед любой процедурой.',
    hashtags: '#консультация #домашнийуход',
    buttonText: 'Записаться на консультацию',
  },
  {
    id: 'rosacea',
    category: 'care',
    title: 'Уход при розацее',
    label: '~60 минут · Мягкое восстановление',
    price: 'от 75 BYN',
    description: 'Деликатные процедуры и подбор домашнего ухода для чувствительной кожи, склонной к покраснениям.',
    forWhom: 'Покраснения, сосудистая сеточка, реакция на холод и стресс.',
    includes: 'Осмотр, успокаивающие процедуры, схема домашнего ухода.',
    howToBook: 'Запись через консультацию.',
    hashtags: '#розацеа #чувствительнаякожа',
    buttonText: 'Записаться на консультацию',
  },
];

/* Отзывы */

export const REVIEW_STATUSES = [
  { id: 'pending', label: 'На модерации' },
  { id: 'published', label: 'Опубликован' },
];

// Опубликованные берём с сайта, а три новых «пришли» на модерацию (имена тестовые)
export const ADMIN_REVIEWS = [
  {
    id: 'new-1',
    name: 'Полина Н.',
    meta: 'Первый визит',
    rating: 5,
    text: 'Пришла на консультацию, и мне за час объяснили, что делать с кожей. Давно искала врача, который не продаёт лишнее.',
    date: '2026-12-10',
    dateLabel: '10 декабря 2026',
    serviceId: 'consult',
    status: 'pending',
  },
  {
    id: 'new-2',
    name: 'Инна Б.',
    meta: '',
    rating: 4,
    text: 'Делала карбокситерапию. Эффект заметен, но хотелось бы больше времени на консультацию в начале.',
    date: '2026-12-08',
    dateLabel: '8 декабря 2026',
    serviceId: 'carboxy',
    status: 'pending',
  },
  {
    id: 'new-3',
    name: 'Елена Г.',
    meta: '3 месяца с Lumia',
    rating: 5,
    text: 'Хожу на массаж лица. Отёки уходят, макияж ложится ровнее. Очень тёплая атмосфера в кабинете.',
    date: '2026-12-05',
    dateLabel: '5 декабря 2026',
    serviceId: 'massage',
    status: 'pending',
  },
  ...REVIEWS.map((review) => ({
    id: review.id,
    name: review.name,
    meta: review.meta,
    rating: review.rating,
    text: review.text,
    date: review.date,
    dateLabel: review.dateLabel,
    serviceId: review.serviceId,
    status: 'published',
  })),
];

/* Записи клиентов (тестовые) */

export const RECORD_STATUSES = [
  { id: 'new', label: 'Новая' },
  { id: 'confirmed', label: 'Подтверждена' },
  { id: 'done', label: 'Проведена' },
  { id: 'cancelled', label: 'Отменена' },
];

export const ADMIN_RECORDS = [
  { id: 'rec-1', client: 'Анна Коваль', phone: '+375 (29) 111-22-33', serviceId: 'uz-clean', date: '2026-12-14', time: '12:00', comment: 'Чёрные точки на носу', status: 'new' },
  { id: 'rec-2', client: 'Мария Орлова', phone: '+375 (33) 444-55-66', serviceId: 'consult', date: '2026-12-14', time: '16:00', comment: '', status: 'confirmed' },
  { id: 'rec-3', client: 'Светлана Рудая', phone: '+375 (25) 777-88-99', serviceId: 'rosacea', date: '2026-12-15', time: '10:00', comment: 'Покраснения на щеках', status: 'confirmed' },
  { id: 'rec-4', client: 'Ольга Мазур', phone: '+375 (44) 321-65-40', serviceId: 'massage', date: '2026-12-11', time: '14:00', comment: '', status: 'done' },
  { id: 'rec-5', client: 'Виктория Пац', phone: '+375 (29) 900-10-20', serviceId: 'biorepeel', date: '2026-12-16', time: '18:00', comment: 'Впервые на пилинге', status: 'new' },
  { id: 'rec-6', client: 'Ксения Дубовик', phone: '+375 (33) 250-30-40', serviceId: 'carboxy', date: '2026-12-12', time: '12:00', comment: '', status: 'cancelled' },
];

/* Обо мне */

// Кадры сторис со страницы «Обо мне»: метка на фото, заголовок главы и текст
export const ADMIN_STORIES = STORY_SLIDES.map((slide) => ({
  id: slide.id,
  label: slide.year,
  title: slide.chapter.title,
  text: slide.text,
}));

/* Контакты */

const contactCard = (id) => CONTACT_CARDS.find((card) => card.id === id).copy;

export const ADMIN_CONTACTS = {
  phone: contactCard('phone'),
  email: contactCard('email'),
  instagram: INSTAGRAM_CARD.text,
  address: contactCard('address'),
};

const pad = (hour) => `${String(hour).padStart(2, '0')}:00`;

/*
  Рабочие дни с понедельника, каждого дня: открыт ли он, часы приёма и слоты,которые клиент видит в форме записи.
*/
export const ADMIN_SCHEDULE = SCHEDULE_ORDER.map((dayIndex) => {
  const day = SCHEDULE[dayIndex];
  const active = day.open !== null;
  const close = active ? day.close : 20;

  return {
    id: `day-${dayIndex}`,
    name: day.day,
    active,
    open: pad(active ? day.open : 10),
    close: pad(close),
    slots: TIME_SLOTS.filter((slot) => Number(slot.slice(0, 2)) <= close),
  };
});

export const ADMIN_MAPS = {
  google: MAP.routes[0].href,
  yandex: MAP.routes[1].href,
  twogis: MAP.routes[2].href,
  house: MAP.steps[0].mark,
  floor: MAP.steps[1].mark,
  office: MAP.steps[2].mark,
};
