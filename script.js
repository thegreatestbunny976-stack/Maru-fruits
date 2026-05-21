/* =========================================================
   Maru Fruits — script.js
   Shared JS for all pages
   ========================================================= */

// ── Nav toggle (hamburger) ─────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open);
  });

  // close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    })
  );
}

// ── Welcome popup (index only) ────────────────────────────
const popup = document.getElementById('welcome-popup');
if (popup) {
  const closeBtn = popup.querySelector('.popup-close');
  const dismissBtn = popup.querySelector('.popup-dismiss');

  // show after 900ms if not seen this session
  if (!sessionStorage.getItem('maru_popup_seen')) {
    setTimeout(() => popup.classList.add('show'), 900);
    sessionStorage.setItem('maru_popup_seen', '1');
  }

  function closePopup() {
    popup.classList.remove('show');
  }

  if (closeBtn)   closeBtn.addEventListener('click', closePopup);
  if (dismissBtn) dismissBtn.addEventListener('click', closePopup);
  popup.addEventListener('click', e => { if (e.target === popup) closePopup(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });
}

// ── Scroll reveal ─────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

if (revealEls.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
}

// ── Product filter (products page) ───────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card[data-category]');

if (filterBtns.length && productCards.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      productCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
        if (match) {
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = '';
        }
      });
    });
  });
}

// ── Seasonal tabs (seasonal page) ─────────────────────────
const seasonTabs   = document.querySelectorAll('.season-tab');
const seasonPanels = document.querySelectorAll('.season-panel');

if (seasonTabs.length) {
  seasonTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.season;

      seasonTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', false); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', true);

      seasonPanels.forEach(panel => {
        const show = panel.id === target + '-panel';
        panel.classList.toggle('active', show);
        panel.hidden = !show;
      });
    });
  });
}

// ── Contact form ──────────────────────────────────────────
const contactForm    = document.getElementById('contact-form');
const formSuccess    = document.getElementById('form-success');
const submitBtn      = document.getElementById('submit-btn');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const name  = contactForm.querySelector('#name').value.trim();
    const email = contactForm.querySelector('#email').value.trim();
    const msg   = contactForm.querySelector('#message').value.trim();

    if (!name || !email || !msg) {
      alert('Please fill in all required fields.');
      return;
    }

    // Simulate submission
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      contactForm.reset();
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;
      if (formSuccess) {
        formSuccess.style.display = 'block';
        setTimeout(() => formSuccess.style.display = 'none', 5000);
      }
    }, 1200);
  });
}

// ── Sticky header shadow on scroll ───────────────────────
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 2px 20px rgba(27,67,50,.12)'
      : 'none';
  }, { passive: true });
}

// ── Smooth anchor scroll for all hash links ───────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});