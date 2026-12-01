(function () {
  'use strict';

  var buttons = document.querySelectorAll('.blog-filter');
  var cards = document.querySelectorAll('.blog-card');
  var empty = document.querySelector('.blog-empty');
  if (!buttons.length) return;

  function apply(filter, updateUrl) {
    var shown = 0;

    cards.forEach(function (card) {
      var tags = (card.getAttribute('data-tags') || '').split(/\s+/);
      var matches = filter === 'all' || tags.indexOf(filter) !== -1;
      card.hidden = !matches;
      if (matches) shown += 1;
    });

    if (empty) empty.hidden = shown !== 0;

    buttons.forEach(function (button) {
      var active = button.getAttribute('data-filter') === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (updateUrl) {
      var url = new URL(window.location.href);
      if (filter === 'all') {
        url.searchParams.delete('tag');
      } else {
        url.searchParams.set('tag', filter);
      }
      history.replaceState(null, '', url.toString());
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      apply(button.getAttribute('data-filter'), true);
    });
  });

  var initial = new URLSearchParams(window.location.search).get('tag') || 'all';
  var known = Array.prototype.some.call(buttons, function (button) {
    return button.getAttribute('data-filter') === initial;
  });

  apply(known ? initial : 'all', false);
})();
