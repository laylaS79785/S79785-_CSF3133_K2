document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const footerYearEl = document.getElementById('footerYear');
  if (footerYearEl) {
    footerYearEl.textContent = new Date().getFullYear();
  }

  // 2. Smooth Scrolling & Auto-Close Mobile Menu on Nav Tap
  const navbarCollapseEl = document.getElementById('mainNavbar');
  const bsCollapse = navbarCollapseEl
    ? new bootstrap.Collapse(navbarCollapseEl, { toggle: false })
    : null;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1 && targetId !== '#offerModal') {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          e.preventDefault();
          targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

          // Collapse mobile navbar if currently expanded
          if (navbarCollapseEl && navbarCollapseEl.classList.contains('show') && bsCollapse) {
            bsCollapse.hide();
          }
        }
      }
    });
  });

  // 3. Highlight Active Nav Link Based on Scroll Position
  const sections = document.querySelectorAll('body[id], section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  const updateActiveNav = () => {
    let currentId = 'home';
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // 4. Pre-fill Room Selection when Clicking "Book" on a Room Card
  const roomSelect = document.getElementById('roomType');
  document.querySelectorAll('.room-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenRoom = btn.getAttribute('data-room');
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  // 5. Claim Offer Modal Action (Pre-fills Promo Code & Scrolls to Form)
  const claimOfferBtn = document.getElementById('claimOfferBtn');
  const offerModalEl = document.getElementById('offerModal');
  const specialRequestEl = document.getElementById('specialRequest');

  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      if (roomSelect) {
        roomSelect.value = 'Sea View Deluxe';
      }
      if (specialRequestEl && !specialRequestEl.value.includes('PERMAI20')) {
        specialRequestEl.value = 'Promo code: PERMAI20 (20% off midweek Sea View stay)';
      }
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 6. Bootstrap Form Validation & Success Alert
  const bookingForm = document.getElementById('bookingForm');
  const successAlert = document.getElementById('bookingSuccessAlert');
  const closeSuccessAlert = document.getElementById('closeSuccessAlert');

  if (closeSuccessAlert && successAlert) {
    closeSuccessAlert.addEventListener('click', () => {
      successAlert.classList.remove('show');
      successAlert.classList.add('d-none');
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add('was-validated');
        return;
      }

      // Form is valid: show success alert and reset form
      bookingForm.classList.remove('was-validated');
      bookingForm.reset();

      if (successAlert) {
        successAlert.classList.remove('d-none');
        successAlert.classList.add('show');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
});