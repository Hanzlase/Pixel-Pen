/**
* Template Name: Kelly (Pure JavaScript Version)
* Converted from Bootstrap to pure HTML/CSS/JS
* No external frameworks or dependencies
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('fa-bars');
    mobileNavToggleBtn.classList.toggle('fa-times');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });



  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Custom Animation on Scroll (AOS replacement)
   */
  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const animationType = element.getAttribute('data-aos');
          const delay = element.getAttribute('data-aos-delay') || 0;

          setTimeout(() => {
            element.classList.add('aos-animate');
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
          }, delay);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => {
      // Set initial styles
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'all 0.6s ease-in-out';
      observer.observe(el);
    });
  }
  window.addEventListener('load', initScrollAnimations);

  /**
   * Custom Skills Animation (Waypoints replacement)
   */
  function initSkillsAnimation() {
    const skillsAnimation = document.querySelectorAll('.skills-animation');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const progress = item.querySelectorAll('.progress .progress-bar');
          progress.forEach(el => {
            el.style.width = el.getAttribute('aria-valuenow') + '%';
          });
          observer.unobserve(item);
        }
      });
    }, {
      threshold: 0.8
    });

    skillsAnimation.forEach(item => observer.observe(item));
  }

  /**
   * Custom Counter Animation (PureCounter replacement)
   */
  function initCounters() {
    const counters = document.querySelectorAll('[data-purecounter-start]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const start = parseInt(counter.getAttribute('data-purecounter-start')) || 0;
          const end = parseInt(counter.getAttribute('data-purecounter-end')) || 100;
          const duration = parseInt(counter.getAttribute('data-purecounter-duration')) || 2000;

          animateCounter(counter, start, end, duration);
          observer.unobserve(counter);
        }
      });
    });

    counters.forEach(counter => observer.observe(counter));
  }

  function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current);
    }, 16);
  }

  /**
   * Custom Slider/Carousel (Swiper replacement)
   */
  function initSliders() {
    const sliders = document.querySelectorAll('.testimonials-slider, .init-swiper');

    sliders.forEach(slider => {
      const slides = slider.querySelectorAll('.swiper-slide');
      if (slides.length === 0) return;

      let currentSlide = 0;
      const totalSlides = slides.length;

      // Hide all slides except first
      slides.forEach((slide, index) => {
        slide.style.display = index === 0 ? 'block' : 'none';
      });

      // Auto-advance slides
      setInterval(() => {
        slides[currentSlide].style.display = 'none';
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].style.display = 'block';
      }, 5000);
    });
  }

  /**
   * Custom Lightbox (GLightbox replacement)
   */
  function initLightbox() {
    const lightboxLinks = document.querySelectorAll('.glightbox, [data-gallery]');

    lightboxLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const imgSrc = this.getAttribute('href');
        const title = this.getAttribute('title') || '';

        // Create lightbox overlay
        const overlay = document.createElement('div');
        overlay.className = 'lightbox-overlay';
        overlay.innerHTML = `
          <div class="lightbox-content">
            <img src="${imgSrc}" alt="${title}">
            <div class="lightbox-title">${title}</div>
            <button class="lightbox-close">&times;</button>
          </div>
        `;

        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';

        // Close lightbox
        const closeBtn = overlay.querySelector('.lightbox-close');
        const closeHandler = () => {
          document.body.removeChild(overlay);
          document.body.style.overflow = '';
        };

        closeBtn.addEventListener('click', closeHandler);
        overlay.addEventListener('click', function(e) {
          if (e.target === overlay) closeHandler();
        });
      });
    });
  }

  /**
   * Custom Portfolio Filter (Isotope replacement)
   */
  function initPortfolioFilter() {
    const portfolioContainer = document.querySelector('.isotope-container');
    const filterButtons = document.querySelectorAll('.isotope-filters li');

    if (!portfolioContainer || !filterButtons.length) return;

    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('filter-active'));
        // Add active class to clicked button
        this.classList.add('filter-active');

        const filter = this.getAttribute('data-filter');
        const portfolioItems = portfolioContainer.querySelectorAll('.portfolio-item');

        portfolioItems.forEach(item => {
          if (filter === '*' || item.classList.contains(filter.substring(1))) {
            item.style.display = 'block';
            item.style.opacity = '1';
          } else {
            item.style.display = 'none';
            item.style.opacity = '0';
          }
        });
      });
    });
  }

  /**
   * Contact Form Handler (PHP replacement)
   */
  function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const subject = formData.get('subject');
      const message = formData.get('message');

      const loadingDiv = contactForm.querySelector('.loading');
      const errorDiv = contactForm.querySelector('.error-message');
      const successDiv = contactForm.querySelector('.sent-message');

      // Hide all messages
      loadingDiv.style.display = 'none';
      errorDiv.style.display = 'none';
      successDiv.style.display = 'none';

      // Validate form
      if (!name || !email || !subject || !message) {
        errorDiv.textContent = 'Please fill in all fields.';
        errorDiv.style.display = 'block';
        return;
      }

      if (!isValidEmail(email)) {
        errorDiv.textContent = 'Please enter a valid email address.';
        errorDiv.style.display = 'block';
        return;
      }

      // Show loading
      loadingDiv.style.display = 'block';

      // Simulate form submission (replace with actual email service)
      setTimeout(() => {
        loadingDiv.style.display = 'none';

        // For demo purposes, we'll just show success
        // In a real implementation, you would integrate with an email service like:
        // - EmailJS
        // - Formspree
        // - Netlify Forms
        // - Your own backend API

        successDiv.style.display = 'block';
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
          successDiv.style.display = 'none';
        }, 5000);

      }, 2000); // Simulate network delay
    });
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Initialize all custom functions
   */
  window.addEventListener('load', function() {
    initSkillsAnimation();
    initLightbox();
    initCounters();
    initSliders();
    initPortfolioFilter();
    initContactForm();
  });

})();