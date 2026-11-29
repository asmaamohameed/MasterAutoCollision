/**
 * Estimate form over fetch. Posts to the form's action (a Formspree endpoint,
 * so it works on Vercel or any static host). Formspree uses the field named
 * "email" as the Reply-To address. On success the form is swapped for its
 * thank-you message; on failure an inline error asks the visitor to call.
 *
 * The optional photo field keeps up to MAX images under MAX_MB each and shows
 * thumbnails. Files are sent with the rest of the FormData.
 */
window.Union = window.Union || {};

window.Union.forms = {
  MAX: 5,
  MAX_MB: 10,

  photos: function (input) {
    var self = this;
    var box = input.closest('.upload');
    var list = box.querySelector('.upload__list');
    var note = box.querySelector('.upload__note');
    var drop = box.querySelector('.upload__drop');

    function render(msg) {
      list.innerHTML = '';
      var files = Array.prototype.slice.call(input.files);
      files.forEach(function (f) {
        var li = document.createElement('li');
        var img = document.createElement('img');
        img.alt = '';
        img.src = URL.createObjectURL(f);
        img.onload = function () { URL.revokeObjectURL(img.src); };
        li.appendChild(img);
        list.appendChild(li);
      });
      if (files.length) {
        var clear = document.createElement('button');
        clear.type = 'button';
        clear.className = 'upload__clear';
        clear.textContent = 'Remove ' + (files.length > 1 ? 'all' : 'photo');
        clear.addEventListener('click', function () { input.value = ''; render(''); });
        list.appendChild(clear);
      }
      list.hidden = !files.length;
      note.textContent = msg || '';
      note.hidden = !msg;
    }

    function take(fileList) {
      var dt = new DataTransfer();
      var skipped = 0;
      Array.prototype.forEach.call(fileList, function (f) {
        var ok = /^image\//.test(f.type) && f.size <= self.MAX_MB * 1024 * 1024;
        if (ok && dt.items.length < self.MAX) dt.items.add(f); else skipped++;
      });
      input.files = dt.files;
      render(skipped ? 'Kept ' + dt.items.length + ' photo' + (dt.items.length === 1 ? '' : 's') +
        '. Up to ' + self.MAX + ' images, ' + self.MAX_MB + ' MB each.' : '');
    }

    input.addEventListener('change', function () { take(input.files); });
    ['dragenter', 'dragover'].forEach(function (t) {
      drop.addEventListener(t, function (e) { e.preventDefault(); box.classList.add('is-drag'); });
    });
    ['dragleave', 'drop'].forEach(function (t) {
      drop.addEventListener(t, function () { box.classList.remove('is-drag'); });
    });
    drop.addEventListener('drop', function (e) {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files.length) take(e.dataTransfer.files);
    });
  },

  wire: function (formId, successId, errorId) {
    var form = document.getElementById(formId);
    var success = document.getElementById(successId);
    var error = document.getElementById(errorId);
    if (!form) return;

    var photoInput = form.querySelector('.upload__input');
    if (photoInput && window.DataTransfer) this.photos(photoInput);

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
