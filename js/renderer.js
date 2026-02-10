/**
 * Рендеринг секций по данным из WEDDING_CONFIG (в index.html или config.js)
 */
(function () {
  'use strict';
  var C;
  try {
    C = window.WEDDING_CONFIG;
  } catch (e) {
    C = null;
  }
  if (!C || typeof C !== 'object') {
    C = {
      names: 'Алина & Дмитрий',
      namesShort: 'Алина и Дмитрий',
      weddingDate: '15 августа 2026',
      weddingTime: '15:00',
      weddingDateTimeISO: '2026-08-15T15:00:00',
      invitationText: 'Дорогие друзья и родные!\n\nМы рады пригласить вас на нашу свадьбу.',
      heroBackgroundImage: 'images/hero-bg.png',
      photoStackImages: ['images/couple-1.png', 'images/couple-3.png', 'images/couple-1 (1).png'],
      galleryImages: ['images/gallery-1.png', 'images/gallery-2.png'],
      location: { name: '', address: '', coordinates: '43.241949,76.948465', mapLink: 'https://maps.google.com/?q=43.241949,76.948465', mapEmbedUrl: '' },
      timeline: [],
      dresscode: '',
      rsvpTitle: 'Подтвердите участие',
      rsvpNote: '',
      rsvpSubmitLabel: 'Отправить ответ',
      rsvpFormAction: '#',
      rsvpFormMethod: 'get'
    };
  }
  if (!C.photoStackImages || !C.photoStackImages.length) {
    C.photoStackImages = ['images/couple-1.png', 'images/couple-3.png', 'images/couple-1 (1).png'];
  }
  if (!C.galleryImages || !C.galleryImages.length) {
    C.galleryImages = ['images/gallery-1.png', 'images/gallery-2.png'];
  }

  const container = document.querySelector('[data-wedding-container]');
  if (!container) return;

  // Путь к фото: через сервер — /images/...; с диска — относительный
  function imgUrl(path) {
    if (!path) return '';
    var p = path.replace(/^\//, '');
    var encoded = p.split('/').map(encodeURIComponent).join('/');
    if (window.location.protocol === 'file:') {
      return encoded;
    }
    return '/' + encoded;
  }

  function el(tag, className, content) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (content != null) e.innerHTML = content;
    return e;
  }

  function sectionHero() {
    const section = container.querySelector('[data-section="hero"]');
    if (!section) return;
    section.innerHTML = '';
    const inner = el('div', 'container');
    var heroImgSrc = (C.photoStackImages && C.photoStackImages[0]) ? C.photoStackImages[0] : (C.heroBackgroundImage || '');
    if (heroImgSrc) {
      var heroPhoto = document.createElement('div');
      heroPhoto.className = 'hero__photo';
      var img = document.createElement('img');
      img.className = 'hero__img';
      img.src = imgUrl(heroImgSrc);
      img.alt = C.names;
      img.loading = 'eager';
      img.onerror = function () { heroPhoto.style.display = 'none'; };
      heroPhoto.appendChild(img);
      inner.appendChild(heroPhoto);
    }
    const block = el('div', 'hero__block');
    block.appendChild(el('p', 'hero__label', 'Приглашаем на свадьбу'));
    block.appendChild(el('h1', 'hero__names', C.names));
    block.appendChild(el('p', 'hero__date', C.weddingDate));
    inner.appendChild(block);
    const scrollHint = el('span', 'hero__scroll', 'Прокрутите вниз');
    section.appendChild(inner);
    section.appendChild(scrollHint);
  }

  function sectionInvitation() {
    const section = container.querySelector('[data-section="invitation"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', 'Приглашение');
    const text = el('div', 'invitation__text', (C.invitationText || '').replace(/\n/g, '<br>'));
    section.appendChild(title);
    section.appendChild(text);
  }

  function sectionCalendar() {
    const section = container.querySelector('[data-section="calendar"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', 'Дата и время');
    const block = el('div', 'calendar__block');
    block.appendChild(el('div', 'calendar__date', C.weddingDate));
    block.appendChild(el('div', 'calendar__time', C.weddingTime));
    section.appendChild(title);
    section.appendChild(block);
  }

  function sectionCountdown() {
    const section = container.querySelector('[data-section="countdown"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', 'До свадьбы осталось');
    const grid = el('div', 'countdown__grid');
    const labels = { days: 'дней', hours: 'часов', minutes: 'минут', seconds: 'секунд' };
    ['days', 'hours', 'minutes', 'seconds'].forEach(key => {
      const item = el('div', 'countdown__item');
      item.innerHTML = '<span class="countdown__value" data-count="' + key + '">—</span><span class="countdown__label">' + (labels[key] || key) + '</span>';
      grid.appendChild(item);
    });
    section.appendChild(title);
    section.appendChild(grid);
  }

  function sectionPhotoStack() {
    const section = container.querySelector('[data-section="photo-stack"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', 'Мы');
    const wrap = el('div', 'photo-stack__wrap');
    (C.photoStackImages || []).forEach(src => {
      const img = document.createElement('img');
      img.className = 'photo-stack__img';
      img.src = imgUrl(src);
      img.alt = C.names;
      img.loading = 'lazy';
      img.onerror = function () { this.style.display = 'none'; };
      wrap.appendChild(img);
    });
    section.appendChild(title);
    section.appendChild(wrap);
  }

  function sectionGallery() {
    const section = container.querySelector('[data-section="gallery"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', 'Фотографии');
    const grid = el('div', 'gallery__grid');
    (C.galleryImages || []).forEach(src => {
      const item = el('div', 'gallery__item');
      const img = document.createElement('img');
      img.src = imgUrl(src);
      img.alt = '';
      img.loading = 'lazy';
      img.onerror = function () { this.parentElement.style.background = '#e8e4dc'; };
      item.appendChild(img);
      grid.appendChild(item);
    });
    section.appendChild(title);
    section.appendChild(grid);
  }

  function sectionLocation() {
    var section = document.querySelector('[data-section="location"]');
    if (!section) return;
    section.innerHTML = '';
    var loc = C.location || {};
    var wrap = el('div', 'container');
    var title = el('h2', 'section__title', 'Место проведения');
    var name = el('div', 'location__name', loc.name || '');
    var address = el('div', 'location__address', loc.address || '');
    wrap.appendChild(title);
    wrap.appendChild(name);
    wrap.appendChild(address);
    var mapUrl = (loc.mapEmbedUrl || '').trim();
    var isPlaceholder = !mapUrl || mapUrl.indexOf('1d2243.0') !== -1 || mapUrl.length < 80;
    var iframeSrc = (mapUrl && !isPlaceholder) ? mapUrl : null;
    if (!iframeSrc && loc.coordinates) {
      iframeSrc = 'https://www.google.com/maps?q=' + String(loc.coordinates).replace(/\s/g, '') + '&output=embed';
    }
    if (!iframeSrc && loc.address) {
      iframeSrc = 'https://www.google.com/maps?q=' + encodeURIComponent(loc.address) + '&output=embed';
    }
    if (iframeSrc) {
      var iframe = document.createElement('iframe');
      iframe.className = 'location__map';
      iframe.title = 'Карта';
      iframe.src = iframeSrc;
      iframe.loading = 'lazy';
      wrap.appendChild(iframe);
      var mapHint = el('p', 'location__hint', 'Если карта не загрузилась — нажмите кнопку ниже.');
      wrap.appendChild(mapHint);
    }
    var mapLinkUrl = loc.mapLink || '';
    if (!mapLinkUrl && loc.coordinates) {
      mapLinkUrl = 'https://maps.google.com/?q=' + String(loc.coordinates).replace(/\s/g, '');
    }
    if (!mapLinkUrl && loc.address) {
      mapLinkUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(loc.address);
    }
    if (mapLinkUrl) {
      var link = document.createElement('a');
      link.href = mapLinkUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.className = 'location__link fade-in-up animated';
      link.textContent = 'Открыть на карте →';
      wrap.appendChild(link);
    }
    section.appendChild(wrap);
  }

  function sectionTimeline() {
    const section = container.querySelector('[data-section="timeline"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', 'Программа дня');
    const list = el('ul', 'timeline__list');
    (C.timeline || []).forEach(({ time, description }) => {
      const li = el('li', 'timeline__item');
      li.innerHTML = '<span class="timeline__time">' + (time || '') + '</span><p class="timeline__desc">' + (description || '') + '</p>';
      list.appendChild(li);
    });
    section.appendChild(title);
    section.appendChild(list);
  }

  function sectionDresscode() {
    const section = container.querySelector('[data-section="dresscode"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', 'Дресс-код');
    const text = el('p', 'dresscode__text', C.dresscode || '');
    section.appendChild(title);
    section.appendChild(text);
  }

  function sectionRSVP() {
    const section = container.querySelector('[data-section="rsvp"]');
    if (!section) return;
    section.innerHTML = '';
    const title = el('h2', 'section__title', C.rsvpTitle || 'Подтвердите участие');
    const note = C.rsvpNote ? el('p', 'section__subtitle', C.rsvpNote) : null;
    const form = el('form', 'rsvp__form');
    form.innerHTML = [
      '<div class="rsvp__row"><label class="rsvp__label">Ваше имя</label><input type="text" name="name" class="rsvp__input" required placeholder="Имя Фамилия"></div>',
      '<div class="rsvp__row"><label class="rsvp__label">Будете с нами?</label><select name="attend" class="rsvp__input"><option value="yes">Да, с радостью</option><option value="no">К сожалению, не смогу</option></select></div>',
      '<div class="rsvp__row"><label class="rsvp__label">Комментарий (необязательно)</label><textarea name="comment" class="rsvp__textarea" placeholder="Пожелания или диета..."></textarea></div>',
      '<div class="rsvp__row"><button type="submit" class="rsvp__submit">' + (C.rsvpSubmitLabel || 'Отправить') + '</button></div>'
    ].join('');
    const msg = el('p', 'rsvp__message');
    msg.style.display = 'none';
    msg.style.marginTop = '1rem';
    msg.style.textAlign = 'center';
    msg.style.fontSize = '0.9rem';
    section.appendChild(title);
    if (note) section.appendChild(note);
    section.appendChild(form);
    section.appendChild(msg);

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const nameEl = form.querySelector('[name="name"]');
      const attendEl = form.querySelector('[name="attend"]');
      const commentEl = form.querySelector('[name="comment"]');
      const btn = form.querySelector('button[type="submit"]');
      msg.style.display = 'none';
      msg.style.color = '';
      if (!nameEl.value.trim()) return;
      btn.disabled = true;
      try {
        const r = await fetch('/api/rsvp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameEl.value.trim(),
            attend: attendEl.value,
            comment: (commentEl && commentEl.value) ? commentEl.value.trim() : ''
          })
        });
        const data = r.ok ? await r.json() : {};
        if (r.ok && data.ok) {
          msg.textContent = 'Спасибо! Ваш ответ записан.';
          msg.style.color = 'var(--color-text)';
          form.reset();
        } else {
          msg.textContent = 'Ошибка отправки. Запустите сайт через сервер: node server.js';
          msg.style.color = '#c00';
        }
      } catch (err) {
        msg.textContent = 'Ошибка. Запустите сайт через сервер: node server.js';
        msg.style.color = '#c00';
      }
      msg.style.display = 'block';
      btn.disabled = false;
    });
  }

  function sectionFooter() {
    const section = container.querySelector('[data-section="footer"]');
    if (!section) return;
    section.innerHTML = '';
    const names = el('p', 'footer__names', C.names);
    const tagline = el('p', 'footer__tagline', 'С любовью и благодарностью');
    section.appendChild(names);
    section.appendChild(tagline);
  }

  try {
    sectionHero();
    sectionInvitation();
    sectionCalendar();
    sectionCountdown();
    sectionPhotoStack();
    sectionGallery();
    sectionLocation();
    sectionTimeline();
    sectionDresscode();
    sectionRSVP();
    sectionFooter();
  } catch (err) {
    document.body.innerHTML = '<p style="padding:2rem;text-align:center;font-family:system-ui;">Ошибка: ' + String(err.message) + '. Откройте консоль (F12) или запустите через node server.js.</p>';
  }
})();
