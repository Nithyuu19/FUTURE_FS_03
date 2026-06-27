/* ==========================================================================
   Serenity Wellness Studio - Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Loading Animation ---- */
  const loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 400);
    });
  }

  /* ---- Mobile Navbar Toggle ---- */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked (mobile)
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  /* ---- Scroll Reveal Animations ---- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - 80) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // run on load

  /* ---- Back to Top Button ---- */
  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Header Shadow on Scroll ---- */
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
      } else {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
      }
    });
  }

  /* ---- Gallery Lightbox ---- */
  const galleryItems = document.querySelectorAll('.gallery-item img');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox img');
  const lightboxClose = document.querySelector('.lightbox-close');

  if (galleryItems.length && lightbox && lightboxImg) {
    galleryItems.forEach(img => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
      });
    });

    const closeLightbox = () => lightbox.classList.remove('active');

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ======================================================================
     CONTACT FORM VALIDATION
     ====================================================================== */
  const contactForm = document.querySelector('#contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const phone = contactForm.querySelector('#phone');
      const subject = contactForm.querySelector('#subject');
      const message = contactForm.querySelector('#message');

      // Name validation
      if (name.value.trim().length < 2) {
        showError(name, 'Please enter your full name (min. 2 characters)');
        isValid = false;
      } else {
        clearError(name);
      }

      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      } else {
        clearError(email);
      }

      // Phone validation (optional but if filled must be valid)
      const phonePattern = /^[0-9+\-\s()]{7,15}$/;
      if (phone.value.trim() !== '' && !phonePattern.test(phone.value.trim())) {
        showError(phone, 'Please enter a valid phone number');
        isValid = false;
      } else {
        clearError(phone);
      }

      // Subject validation
      if (subject.value.trim().length < 3) {
        showError(subject, 'Please enter a subject (min. 3 characters)');
        isValid = false;
      } else {
        clearError(subject);
      }

      // Message validation
      if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters long');
        isValid = false;
      } else {
        clearError(message);
      }

      if (isValid) {
        const successBox = document.querySelector('#contactSuccess');
        successBox.textContent = 'Thank you! Your message has been sent successfully. We will get back to you within 24 hours.';
        successBox.classList.add('show');
        contactForm.reset();

        setTimeout(() => successBox.classList.remove('show'), 6000);
      }
    });
  }

  /* ======================================================================
     APPOINTMENT / BOOKING FORM VALIDATION
     ====================================================================== */
  const bookingForm = document.querySelector('#bookingForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = bookingForm.querySelector('#bookingName');
      const email = bookingForm.querySelector('#bookingEmail');
      const phone = bookingForm.querySelector('#bookingPhone');
      const service = bookingForm.querySelector('#bookingService');
      const date = bookingForm.querySelector('#bookingDate');
      const time = bookingForm.querySelector('#bookingTime');

      if (name.value.trim().length < 2) {
        showError(name, 'Please enter your full name');
        isValid = false;
      } else {
        clearError(name);
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      } else {
        clearError(email);
      }

      const phonePattern = /^[0-9+\-\s()]{7,15}$/;
      if (!phonePattern.test(phone.value.trim())) {
        showError(phone, 'Please enter a valid phone number');
        isValid = false;
      } else {
        clearError(phone);
      }

      if (service.value === '') {
        showError(service, 'Please select a service');
        isValid = false;
      } else {
        clearError(service);
      }

      if (date.value === '') {
        showError(date, 'Please select a preferred date');
        isValid = false;
      } else {
        // Check date is not in the past
        const selectedDate = new Date(date.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
          showError(date, 'Please select a future date');
          isValid = false;
        } else {
          clearError(date);
        }
      }

      if (time.value === '') {
        showError(time, 'Please select a preferred time');
        isValid = false;
      } else {
        clearError(time);
      }

      if (isValid) {
        const successBox = document.querySelector('#bookingSuccess');
        successBox.textContent = `Thank you, ${name.value.trim()}! Your appointment request for ${service.options[service.selectedIndex].text} on ${date.value} at ${time.value} has been received. We'll confirm shortly via email.`;
        successBox.classList.add('show');
        bookingForm.reset();

        setTimeout(() => successBox.classList.remove('show'), 8000);
      }
    });

    // Set min date to today for the date picker
    const dateInput = bookingForm.querySelector('#bookingDate');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }
  }

  /* ---- Helper Functions for Form Validation ---- */
  function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    const errorEl = formGroup.querySelector('.error-message');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('error');
  }

  /* ---- Active Nav Link Highlighting ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });

});
