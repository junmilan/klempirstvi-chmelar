(function() {
  'use strict';

  // ============================================================================
  // 1. STICKY HEADER
  // ============================================================================
  const headerEl = document.getElementById('header');
  if (headerEl) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        headerEl.classList.add('scrolled');
      } else {
        headerEl.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ============================================================================
  // 2. MOBILE MENU
  // ============================================================================
  const navToggleEl = document.getElementById('nav-toggle');
  const navEl = document.getElementById('nav');

  if (navToggleEl && navEl) {
    // Toggle menu on button click
    navToggleEl.addEventListener('click', function() {
      const isOpen = navEl.classList.contains('open');

      if (!isOpen) {
        navEl.classList.add('open');
        navToggleEl.classList.add('active');
        navToggleEl.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      } else {
        navEl.classList.remove('open');
        navToggleEl.classList.remove('active');
        navToggleEl.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    // Close menu when clicking on nav links
    const navLinks = navEl.querySelectorAll('a');
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        navEl.classList.remove('open');
        navToggleEl.classList.remove('active');
        navToggleEl.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================================================
  // 3. FADE-IN ON SCROLL (IntersectionObserver)
  // ============================================================================
  const fadeInElements = document.querySelectorAll('.fade-in-el');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.15
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeInElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    fadeInElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // ============================================================================
  // 4. LIGHTBOX
  // ============================================================================
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImageEl = document.getElementById('lightbox-img');
  const lightboxCaptionEl = document.getElementById('lightbox-caption');
  const lightboxCloseEl = document.getElementById('lightbox-close');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (lightboxEl && lightboxImageEl && lightboxCaptionEl && lightboxCloseEl && portfolioItems.length > 0) {
    // Open lightbox on portfolio item click
    portfolioItems.forEach(function(item) {
      item.addEventListener('click', function() {
        const imagePlaceholder = item.querySelector('.image-placeholder');
        const dataTitle = item.getAttribute('data-title') || '';
        const dataDesc = item.getAttribute('data-desc') || '';

        var img = item.querySelector('img');
        if (img) {
          lightboxImageEl.src = img.src;
          lightboxImageEl.alt = img.alt;
          lightboxImageEl.style.display = '';
        } else if (imagePlaceholder) {
          lightboxImageEl.style.display = 'none';
          lightboxImageEl.parentElement.style.background = window.getComputedStyle(imagePlaceholder).background;
          lightboxImageEl.parentElement.style.aspectRatio = '16/10';
        }

        lightboxCaptionEl.textContent = dataTitle + (dataDesc ? ' — ' + dataDesc : '');

        lightboxEl.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    // Close lightbox on close button click
    lightboxCloseEl.addEventListener('click', function() {
      lightboxEl.hidden = true;
      document.body.style.overflow = '';
    });

    // Close lightbox on backdrop click
    lightboxEl.addEventListener('click', function(event) {
      if (event.target === lightboxEl) {
        lightboxEl.hidden = true;
        document.body.style.overflow = '';
      }
    });

    // Close lightbox on Escape key
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && !lightboxEl.hidden) {
        lightboxEl.hidden = true;
        document.body.style.overflow = '';
      }
    });
  }

  // ============================================================================
  // 5. FORM HANDLING
  // ============================================================================
  const inquiryFormEl = document.getElementById('inquiry-form');
  const formSuccessEl = document.getElementById('form-success');

  if (inquiryFormEl && formSuccessEl) {
    inquiryFormEl.addEventListener('submit', function(event) {
      event.preventDefault();

      // Get all input fields
      const inputs = inquiryFormEl.querySelectorAll('input, textarea');
      let isValid = true;

      // Validate required fields
      inputs.forEach(function(input) {
        const value = input.value.trim();

        if (input.hasAttribute('required')) {
          if (value === '') {
            input.style.borderColor = 'red';
            isValid = false;
          } else {
            input.style.borderColor = '';
          }
        }
      });

      // Validate email field specifically
      const emailInput = inquiryFormEl.querySelector('input[type="email"]');
      if (emailInput) {
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailValue === '' || !emailRegex.test(emailValue)) {
          emailInput.style.borderColor = 'red';
          isValid = false;
        } else {
          emailInput.style.borderColor = '';
        }
      }

      // If form is valid, show success and hide form
      if (isValid) {
        inquiryFormEl.style.display = 'none';
        formSuccessEl.hidden = false;
      }
    });
  }

})();
