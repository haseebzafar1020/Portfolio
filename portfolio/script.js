/* =========================================================
   PORTFOLIO JAVASCRIPT
   Features: Sticky nav, mobile menu, scroll reveal,
             skill bar animation, contact form handler
   ========================================================= */

// ── 1. Wait for the DOM to be fully loaded ────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ── 2. STICKY NAVBAR ──────────────────────────────────
  const navbar = document.getElementById('navbar');

  // Add 'scrolled' class once the user scrolls past 60px
  const handleNavScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Run once on load in case page is already scrolled


  // ── 3. MOBILE HAMBURGER MENU ──────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu if user clicks outside of it
  document.addEventListener('click', (e) => {
    const clickedOutside =
      !navLinks.contains(e.target) && !hamburger.contains(e.target);
    if (clickedOutside && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });


  // ── 4. SCROLL REVEAL (Intersection Observer) ──────────
  // All elements with class 'reveal' will fade + slide in
  // when they enter the viewport.
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve so animation only plays once
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,     // trigger when 12% of element is visible
      rootMargin: '0px 0px -40px 0px'
    }
  );

  // Observe every element with the 'reveal' class
  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });


  // ── 5. SKILL BARS ANIMATION ───────────────────────────
  // Animate the skill bars to their target width when
  // the skills section scrolls into view.
  const skillBarObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-bar').forEach(bar => {
            const targetWidth = bar.getAttribute('data-width') || '0';
            // Small delay so the reveal animation plays first
            setTimeout(() => {
              bar.style.width = targetWidth + '%';
            }, 300);
          });
          skillBarObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  const skillsSection = document.getElementById('skills');
  if (skillsSection) skillBarObserver.observe(skillsSection);


  // ── 6. CONTACT FORM HANDLER ───────────────────────────
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // prevent actual page reload

      // Basic validation
      const name    = form.querySelector('#name').value.trim();
      const email   = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        shakeForm(form);
        return;
      }

      // Email format check
      if (!isValidEmail(email)) {
        shakeForm(form.querySelector('#email'));
        return;
      }

      // Simulate sending (replace with actual API call if needed)
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(() => {
        // Show success message
        form.reset();
        success.classList.add('show');
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;

        // Hide success message after 5 seconds
        setTimeout(() => success.classList.remove('show'), 5000);
      }, 1200);
    });
  }

  // Helper: simple email validation
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Helper: shake animation for invalid fields
  function shakeForm(el) {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shake 0.4s ease';
    el.addEventListener('animationend', () => {
      el.style.animation = '';
    }, { once: true });
  }


  // ── 7. ACTIVE NAV LINK HIGHLIGHTING ──────────────────
  // Highlight the nav link corresponding to the
  // section currently in view.
  const sections  = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinkEls.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(section => sectionObserver.observe(section));


  // ── 8. SMOOTH HOVER TILT on Project Cards ─────────────
  // Subtle 3D tilt effect on mouse move inside project cards
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width  / 2;
      const midY = rect.height / 2;
      const rotateY =  ((x - midX) / midX) * 4; // max 4deg
      const rotateX = -((y - midY) / midY) * 4;
      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  // ── 9. ADD SHAKE KEYFRAMES DYNAMICALLY ────────────────
  // Inject the @keyframes rule for the shake animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
    .nav-link.active {
      color: var(--accent) !important;
    }
  `;
  document.head.appendChild(style);


  // ── 10. TYPING CURSOR EFFECT on Hero Name ─────────────
  // Optional subtle blinking cursor after the hero tagline
  const tagline = document.querySelector('.hero-tagline');
  if (tagline) {
    const cursor = document.createElement('span');
    cursor.textContent = '|';
    cursor.style.cssText = `
      display: inline-block;
      color: var(--accent);
      animation: blink 1s step-end infinite;
      font-weight: 300;
      margin-left: 2px;
    `;
    tagline.appendChild(cursor);

    const blinkStyle = document.createElement('style');
    blinkStyle.textContent = `
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50%       { opacity: 0; }
      }
    `;
    document.head.appendChild(blinkStyle);
  }

}); // end DOMContentLoaded
