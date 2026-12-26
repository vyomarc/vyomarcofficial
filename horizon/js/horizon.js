/**
 * HORIZON Landing Page & Ecosystem UI Script
 * Handles mobile navigation drawer, missing-image graceful fallback,
 * accessible screenshot lightbox preview, and desktop scroll-to-top toggle.
 */
document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Navigation Drawer
  var menuToggle = document.getElementById('hz-menu-toggle');
  var mobileDrawer = document.getElementById('hz-mobile-drawer');

  function closeDrawer() {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileDrawer.classList.toggle('is-open');
      mobileDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });
  }

  // 2. Graceful Missing-Image Fallback Handling
  var previewImages = Array.prototype.slice.call(document.querySelectorAll('.hz-shot-img'));
  previewImages.forEach(function (img) {
    var frame = img.closest('[data-shot-frame]');
    if (!frame) return;

    function markMissing() {
      frame.classList.add('is-fallback');
      img.hidden = true;
    }

    function markLoaded() {
      if (img.naturalWidth > 0) {
        frame.classList.remove('is-fallback');
        img.hidden = false;
      } else {
        markMissing();
      }
    }

    img.addEventListener('error', markMissing);
    img.addEventListener('load', markLoaded);

    if (img.complete) {
      markLoaded();
    }
  });

  // 3. Screenshot Lightbox Preview
  var lightbox = document.getElementById('hz-lightbox');
  var lightboxImg = document.getElementById('hz-lightbox-img');
  var lightboxCaption = document.getElementById('hz-lightbox-caption');
  var lightboxClose = document.getElementById('hz-lightbox-close');
  var lastFocusedEl = null;

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) {
      lightboxImg.removeAttribute('src');
      lightboxImg.setAttribute('alt', '');
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (lightbox && lightboxImg) {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-trigger]'));
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var frame = trigger.closest('[data-shot-frame]');
        var img = trigger.querySelector('.hz-shot-img');
        if (!frame || frame.classList.contains('is-fallback') || !img || !img.getAttribute('src')) {
          return;
        }
        lastFocusedEl = document.activeElement;
        lightboxImg.setAttribute('src', img.getAttribute('src'));
        lightboxImg.setAttribute('alt', img.getAttribute('alt') || 'HORIZON Screenshot');
        if (lightboxCaption) {
          lightboxCaption.textContent = trigger.getAttribute('data-shot-caption') || '';
        }
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        if (lightboxClose) {
          lightboxClose.focus();
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrawer();
      closeLightbox();
    }
  });

  // 4. Desktop Scroll-to-Top Class Toggle
  var scrollTopBtn = document.getElementById('hz-scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 320) {
        scrollTopBtn.classList.add('is-visible');
      } else {
        scrollTopBtn.classList.remove('is-visible');
      }
    }, { passive: true });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
