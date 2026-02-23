document.addEventListener('DOMContentLoaded', () => {
  // ========================================
  // HERO VIDEO CONTROLS (VSL)
  // ========================================
  const heroVideo = document.querySelector('.hero-video');
  const videoToggle = document.querySelector('.video-toggle');
  const soundToggle = document.querySelector('.sound-toggle');

  if (heroVideo && videoToggle && soundToggle) {
    const playIcon = videoToggle.querySelector('.play-icon');
    const pauseIcon = videoToggle.querySelector('.pause-icon');
    const muteIcon = soundToggle.querySelector('.mute-icon');
    const unmuteIcon = soundToggle.querySelector('.unmute-icon');

    // Play/Pause Toggle
    videoToggle.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play();
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
      } else {
        heroVideo.pause();
        pauseIcon.classList.add('hidden');
        playIcon.classList.remove('hidden');
      }
    });

    // Sound Toggle
    soundToggle.addEventListener('click', () => {
      if (heroVideo.muted) {
        heroVideo.muted = false;
        muteIcon.classList.add('hidden');
        unmuteIcon.classList.remove('hidden');
      } else {
        heroVideo.muted = true;
        unmuteIcon.classList.add('hidden');
        muteIcon.classList.remove('hidden');
      }
    });

    // Initialize - video starts muted
    heroVideo.muted = true;
    muteIcon.classList.remove('hidden');
    unmuteIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
    playIcon.classList.add('hidden');
  }

  // ========================================
  // HERO SLIDER (ORIGINAL - for non-VSL version)
  // ========================================
  const slides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;

  if (slides.length > 0) {
    function nextSlide() {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }
    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);
  }

  // ========================================
  // MOBILE MENU TOGGLE
  // ========================================
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    // Toggle menu
    hamburger.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (
        !hamburger.contains(e.target) &&
        !navMenu.contains(e.target) &&
        !navMenu.classList.contains('active')
      ) {
        // logic moved to inside click not on hamburger
      }
      if (
        navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      }
    });
  }

  // ========================================
  // SMOOTH SCROLL
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        // Account for fixed header
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + globalThis.pageYOffset - headerOffset;

        globalThis.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // ========================================
  // FAQ TOGGLE
  // ========================================
  document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');

      // Close others
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('active');
      });

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // ========================================
  // WHATSAPP WIDGET
  // ========================================
  const widget = document.querySelector('[data-whatsapp-widget]');
  if (widget) {
    const toggle = widget.querySelector('[data-whatsapp-toggle]');
    const panel = widget.querySelector('[data-whatsapp-panel]');
    const close = widget.querySelector('[class*="close"]'); // Match any close button class
    const form = widget.querySelector('form');

    if (toggle && panel) {
      const openPanel = () => {
        panel.hidden = false;
        // distinct from bootstrap 'hidden' attribute, ensuring display
        panel.style.display = 'block';
        widget.classList.add('open');
      };

      const closePanel = () => {
        panel.hidden = true;
        panel.style.display = 'none';
        widget.classList.remove('open');
      };

      toggle.addEventListener('click', () => {
        if (widget.classList.contains('open')) closePanel();
        else openPanel();
      });

      if (close) close.addEventListener('click', closePanel);

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const nome = form.querySelector('input[type="text"]')?.value || '';
          const telefone = form.querySelector('input[type="tel"]')?.value || '';
          const select = form.querySelector('select');
          const objetivo = select ? select.options[select.selectedIndex].text : '';
          const msg = form.querySelector('textarea')?.value || '';

          const texto = `Olá Thiago! Me chamo ${nome}.\nObjetivo: ${objetivo}\n${msg}\nMeu WhatsApp: ${telefone}`;
          globalThis.open(
            `https://wa.me/5548998512022?text=${encodeURIComponent(texto)}`,
            '_blank'
          );
          closePanel();
          form.reset();
        });
      }
    }
  }

  // ========================================
  // ========================================
  // MOBILE INFINITE CAROUSEL - OPTIMIZED (NO CLIPPING)
  // ========================================
  function initMobileCarousel() {
    // Only run on mobile
    if (globalThis.innerWidth > 768) return;

    const containers = document.querySelectorAll('.cards-grid, .transformacoes-grid');

    containers.forEach((container) => {
      // Prevent double initialization
      if (container.dataset.carouselInit) return;
      container.dataset.carouselInit = 'true';

      const originalCards = Array.from(container.children);
      if (originalCards.length === 0) return;

      // 1. CLONE CARDS for seamless infinite loop (3 sets for smooth transitions)
      const firstSet = originalCards.map((card) => card.cloneNode(true));
      const secondSet = originalCards.map((card) => card.cloneNode(true));

      firstSet.forEach((clone) => {
        clone.classList.add('clone-card');
        clone.setAttribute('aria-hidden', 'true');
        container.appendChild(clone);
      });

      secondSet.forEach((clone) => {
        clone.classList.add('clone-card');
        clone.setAttribute('aria-hidden', 'true');
        container.appendChild(clone);
      });

      // 1.5. CREATE DOTS INDICATORS
      const dotsContainer = document.createElement('div');
      dotsContainer.className = 'carousel-dots';
      dotsContainer.setAttribute('role', 'tablist');
      dotsContainer.setAttribute('aria-label', 'Navegação do carrossel');

      const dots = [];
      originalCards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Slide ${index + 1}`);
        dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        if (index === 0) dot.classList.add('active');

        dot.addEventListener('click', () => {
          const style = globalThis.getComputedStyle(container);
          const gap = Number.parseFloat(style.gap) || 24;
          const itemWidth = originalCards[0].offsetWidth + gap;
          container.scrollTo({
            left: itemWidth * index,
            behavior: 'smooth',
          });
        });

        dots.push(dot);
        dotsContainer.appendChild(dot);
      });

      container.parentElement.appendChild(dotsContainer);

      // Function to update dots based on scroll position
      const updateDots = () => {
        const style = globalThis.getComputedStyle(container);
        const gap = Number.parseFloat(style.gap) || 24;
        const itemWidth = originalCards[0].offsetWidth + gap;
        const scrollLeft = container.scrollLeft;

        // Calculate current index (with wrapping)
        let currentIndex = Math.round(scrollLeft / itemWidth) % originalCards.length;
        if (currentIndex < 0) currentIndex = originalCards.length + currentIndex;

        dots.forEach((dot, index) => {
          if (index === currentIndex) {
            dot.classList.add('active');
            dot.setAttribute('aria-selected', 'true');
          } else {
            dot.classList.remove('active');
            dot.setAttribute('aria-selected', 'false');
          }
        });
      };

      // Listen to scroll events to update dots
      let scrollTimeout;
      container.addEventListener(
        'scroll',
        () => {
          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(updateDots, 100);
        },
        { passive: true }
      );

      // 2. AUTOPLAY LOGIC with seamless loop
      let autoPlayTimer;
      let isScrolling = false;
      let hasStartedAutoplay = false;

      const startAutoplay = () => {
        clearInterval(autoPlayTimer);
        autoPlayTimer = setInterval(() => {
          if (isScrolling) return;

          const firstCard = originalCards[0];
          const style = globalThis.getComputedStyle(container);
          const gap = Number.parseFloat(style.gap) || 24;
          const itemWidth = firstCard.offsetWidth + gap;
          const totalOriginalWidth = itemWidth * originalCards.length;

          // Check if we need to reset position (reached end of first clone set)
          if (container.scrollLeft >= totalOriginalWidth * 1.8) {
            container.style.scrollBehavior = 'auto';
            container.scrollLeft = totalOriginalWidth * 0.9;
            setTimeout(() => {
              container.style.scrollBehavior = 'smooth';
            }, 50);
          }

          // Scroll to next
          container.scrollBy({ left: itemWidth, behavior: 'smooth' });
        }, 3500);
      };

      // 3. USER INTERACTION HANDLERS
      let touchTimeout;

      container.addEventListener(
        'touchstart',
        () => {
          isScrolling = true;
          clearInterval(autoPlayTimer);
        },
        { passive: true }
      );

      container.addEventListener(
        'touchend',
        () => {
          clearTimeout(touchTimeout);
          touchTimeout = setTimeout(() => {
            isScrolling = false;
            if (hasStartedAutoplay) {
              startAutoplay();
            }
          }, 2000);
        },
        { passive: true }
      );

      // 4. DELAYED AUTOPLAY START (4 seconds after page load)
      setTimeout(() => {
        hasStartedAutoplay = true;
        startAutoplay();
      }, 4000);
    });
  }

  // Init Carousel
  initMobileCarousel();

  // ========================================
  // MOBILE SCROLL SNAP OBSERVER (ACTIVE STATE)
  // ========================================
  function initMobileObserver() {
    if (globalThis.innerWidth > 768) return;

    const containers = document.querySelectorAll('.cards-grid, .transformacoes-grid');

    const observerOptions = {
      root: null,
      threshold: 0.6,
      rootMargin: '0px -15% 0px -15%',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const container = entry.target.parentElement;
          container
            .querySelectorAll('.card, .transformacao-card, .diferencial-card')
            .forEach((el) => el.classList.remove('active-card'));
          entry.target.classList.add('active-card');
        }
      });
    }, observerOptions);

    containers.forEach((container) => {
      const items = container.querySelectorAll('.card, .transformacao-card, .diferencial-card');
      if (items.length > 0) {
        if (!container.querySelector('.active-card')) {
          items[0].classList.add('active-card');
        }
        items.forEach((item) => observer.observe(item));
      }
    });
  }

  initMobileObserver();

  // Handle resize
  let resizeTimer;
  globalThis.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      initMobileCarousel();
      initMobileObserver();
    }, 250);
  });

  // ========================================
  // SCROLL ANIMATIONS (INTERSECTION OBSERVER)
  // ========================================
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  };

  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        // Opcional: parar de observar após animar (uma vez só)
        // animateOnScroll.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Seleciona todos os elementos com classes de animação
  const animatedElements = document.querySelectorAll(
    '.fade-in, .slide-up, .slide-left, .slide-right, .scale-in'
  );

  animatedElements.forEach((el) => {
    animateOnScroll.observe(el);
  });

  // Animar cards em grids
  const cards = document.querySelectorAll('.card, .pricing-card, .depoimento-card');
  cards.forEach((card) => {
    card.classList.add('fade-in');
    animateOnScroll.observe(card);
  });

  // ========================================
  // ADICIONAR CLASSES DE ANIMAÇÃO AUTOMATICAMENTE
  // ========================================
  // Adiciona fade-in automaticamente a seções principais
  const sections = document.querySelectorAll(
    '.diferenciais, .servicos-home, .depoimentos, .estabelecimento, .faq, .garantia'
  );

  sections.forEach((section) => {
    const header = section.querySelector('.section-header');
    if (header && !header.classList.contains('fade-in')) {
      header.classList.add('fade-in');
      animateOnScroll.observe(header);
    }
  });
});
