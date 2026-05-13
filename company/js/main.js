/* =============================================
   KARYX — Advanced Animation Engine
   Custom cursor · Page transitions · Text reveal
   Parallax · Magnetic buttons · Canvas particles
   ============================================= */

(function () {
  'use strict';

  // ═══════════════════════════════════════════
  // CUSTOM CURSOR
  // ═══════════════════════════════════════════
  function initCursor() {
    if (window.innerWidth < 768) return;

    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = -100, mouseY = -100;
    let dotX = -100, dotY = -100;
    let ringX = -100, ringY = -100;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Hover detection
    const hoverTargets = 'a, button, .accordion-header, .pillar-card, .case-card, .nav-hamburger, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        dot.classList.add('hovering');
        ring.classList.add('hovering');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        dot.classList.remove('hovering');
        ring.classList.remove('hovering');
      }
    });

    function animateCursor() {
      // Dot follows tightly
      dotX += (mouseX - dotX) * 0.25;
      dotY += (mouseY - dotY) * 0.25;
      dot.style.left = dotX + 'px';
      dot.style.top = dotY + 'px';

      // Ring follows with lag
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';

      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  // ═══════════════════════════════════════════
  // PAGE LOADER
  // ═══════════════════════════════════════════
  function initLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) return;

    function onLoaded() {
      setTimeout(() => {
        loader.classList.add('loaded');
        triggerPageEntrance();
      }, 600);
    }

    if (document.readyState === 'complete') {
      onLoaded();
    } else {
      window.addEventListener('load', onLoaded);
    }

    // Fallback: ensure chars are visible after 2s no matter what
    setTimeout(() => {
      const chars = document.querySelectorAll('.hero-title .char');
      chars.forEach((ch) => ch.classList.add('visible'));
    }, 2000);
  }

  // ═══════════════════════════════════════════
  // PAGE TRANSITION — Curtain effect between pages
  // ═══════════════════════════════════════════
  function initPageTransitions() {
    const transition = document.querySelector('.page-transition');
    if (!transition) return;

    // On page load, play entrance (curtains open)
    function onTransitionLoad() {
      setTimeout(() => {
        transition.classList.add('enter');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            transition.classList.remove('enter');
            transition.classList.add('enter-done');
          });
        });
      }, 100);
    }

    if (document.readyState === 'complete') {
      onTransitionLoad();
    } else {
      window.addEventListener('load', onTransitionLoad);
    }

    // Intercept internal link clicks
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href');

      // Skip external links, anchors, mailto, etc.
      if (!href || href.startsWith('#') || href.startsWith('mailto:') ||
          href.startsWith('http') || href.startsWith('tel:')) return;

      e.preventDefault();

      // Play exit animation
      transition.classList.remove('enter-done');
      transition.classList.add('exit');

      // Navigate after animation
      setTimeout(() => {
        window.location.href = href;
      }, 700);
    });
  }

  // ═══════════════════════════════════════════
  // PAGE ENTRANCE EFFECTS
  // ═══════════════════════════════════════════
  function triggerPageEntrance() {
    // Trigger hero text char reveal
    const chars = document.querySelectorAll('.hero-title .char');
    chars.forEach((ch, i) => {
      setTimeout(() => ch.classList.add('visible'), 80 + i * 35);
    });
  }

  // ═══════════════════════════════════════════
  // HERO TEXT — Split text into chars
  // ═══════════════════════════════════════════
  function initTextSplit() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const lines = heroTitle.querySelectorAll('.line');
    lines.forEach((line) => {
      const text = line.textContent;
      const isGradient = line.querySelector('.gradient-text');

      if (isGradient) {
        const gradientText = isGradient.textContent;
        isGradient.innerHTML = '';
        gradientText.split('').forEach((char) => {
          const span = document.createElement('span');
          span.className = 'char';
          span.textContent = char === ' ' ? '\u00A0' : char;
          isGradient.appendChild(span);
        });
      } else {
        line.innerHTML = '';
        text.split('').forEach((char) => {
          const span = document.createElement('span');
          span.className = 'char';
          span.textContent = char === ' ' ? '\u00A0' : char;
          line.appendChild(span);
        });
      }
    });
  }

  // ═══════════════════════════════════════════
  // NAVBAR SCROLL
  // ═══════════════════════════════════════════
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    function handleScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // ═══════════════════════════════════════════
  // MOBILE HAMBURGER
  // ═══════════════════════════════════════════
  function initHamburger() {
    const hamburger = document.getElementById('navHamburger');
    const mobileNav = document.getElementById('navMobile');
    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ═══════════════════════════════════════════
  // SCROLL REVEAL — with multiple animation types
  // ═══════════════════════════════════════════
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // ═══════════════════════════════════════════
  // HERO CANVAS — Warm organic particles
  // ═══════════════════════════════════════════
  function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height, particles;
    let mouse = { x: null, y: null };

    // Warm color palette for particles
    const colors = [
      'rgba(232, 168, 56, ',   // amber
      'rgba(167, 139, 250, ',  // violet
      'rgba(251, 113, 133, ',  // rose
      'rgba(110, 231, 183, ',  // emerald
    ];

    function resize() {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 2 + 0.8;
        this.opacity = Math.random() * 0.4 + 0.15;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
      }

      update(time) {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Mouse repulsion
        if (mouse.x !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const force = (180 - dist) / 180 * 0.015;
            this.vx += (dx / dist) * force;
            this.vy += (dy / dist) * force;
          }
        }

        // Pulse opacity
        this.currentOpacity = this.opacity + Math.sin(time * this.pulseSpeed + this.pulsePhase) * 0.1;

        this.vx *= 0.998;
        this.vy *= 0.998;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.currentOpacity + ')';
        ctx.fill();
      }
    }

    function createParticles() {
      const count = Math.min(Math.floor((width * height) / 14000), 100);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function drawConnections() {
      const maxDist = 140;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.08;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(232, 168, 56, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    let startTime = performance.now();

    function animate() {
      const time = performance.now() - startTime;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update(time);
        p.draw();
      });

      drawConnections();
      requestAnimationFrame(animate);
    }

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    resize();
    createParticles();
    animate();

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        resize();
        createParticles();
      }, 200);
    });
  }

  // ═══════════════════════════════════════════
  // STAT COUNTER ANIMATION
  // ═══════════════════════════════════════════
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.count);
            const isDecimal = target % 1 !== 0;
            const suffix = el.textContent.replace(/[0-9.]/g, '');
            const duration = 2200;
            const startTime = performance.now();

            function updateCounter(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 4);
              const current = eased * target;

              el.textContent = isDecimal
                ? current.toFixed(1) + suffix
                : Math.floor(current) + suffix;

              if (progress < 1) requestAnimationFrame(updateCounter);
            }

            requestAnimationFrame(updateCounter);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  // ═══════════════════════════════════════════
  // ACCORDION
  // ═══════════════════════════════════════════
  function initAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    if (!items.length) return;

    items.forEach((item) => {
      const header = item.querySelector('.accordion-header');
      if (!header) return;

      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach((i) => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    });
  }

  // ═══════════════════════════════════════════
  // MAGNETIC BUTTONS
  // ═══════════════════════════════════════════
  function initMagneticButtons() {
    if (window.innerWidth < 768) return;

    const btns = document.querySelectorAll('.btn');
    btns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ═══════════════════════════════════════════
  // PARALLAX on floating orbs
  // ═══════════════════════════════════════════
  function initParallax() {
    const orbs = document.querySelectorAll('.orb');
    if (!orbs.length || window.innerWidth < 768) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = 0.03 + i * 0.015;
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }, { passive: true });
  }

  // ═══════════════════════════════════════════
  // TILT EFFECT on pillar cards
  // ═══════════════════════════════════════════
  function initTilt() {
    if (window.innerWidth < 768) return;

    const cards = document.querySelectorAll('.pillar-card, .case-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ═══════════════════════════════════════════
  // CODE TYPING EFFECT
  // ═══════════════════════════════════════════
  function initCodeTyping() {
    const codeBody = document.querySelector('.code-body');
    if (!codeBody) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const lines = codeBody.querySelectorAll('.code-line');
            lines.forEach((line, i) => {
              line.style.opacity = '0';
              line.style.transform = 'translateX(-10px)';
              line.style.transition = `opacity 0.4s ease ${i * 0.12}s, transform 0.4s ease ${i * 0.12}s`;
              setTimeout(() => {
                line.style.opacity = '1';
                line.style.transform = 'translateX(0)';
              }, 50);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(codeBody);
  }

  // ═══════════════════════════════════════════
  // CONTACT FORM
  // ═══════════════════════════════════════════
  window.handleFormSubmit = function (e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');

    if (form && success) {
      form.style.display = 'none';
      const heading = form.parentElement.querySelector('h3');
      const subtitle = form.parentElement.querySelector('p');
      if (heading) heading.style.display = 'none';
      if (subtitle) subtitle.style.display = 'none';
      success.style.display = 'block';
    }
    return false;
  };

  // ═══════════════════════════════════════════
  // SMOOTH SCROLL (for anchor links)
  // ═══════════════════════════════════════════
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ═══════════════════════════════════════════
  // 3D SCENE — Mouse-reactive parallax for floating shapes
  // ═══════════════════════════════════════════
  function init3DScene() {
    if (window.innerWidth < 768) return;

    const scenes = document.querySelectorAll('.floating-shapes');
    if (!scenes.length) return;

    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      scenes.forEach((scene) => {
        scene.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 5}deg)`;
      });
    });

    // Also add parallax depth to glass-3d cards
    const glass3d = document.querySelectorAll('.glass-3d');
    glass3d.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx = (e.clientX - rect.left) / rect.width - 0.5;
        const cy = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateX(${cy * -8}deg) rotateY(${cx * 8}deg) translateZ(10px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ═══════════════════════════════════════════
  // GAMIFICATION — XP bars, ripple cards, achievement animations
  // ═══════════════════════════════════════════
  function initGamification() {
    // XP Bar animation on scroll
    const xpBars = document.querySelectorAll('.xp-bar');
    if (xpBars.length) {
      const xpObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            xpObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      xpBars.forEach((bar) => xpObserver.observe(bar));
    }

    // Ripple effect on status items
    const statusItems = document.querySelectorAll('.status-item, .pillar-card, .glass-3d');
    statusItems.forEach((item) => {
      item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        item.style.setProperty('--ripple-x', x + 'px');
        item.style.setProperty('--ripple-y', y + 'px');
      });
    });

    // Achievement badges pop animation
    const badges = document.querySelectorAll('.achievement-badge');
    if (badges.length) {
      const badgeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animation = 'none';
            entry.target.offsetHeight; // reflow
            entry.target.style.animation = '';
            entry.target.style.transform = 'scale(1.05)';
            setTimeout(() => { entry.target.style.transform = ''; }, 300);
            badgeObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.8 });
      badges.forEach((b) => badgeObserver.observe(b));
    }
  }

  // ═══════════════════════════════════════════
  // MATRIX RAIN — Digital falling characters
  // ═══════════════════════════════════════════
  function initMatrixRain() {
    const canvas = document.getElementById('matrixRain');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height, columns, drops;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF{}[]<>/\\|';
    const fontSize = 14;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      drops = new Array(columns).fill(1);
      // Randomize start positions
      for (let i = 0; i < drops.length; i++) {
        drops[i] = Math.random() * -100;
      }
    }

    function draw() {
      // Fade effect
      ctx.fillStyle = 'rgba(10, 10, 15, 0.04)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#e8a838';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Vary brightness
        const brightness = Math.random();
        if (brightness > 0.95) {
          ctx.fillStyle = '#ffffff';
        } else if (brightness > 0.8) {
          ctx.fillStyle = '#e8a838';
        } else {
          ctx.fillStyle = 'rgba(232, 168, 56, 0.4)';
        }

        ctx.fillText(char, x, y);

        // Reset drops that reach bottom or randomly
        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    resize();
    setInterval(draw, 50);

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 200);
    });
  }

  // ═══════════════════════════════════════════
  // CONWAY'S GAME OF LIFE — Background cellular automaton
  // ═══════════════════════════════════════════
  function initGameOfLife() {
    const canvas = document.getElementById('gameOfLifeCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const cellSize = 12;
    let cols, rows, grid;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      cols = Math.floor(canvas.width / cellSize);
      rows = Math.floor(canvas.height / cellSize);
      initGrid();
    }

    function initGrid() {
      grid = [];
      for (let i = 0; i < cols; i++) {
        grid[i] = [];
        for (let j = 0; j < rows; j++) {
          grid[i][j] = Math.random() > 0.82 ? 1 : 0;
        }
      }
    }

    function countNeighbors(x, y) {
      let count = 0;
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          if (i === 0 && j === 0) continue;
          const nx = (x + i + cols) % cols;
          const ny = (y + j + rows) % rows;
          count += grid[nx][ny];
        }
      }
      return count;
    }

    function step() {
      const next = [];
      for (let i = 0; i < cols; i++) {
        next[i] = [];
        for (let j = 0; j < rows; j++) {
          const neighbors = countNeighbors(i, j);
          if (grid[i][j] === 1) {
            next[i][j] = (neighbors === 2 || neighbors === 3) ? 1 : 0;
          } else {
            next[i][j] = neighbors === 3 ? 1 : 0;
          }
        }
      }
      grid = next;

      // Occasionally seed new life to prevent death
      if (Math.random() > 0.97) {
        const cx = Math.floor(Math.random() * cols);
        const cy = Math.floor(Math.random() * rows);
        // Glider
        if (cx + 2 < cols && cy + 2 < rows) {
          grid[cx][cy + 1] = 1;
          grid[cx + 1][cy + 2] = 1;
          grid[cx + 2][cy] = 1;
          grid[cx + 2][cy + 1] = 1;
          grid[cx + 2][cy + 2] = 1;
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          if (grid[i][j] === 1) {
            ctx.fillStyle = 'rgba(232, 168, 56, 0.6)';
            ctx.fillRect(i * cellSize, j * cellSize, cellSize - 1, cellSize - 1);
          }
        }
      }
    }

    function animate() {
      step();
      draw();
    }

    // Use IntersectionObserver - only run when visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          resize();
          if (!canvas._interval) {
            canvas._interval = setInterval(animate, 200);
          }
        } else {
          if (canvas._interval) {
            clearInterval(canvas._interval);
            canvas._interval = null;
          }
        }
      });
    }, { threshold: 0.1 });

    observer.observe(canvas);

    window.addEventListener('resize', () => {
      if (canvas._interval) resize();
    });
  }

  // ═══════════════════════════════════════════
  // INITIALIZE EVERYTHING
  // ═══════════════════════════════════════════
  function init() {
    initTextSplit();
    initLoader();
    initPageTransitions();
    initCursor();
    initNavbar();
    initHamburger();
    initScrollReveal();
    initHeroCanvas();
    initCounters();
    initAccordion();
    initMagneticButtons();
    initParallax();
    initTilt();
    initCodeTyping();
    initSmoothScroll();
    init3DScene();
    initGamification();
    initMatrixRain();
    initGameOfLife();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
