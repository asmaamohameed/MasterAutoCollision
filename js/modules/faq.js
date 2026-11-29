/**
 * FAQ flip cards. Clicking a card (or Enter/Space, since it is a button)
 * turns it over to show the answer; clicking again turns it back.
 */
window.Union = window.Union || {};

window.Union.faq = {
  init: function () {
    document.querySelectorAll('.flip').forEach(function (card) {
      card.addEventListener('click', function () {
        var flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      });
    });
  }
};
