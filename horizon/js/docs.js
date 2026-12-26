/**
 * HORIZON Documentation Portal Script
 * Handles mobile docs sidebar drawer open/close controls and safe Clipboard API copy buttons.
 * Zero hash-routing, zero unsafe HTML injection sinks.
 */
document.addEventListener('DOMContentLoaded', function () {
  var sidebar = document.getElementById('hz-docs-sidebar');
  var backdrop = document.getElementById('hz-docs-backdrop');
  var drawerTrigger = document.getElementById('hz-docs-mobile-trigger');
  var drawerClose = document.getElementById('hz-docs-drawer-close');

  function openDocsDrawer() {
    if (!sidebar || !backdrop || !drawerTrigger) return;
    sidebar.classList.add('is-open');
    backdrop.classList.add('is-open');
    sidebar.setAttribute('aria-hidden', 'false');
    drawerTrigger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDocsDrawer() {
    if (!sidebar || !backdrop || !drawerTrigger) return;
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    sidebar.removeAttribute('aria-hidden');
    drawerTrigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (drawerTrigger) {
    drawerTrigger.addEventListener('click', openDocsDrawer);
  }
  if (drawerClose) {
    drawerClose.addEventListener('click', closeDocsDrawer);
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeDocsDrawer);
  }

  if (sidebar) {
    sidebar.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDocsDrawer);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDocsDrawer();
    }
  });

  // Copy-to-Clipboard buttons (plain-text only)
  var copyButtons = Array.prototype.slice.call(document.querySelectorAll('[data-copy-target]'));
  copyButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-copy-target');
      var codeEl = targetId ? document.getElementById(targetId) : null;
      if (!codeEl) return;
      var textToCopy = codeEl.textContent || '';

      function markCopied() {
        btn.textContent = 'Copied';
        window.setTimeout(function () {
          btn.textContent = 'Copy';
        }, 1800);
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(textToCopy).then(markCopied).catch(function () {});
      } else {
        var tempArea = document.createElement('textarea');
        tempArea.value = textToCopy;
        tempArea.setAttribute('readonly', '');
        tempArea.style.position = 'fixed';
        tempArea.style.opacity = '0';
        document.body.appendChild(tempArea);
        tempArea.select();
        try {
          document.execCommand('copy');
          markCopied();
        } catch (err) {}
        document.body.removeChild(tempArea);
      }
    });
  });
});
