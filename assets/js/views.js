(function () {
  'use strict';

  var API = 'https://abacus.jasoncameron.dev';
  var script = document.currentScript;
  var NAMESPACE =
    (script && script.getAttribute('data-namespace')) ||
    'roshaniruku-github-io';
  var CACHE_TTL = 60 * 1000;

  var formatter = new Intl.NumberFormat();
  var nodes = document.querySelectorAll('[data-view-key]');
  if (!nodes.length) return;

  function readCache(key) {
    try {
      var raw = sessionStorage.getItem('view-cache:' + key);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (Date.now() - parsed.t > CACHE_TTL) return null;
      return parsed.v;
    } catch (error) {
      return null;
    }
  }

  function writeCache(key, value) {
    try {
      sessionStorage.setItem(
        'view-cache:' + key,
        JSON.stringify({ v: value, t: Date.now() })
      );
    } catch (error) {
      /* storage may be unavailable */
    }
  }

  function localCount(key) {
    try {
      return parseInt(localStorage.getItem('views:' + key) || '0', 10);
    } catch (error) {
      return 0;
    }
  }

  function bumpLocal(key) {
    var next = localCount(key) + 1;
    try {
      localStorage.setItem('views:' + key, String(next));
    } catch (error) {
      /* storage may be unavailable */
    }
    return next;
  }

  function request(path) {
    return fetch(API + path, { cache: 'no-store' }).then(function (response) {
      if (!response.ok) throw new Error('view counter request failed');
      return response.json();
    });
  }

  function getCount(key) {
    var cached = readCache(key);
    if (cached !== null) return Promise.resolve(cached);

    return request('/get/' + NAMESPACE + '/' + encodeURIComponent(key))
      .then(function (data) {
        writeCache(key, data.value);
        return data.value;
      })
      .catch(function () {
        return localCount(key);
      });
  }

  function hit(key) {
    return request('/hit/' + NAMESPACE + '/' + encodeURIComponent(key))
      .then(function (data) {
        writeCache(key, data.value);
        try {
          localStorage.setItem('views:' + key, String(data.value));
        } catch (error) {
          /* storage may be unavailable */
        }
        return data.value;
      })
      .catch(function () {
        return bumpLocal(key);
      });
  }

  function relativeTime(timestamp) {
    var seconds = Math.round((timestamp - Date.now()) / 1000);
    var units = [
      ['year', 31536000],
      ['month', 2592000],
      ['week', 604800],
      ['day', 86400],
      ['hour', 3600],
      ['minute', 60],
      ['second', 1]
    ];

    for (var i = 0; i < units.length; i += 1) {
      var amount = Math.round(seconds / units[i][1]);
      if (Math.abs(amount) >= 1 || units[i][0] === 'second') {
        if (typeof Intl.RelativeTimeFormat === 'function') {
          return new Intl.RelativeTimeFormat('en', {
            numeric: 'auto'
          }).format(amount, units[i][0]);
        }
        return amount + ' ' + units[i][0] + (Math.abs(amount) === 1 ? '' : 's');
      }
    }

    return 'just now';
  }

  function updateLastRead(key) {
    var target = document.querySelector('[data-last-viewed="' + key + '"]');
    if (!target) return;

    try {
      var stamp = localStorage.getItem('last-read:' + key);
      if (!stamp) return;
      var date = new Date(parseInt(stamp, 10));
      if (isNaN(date.getTime())) return;
      target.textContent = 'Last read by you ' + relativeTime(date.getTime());
      target.hidden = false;
    } catch (error) {
      /* storage may be unavailable */
    }
  }

  nodes.forEach(function (node) {
    var key = node.getAttribute('data-view-key');
    if (!key) return;

    var increment = node.getAttribute('data-view-increment') === 'true';
    var sessionKey = 'viewed:' + key;
    var seen = false;

    try {
      seen = sessionStorage.getItem(sessionKey) === '1';
    } catch (error) {
      /* storage may be unavailable */
    }

    var promise = increment && !seen ? hit(key) : getCount(key);

    if (increment && !seen) {
      try {
        sessionStorage.setItem(sessionKey, '1');
        localStorage.setItem('last-read:' + key, String(Date.now()));
      } catch (error) {
        /* storage may be unavailable */
      }
    }

    promise.then(function (value) {
      var count = node.querySelector('.view-count');
      if (count) count.textContent = formatter.format(value);
      node.setAttribute(
        'title',
        formatter.format(value) + (value === 1 ? ' view' : ' views')
      );
      node.classList.add('view-loaded');
      if (increment) updateLastRead(key);
    });

    if (increment) updateLastRead(key);
  });
})();
