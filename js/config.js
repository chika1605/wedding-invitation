/**
 * Конфигурация свадебного приглашения
 * Измените данные под себя и сохраните.
 */
const WEDDING_CONFIG = {
  // Имена (для заголовков, футера, OG)
  names: 'Алина & Дмитрий',
  namesShort: 'Алина и Дмитрий',

  // Дата и время
  weddingDate: '15 августа 2026',
  weddingTime: '15:00',
  weddingDateTimeISO: '2026-08-15T15:00:00', // для обратного отсчёта (локальное время)

  // Пригласительный текст
  invitationText: `Дорогие друзья и родные!

Мы рады пригласить вас на наш самый важный день — день нашей свадьбы.

Будем счастливы разделить с вами радость этого праздника.`,

  // Фото для hero (фон опционально), фото-стек, галерея
  heroBackgroundImage: 'images/hero-bg.png',
  photoStackImages: [
    'images/couple-1.png',
    'images/couple-3.png',
    'images/couple-1 (1).png'
  ],
  galleryImages: [
    'images/gallery-1.png',
    'images/gallery-2.png'
  ],

  // Место. Карта: откройте место в Google Maps → Поделиться → Встроить карту → скопируйте src из iframe
  location: {
    name: 'Ресторан «Сады»',
    address: 'ул. Цветочная, 12, Москва',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2243.0!2d37.6!3d55.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDQ1JzAwLjAiTiAzN8KwMzYnMDAuMCJF!5e0!3m2!1sru!2sru!4v1234567890'
  },

  // Таймлайн дня
  timeline: [
    { time: '15:00', description: 'Церемония' },
    { time: '16:30', description: 'Фуршет' },
    { time: '18:00', description: 'Банкет' },
    { time: '22:00', description: 'Торт и танцы' }
  ],

  // Дресс-код
  dresscode: 'Мы будем рады, если вы поддержите палитру: нежные и пастельные тона. Мужчинам — костюм или рубашка; дамам — платье или элегантный образ.',

  // RSVP
  rsvpTitle: 'Подтвердите, пожалуйста, участие',
  rsvpNote: 'Ответьте до 1 августа 2026 года.',
  rsvpSubmitLabel: 'Отправить ответ',
  // Куда отправлять форму (если используете сервис — укажите action и method)
  rsvpFormAction: '#',
  rsvpFormMethod: 'get'
};
