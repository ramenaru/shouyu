(function () {
  'use strict';

  var config = window.shouyu || {};
  var root = document.documentElement;
  var themeColors = { light: '#efe9da', dark: '#0b1017' };

  // Keep the browser chrome colour in step with the chosen appearance.
  var paintBar = function () {
    var color = themeColors[root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'];
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i += 1) {
      metas[i].setAttribute('content', color);
      metas[i].removeAttribute('media');
    }
  };

  paintBar();

  // Appearance toggle, remembered between visits.
  var toggle = document.querySelector('[data-theme-toggle]');

  if (toggle) {
    var sync = function () {
      var dark = root.getAttribute('data-theme') === 'dark';
      toggle.textContent = dark ? 'theme: dark' : 'theme: light';
      toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      paintBar();
    };

    sync();

    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('shouyu-theme', next);
      } catch (error) { }
      sync();
    });
  }

  // Clock, pinned to the timezone the site configures.
  var clockNodes = document.querySelectorAll('[data-clock]');

  if (clockNodes.length && config.timezone) {
    var format = null;
    try {
      format = new Intl.DateTimeFormat('en-GB', {
        timeZone: config.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (error) {
      format = null;
    }

    if (format) {
      var tick = function () {
        var now = format.format(new Date());
        for (var i = 0; i < clockNodes.length; i += 1) {
          clockNodes[i].textContent = now;
        }
      };
      tick();
      window.setInterval(tick, 30000);
    }
  }

  // Optional visitor count: one hit per browser session against a public
  // counter. If it is unreachable, the plain greeting stays.
  var visitorLine = document.querySelector('[data-visitor-line]');

  if (visitorLine && config.counter && window.fetch) {
    var alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem('shouyu-counted') === '1';
    } catch (error) { }

    var action = alreadyCounted ? 'get' : 'hit';
    var endpoint = 'https://abacus.jasoncameron.dev/' + action + '/' + config.counter + '/visits';

    fetch(endpoint, { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('counter unavailable');
        }
        return response.json();
      })
      .then(function (data) {
        if (data && typeof data.value === 'number') {
          visitorLine.innerHTML = "hi, you're visitor <b>" + data.value.toLocaleString('en-US') + '</b>';
          try {
            sessionStorage.setItem('shouyu-counted', '1');
          } catch (error) { }
        }
      })
      .catch(function () { });
  }
})();
