(function () {
  var sidebarIcons = {
    'gauge': 'layout-dashboard', 'packages': 'package-search',
    'package-import': 'package-plus', 'package-export': 'package-minus',
    'clipboard-check': 'clipboard-check', 'chart-bar': 'chart-no-axes-combined', 'users': 'users'
  };
  Object.keys(sidebarIcons).forEach(function (name) {
    document.querySelectorAll('.app-sidebar .ti-' + name).forEach(function (icon) {
      icon.setAttribute('data-dashboard-icon', '');
      icon.classList.add('icon-' + sidebarIcons[name]);
      icon.setAttribute('aria-hidden', 'true');
    });
  });
})();
(function () {
  var triggers = document.querySelectorAll('[data-confirm-message]');
  if (!triggers.length) {
    return;
  }

  var modalEl   = document.getElementById('confirmActionModal');
  var hasModal  = modalEl && typeof bootstrap !== 'undefined';
  var modal     = hasModal ? new bootstrap.Modal(modalEl) : null;
  var messageEl = document.getElementById('confirmActionMessage');
  var submitBtn = document.getElementById('confirmActionSubmit');
  var pendingForm = null;

  function handleTrigger(e) {
    var btn     = e.currentTarget;
    var form    = btn.closest('form');
    var message = btn.getAttribute('data-confirm-message');

    if (!form) {
      return;
    }
    e.preventDefault();
    if (!hasModal) {
      if (window.confirm(message)) {
        form.submit();
      }
      return;
    }

    pendingForm = form;
    messageEl.textContent = message;
    submitBtn.classList.toggle('danger', btn.getAttribute('data-confirm-variant') === 'danger');
    modal.show();
  }

  for (var i = 0; i < triggers.length; i++) {
    triggers[i].addEventListener('click', handleTrigger);
  }

  if (hasModal) {
    submitBtn.addEventListener('click', function () {
      modal.hide();
      if (pendingForm) {
        pendingForm.submit();
        pendingForm = null;
      }
    });
  }
})();
(function () {
  var sidebar  = document.querySelector('.app-sidebar');
  var backdrop = document.querySelector('.app-sidebar-backdrop');
  var toggle   = document.querySelector('.app-hamburger');

  if (!sidebar || !backdrop || !toggle) {
    return;
  }

  var navLinks = sidebar.querySelectorAll('a');

  function isOpen() {
    return sidebar.classList.contains('is-open');
  }

  function closeSidebar(returnFocus) {
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) {
      toggle.focus();
    }
  }

  function openSidebar() {
    sidebar.classList.add('is-open');
    backdrop.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    if (navLinks.length) {
      navLinks[0].focus();
    }
  }

  toggle.addEventListener('click', function () {
    if (isOpen()) {
      closeSidebar(true);
    } else {
      openSidebar();
    }
  });

  backdrop.addEventListener('click', function () {
    closeSidebar(true);
  });
  document.addEventListener('keydown', function (e) {
    if (isOpen() && (e.key === 'Escape' || e.keyCode === 27)) {
      closeSidebar(true);
    }
  });

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function () {
      closeSidebar(false);
    });
  }
})();
(function () {
  if (typeof bootstrap === 'undefined' || !bootstrap.Tooltip) {
    return;
  }

  var tips = document.querySelectorAll('.app-sidebar [data-bs-toggle="tooltip"]');
  for (var i = 0; i < tips.length; i++) {
    new bootstrap.Tooltip(tips[i], { container: 'body' });
  }
})();
