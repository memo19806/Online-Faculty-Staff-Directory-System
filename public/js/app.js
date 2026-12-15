/* Progressive enhancement for the Faculty Directory. Every page works without it. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  // ── Filters: submit on change, and limit departments to the chosen university ──
  document.querySelectorAll('#filter-form').forEach(function (form) {
    var uni = form.querySelector('#f-university');
    var dept = form.querySelector('#f-department');

    function syncDepartments() {
      if (!uni || !dept) return;
      var u = uni.value;
      dept.querySelectorAll('optgroup').forEach(function (g) {
        var show = !u || g.dataset.university === u;
        g.hidden = !show;
        g.disabled = !show;
      });
      var chosen = dept.selectedOptions[0];
      if (chosen && chosen.dataset.university && u && chosen.dataset.university !== u) dept.value = '';
    }
    syncDepartments();

    form.querySelectorAll('[data-filter]').forEach(function (select) {
      select.addEventListener('change', function () {
        if (select === uni) syncDepartments();
        // Admin list only auto-submits filters when the collapse is open (always true here).
        form.requestSubmit ? form.requestSubmit() : form.submit();
      });
    });

    // Drop empty parameters so URLs stay readable and shareable.
    form.addEventListener('submit', function () {
      form.querySelectorAll('select, input[type=search], input[type=hidden]').forEach(function (el) {
        if (!el.value && el.name !== '_csrf') el.disabled = true;
      });
    });
  });

  document.querySelectorAll('#directory-search').forEach(function (form) {
    form.addEventListener('submit', function () {
      var q = form.querySelector('[name=q]');
      if (q && !q.value.trim()) q.disabled = true;
    });
  });

  // ── Shorter search placeholder on phones, so the example name is not cut off ──
  document.querySelectorAll('[data-placeholder-short]').forEach(function (input) {
    var full = input.placeholder;
    var mq = window.matchMedia('(max-width: 575.98px)');
    function sync() { input.placeholder = mq.matches ? input.dataset.placeholderShort : full; }
    sync();
    if (mq.addEventListener) mq.addEventListener('change', sync);
  });

  // ── Delete confirmation modal (falls back to the confirmation page) ──
  var modalEl = document.getElementById('deleteModal');
  if (modalEl && window.bootstrap) {
    var modal = new bootstrap.Modal(modalEl);
    var form = document.getElementById('deleteForm');
    var nameEl = modalEl.querySelector('[data-delete-name]');
    document.querySelectorAll('[data-confirm-delete]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        form.action = link.dataset.action;
        nameEl.textContent = link.dataset.name;
        modal.show();
      });
    });
    form.addEventListener('submit', function () {
      var btn = form.querySelector('[type=submit]');
      btn.setAttribute('aria-busy', 'true');
    });
  }

  // ── Simple confirm() for small destructive forms ──
  document.querySelectorAll('form[data-confirm]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      if (!window.confirm(f.dataset.confirm)) e.preventDefault();
    });
  });

  // ── Faculty form: client-side checks mirror the server, photo preview, chip filter ──
  var facultyForm = document.getElementById('faculty-form');
  if (facultyForm) {
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
    var checks = {
      name: function (v) { return v.trim() ? '' : 'Enter the faculty member’s full name.'; },
      designation: function (v) { return v.trim() ? '' : 'Enter a designation, such as Associate Professor.'; },
      email: function (v) {
        if (!v.trim()) return 'Enter an email address.';
        return EMAIL_RE.test(v.trim()) ? '' : 'Enter a valid email address, like name@university.edu.';
      },
      phoneNumber: function (v) {
        if (!v.trim()) return '';
        var d = v.replace(/\D/g, '');
        return /^\+?[\d\s().-]+$/.test(v.trim()) && d.length >= 7 && d.length <= 15 ? '' : 'Enter a phone number of 7 to 15 digits, for example +1 555 010 2030.';
      },
      departmentId: function (v) { return v ? '' : 'Choose the department this person belongs to.'; },
    };
    function check(field) {
      var fn = checks[field.name];
      if (!fn) return true;
      var msg = fn(field.value);
      var fb = document.getElementById(field.name + '-error');
      field.classList.toggle('is-invalid', !!msg);
      if (msg && fb) fb.textContent = msg;
      return !msg;
    }
    Object.keys(checks).forEach(function (name) {
      var field = facultyForm.elements[name];
      if (!field) return;
      field.addEventListener('blur', function () { if (field.value || field.classList.contains('is-invalid')) check(field); });
      field.addEventListener('input', function () { if (field.classList.contains('is-invalid')) check(field); });
    });
    facultyForm.addEventListener('submit', function (e) {
      var firstBad = null;
      Object.keys(checks).forEach(function (name) {
        var field = facultyForm.elements[name];
        if (field && !check(field) && !firstBad) firstBad = field;
      });
      if (firstBad) {
        e.preventDefault();
        firstBad.focus();
        return;
      }
      var btn = facultyForm.querySelector('[type=submit]');
      btn.setAttribute('aria-busy', 'true');
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>' + btn.dataset.loadingText;
    });

    var photo = document.getElementById('photo');
    var preview = document.getElementById('photo-preview');
    var placeholder = document.getElementById('photo-placeholder');
    if (photo && preview) {
      photo.addEventListener('change', function () {
        var file = photo.files && photo.files[0];
        var fb = document.getElementById('photo-error');
        photo.classList.remove('is-invalid');
        if (!file) return;
        if (['image/jpeg', 'image/png', 'image/webp'].indexOf(file.type) === -1) {
          photo.classList.add('is-invalid'); fb.textContent = 'Photo must be a JPEG, PNG or WebP image.'; photo.value = ''; return;
        }
        if (file.size > 2 * 1024 * 1024) {
          photo.classList.add('is-invalid'); fb.textContent = 'Photo must be 2 MB or smaller.'; photo.value = ''; return;
        }
        preview.src = URL.createObjectURL(file);
        preview.classList.remove('d-none');
        if (placeholder) placeholder.classList.add('d-none');
      });
    }

    var summary = document.getElementById('error-summary');
    if (summary) summary.focus();
  }

  document.querySelectorAll('[data-choice-filter]').forEach(function (input) {
    var box = document.getElementById(input.dataset.choiceFilter);
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      box.querySelectorAll('[data-choice-label]').forEach(function (label) {
        label.hidden = q && label.textContent.toLowerCase().indexOf(q) === -1;
      });
    });
  });

  // Choice boxes that scroll get a fade and a hint, so the cut-off row reads as intentional.
  document.querySelectorAll('.choice-box').forEach(function (box) {
    var hint = document.querySelector('[data-more-for="' + box.id + '"]');
    function sync() {
      var scrollable = box.scrollHeight > box.clientHeight + 1;
      box.classList.toggle('is-scrollable', scrollable);
      box.classList.toggle('at-end', box.scrollTop + box.clientHeight >= box.scrollHeight - 2);
      if (hint) {
        hint.hidden = !scrollable;
        hint.textContent = 'Scroll the list to see all ' + box.querySelectorAll('[data-choice-label]:not([hidden])').length + ' options.';
      }
    }
    box.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    document.querySelectorAll('[data-choice-filter="' + box.id + '"]').forEach(function (f) { f.addEventListener('input', sync); });
    sync();
  });

  function updateCounts() {
    document.querySelectorAll('[data-count-for]').forEach(function (el) {
      var n = document.querySelectorAll('#' + el.dataset.countFor + ' input:checked').length;
      el.textContent = n ? '(' + n + ' selected)' : '';
    });
  }
  document.addEventListener('change', function (e) { if (e.target.classList.contains('btn-check')) updateCounts(); });
  updateCounts();

  // ── Show/hide password ──
  document.querySelectorAll('[data-toggle-password]').forEach(function (btn) {
    var input = document.getElementById(btn.dataset.togglePassword);
    btn.addEventListener('click', function () {
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      btn.innerHTML = '<i class="bi ' + (show ? 'bi-eye-slash' : 'bi-eye') + '" aria-hidden="true"></i>';
    });
  });
})();
