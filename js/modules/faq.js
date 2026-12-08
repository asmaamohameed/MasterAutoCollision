/**
 * FAQ flip cards. With a mouse, hovering (or keyboard focus) turns a card over;
 * that part is pure CSS. On touch screens, tapping toggles it instead.
 */
window.Master = window.Master || {};

window.Master.faq = {
  init: function () {
    var hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    var cards = document.querySelectorAll('.flip');

    if (hover.matches) {
      cards.forEach(function (card) {
        var hint = card.querySelector('.flip__front .flip__hint');
        if (hint && hint.firstChild) hint.firstChild.nodeValue = 'Hover to see the answer ';
      });
    }

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        if (hover.matches) return;
        var flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      });
    });
  }
};
