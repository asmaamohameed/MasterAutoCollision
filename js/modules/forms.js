/**
 * Estimate form over fetch. Posts to the form's action (a Formspree endpoint,
 * so it works on Vercel or any static host). Formspree uses the field named
 * "email" as the Reply-To address. On success the form is swapped for its
 * thank-you message; on failure an inline error asks the visitor to call.
 */
window.Master = window.Master || {};

window.Master.forms = {
  wire: function (formId, successId, errorId) {
    var form = document.getElementById(formId);
    var success = document.getElementById(successId);
    var error = document.getElementById(errorId);
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var button = form.querySelector('[type="submit"]');
      if (button) button.disabled = true;
      if (error) error.hidden = true;

      fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.hidden = true;
        if (success) success.hidden = false;
      }).catch(function () {
        if (button) button.disabled = false;
        if (error) error.hidden = false;
      });
    });
  },

  init: function () {
    this.wire('leadForm', 'formSuccess', 'formError');
  }
};
