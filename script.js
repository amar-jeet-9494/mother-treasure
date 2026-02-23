// ===== Mother's Treasure Junior School — Landing Page Scripts =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== Hero Counters — Animate on Page Load =====
  setTimeout(() => {
    const heroCounters = document.querySelectorAll('.hero-counter');
    heroCounters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 1500;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.ceil(current) + suffix;
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + suffix;
        }
      };
      updateCounter();
    });
  }, 500);

  // ===== Scroll Reveal Animation =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== Animated Number Counters =====
  const counters = document.querySelectorAll('[data-target]');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  const counterSection = document.querySelector('.counter-section');
  if (counterSection) {
    counterObserver.observe(counterSection);
  }

  function animateCounters() {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.ceil(current) + suffix;
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + suffix;
        }
      };

      updateCounter();
    });
  }

  // ===== Sticky Navbar on Scroll =====
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ===== Mobile Menu Toggle =====
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      hamburger.classList.toggle('open');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        hamburger.classList.remove('open');
      });
    });
  }

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = navbar.offsetHeight + 10;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ===== Enquiry Form Validation =====
  const form = document.getElementById('enquiryForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('#parentName');
      const phone = form.querySelector('#parentPhone');
      const age = form.querySelector('#childAge');
      const classInterest = form.querySelector('#classInterest');

      let valid = true;

      // Clear previous errors
      form.querySelectorAll('.form-error').forEach(el => el.remove());
      form.querySelectorAll('input, select').forEach(el => el.style.borderColor = '#EEE');

      // Validate name
      if (!name.value.trim()) {
        showError(name, 'Please enter your name');
        valid = false;
      }

      // Validate phone
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phone.value.trim())) {
        showError(phone, 'Please enter a valid 10-digit phone number');
        valid = false;
      }

      // Validate age
      if (!age.value.trim()) {
        showError(age, "Please enter your child's age");
        valid = false;
      }

      // Validate class
      if (!classInterest.value) {
        showError(classInterest, 'Please select a class');
        valid = false;
      }

      if (valid) {
        // Show success
        const btn = form.querySelector('.form-submit');
        const originalText = btn.innerHTML;

        btn.innerHTML = '✅ Thank You! We\'ll Call You Soon';
        btn.style.background = 'linear-gradient(135deg, #06D6A0, #2DEAAA)';
        btn.disabled = true;

        // Reset form
        setTimeout(() => {
          form.reset();
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 4000);
      }
    });
  }

  function showError(input, message) {
    input.style.borderColor = '#FF4444';
    const error = document.createElement('div');
    error.className = 'form-error';
    error.style.cssText = 'color: #FF4444; font-size: 0.78rem; margin-top: 4px; font-weight: 600;';
    error.textContent = message;
    input.parentElement.appendChild(error);
  }

  // ===== Image Gallery Lightbox =====
  const galleryItems = document.querySelectorAll('.gallery-item img');

  galleryItems.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      const lightbox = document.createElement('div');
      lightbox.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 10000;
        display: flex; align-items: center; justify-content: center; cursor: pointer;
        animation: fadeIn 0.3s ease;
      `;
      lightbox.innerHTML = `
        <img src="${img.src}" alt="${img.alt}" style="max-width: 90%; max-height: 90%; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
        <span style="position: absolute; top: 20px; right: 30px; color: white; font-size: 2rem; cursor: pointer; font-weight: bold;">&times;</span>
      `;
      document.body.appendChild(lightbox);
      document.body.style.overflow = 'hidden';

      lightbox.addEventListener('click', () => {
        lightbox.remove();
        document.body.style.overflow = '';
      });
    });
  });

  // ===== Dynamic Year in Footer =====
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ===== Parallax floating shapes on mouse move =====
  const heroShapes = document.querySelector('.hero-bg-shapes');
  if (heroShapes) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      heroShapes.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

});
