/**
 * Обратный отсчёт и простые анимации появления
 */
(function () {
  function countdown() {
    var C = window.WEDDING_CONFIG;
    var dateStr = (C && C.weddingDateTimeISO) ? C.weddingDateTimeISO : '2026-08-15T15:00:00';
    var section = document.querySelector('[data-section="countdown"]');
    if (!section) return;

    var target;
    try {
      target = new Date(dateStr);
    } catch (e) {
      target = new Date();
    }

    var els = {
      days: section.querySelector('[data-count="days"]'),
      hours: section.querySelector('[data-count="hours"]'),
      minutes: section.querySelector('[data-count="minutes"]'),
      seconds: section.querySelector('[data-count="seconds"]')
    };

    function tick() {
      var now = new Date();
      var diff = target - now;

      if (diff <= 0) {
        if (els.days) els.days.textContent = '0';
        if (els.hours) els.hours.textContent = '00';
        if (els.minutes) els.minutes.textContent = '00';
        if (els.seconds) els.seconds.textContent = '00';
        return;
      }

      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      var seconds = Math.floor((diff % (1000 * 60)) / 1000);

      if (els.days) els.days.textContent = String(days);
      if (els.hours) els.hours.textContent = (hours < 10 ? '0' : '') + hours;
      if (els.minutes) els.minutes.textContent = (minutes < 10 ? '0' : '') + minutes;
      if (els.seconds) els.seconds.textContent = (seconds < 10 ? '0' : '') + seconds;
    }

    tick();
    setInterval(tick, 1000);
  }

  function fadeInSections() {
    var sections = document.querySelectorAll('[data-section]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0 });

    sections.forEach(function (s) {
      var id = s.getAttribute('data-section');
      if (id === 'hero' || id === 'countdown' || id === 'location') {
        return;
      }
      s.style.opacity = '0';
      s.style.transform = 'translateY(12px)';
      s.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(s);
    });
  }

  function init() {
    countdown();
    if (typeof IntersectionObserver !== 'undefined') {
      fadeInSections();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 50); });
  } else {
    setTimeout(init, 50);
  }
})();
