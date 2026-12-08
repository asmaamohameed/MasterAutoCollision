/**
 * Entry point. Each module is isolated so one failure can't break the rest.
 * Animations run last so every section is in place before reveals start.
 */
(function () {
  var C = window.Master || {};
  var order = ['images', 'heroVideo', 'header', 'menu', 'forms', 'faq', 'anchors', 'formSpotlight', 'beforeAfter', 'gallery', 'reviews', 'animations'];

  order.forEach(function (name) {
    try {
      if (C[name] && typeof C[name].init === 'function') C[name].init();
    } catch (err) {
      if (window.console) console.error('[Master] ' + name + ' failed:', err);
      if (name === 'animations' && C.animations) C.animations.revealAll();
    }
  });
})();
