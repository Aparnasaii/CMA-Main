// ===================================================
//   Uppala Madhu – CMA Website JavaScript
// ===================================================

// ── PARTICLE CANVAS ──────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.4 - 0.1,
      alpha: Math.random() * 0.5 + 0.1,
      gold: Math.random() > 0.7
    };
  }

  for (let i = 0; i < 120; i++) particles.push(createParticle());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const isBW = document.body.classList.contains('bw-theme'); // Check current theme

    particles.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      
      // Adapt colors based on theme
      if (isBW) {
        ctx.fillStyle = p.gold ? `rgba(0,0,0,${p.alpha * 0.5})` : `rgba(80,80,80,${p.alpha * 0.3})`;
      } else {
        ctx.fillStyle = p.gold ? `rgba(201,168,76,${p.alpha})` : `rgba(13,148,136,${p.alpha * 0.6})`;
      }
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.0008;

      if (p.alpha <= 0 || p.y < -10) {
        particles[i] = createParticle();
        particles[i].y = H + 10;
      }

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[j].x - p.x;
        const dy = particles[j].y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(particles[j].x, particles[j].y);
          
          // Adapt connecting lines based on theme
          if (isBW) {
             ctx.strokeStyle = `rgba(0,0,0,${0.06 * (1 - dist / 80)})`;
          } else {
             ctx.strokeStyle = `rgba(201,168,76,${0.04 * (1 - dist / 80)})`;
          }
          
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();


// ── NAVBAR SCROLL ────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});


// ── MOBILE MENU ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Close on outside click
mobileMenu.addEventListener('click', (e) => {
  if (e.target === mobileMenu) mobileMenu.classList.remove('open');
});


// ── 3D TILT ON SERVICE CARDS ─────────────────────────
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const rotX = dy * -12;
    const rotY = dx * 12;
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  });
});


// ── 3D TILT ON ABOUT CARD ────────────────────────────
const aboutCard = document.getElementById('aboutCard');
if (aboutCard) {
  aboutCard.addEventListener('mousemove', e => {
    const rect = aboutCard.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const inner = aboutCard.querySelector('.card-inner');
    inner.style.transform = `perspective(1200px) rotateX(${dy * -15}deg) rotateY(${dx * 15}deg) translateZ(10px)`;
  });
  aboutCard.addEventListener('mouseleave', () => {
    const inner = aboutCard.querySelector('.card-inner');
    inner.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) translateZ(0)';
  });
}


// ── SCROLL REVEAL FOR STEPS ──────────────────────────
const steps = document.querySelectorAll('.step');

function checkSteps() {
  const trigger = window.innerHeight * 0.88;
  steps.forEach((step, i) => {
    const top = step.getBoundingClientRect().top;
    if (top < trigger) {
      setTimeout(() => step.classList.add('visible'), i * 150);
    }
  });
}
window.addEventListener('scroll', checkSteps, { passive: true });
checkSteps();


// ── SMOOTH ACTIVE NAV HIGHLIGHTING ───────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === `#${current}`) {
      a.style.color = 'var(--gold)';
    }
  });
}
window.addEventListener('scroll', highlightNav, { passive: true });


// ── CONTACT FORM ─────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();

    if (!name || !email) return;

    // Animate submit button
    submitBtn.disabled = true;
    const btnText = submitBtn.querySelector('.btn-text');
    const original = btnText.textContent;
    btnText.textContent = 'Sending...';

    setTimeout(() => {
      // Build mailto link and open
      const service = document.getElementById('fservice').value;
      const phone = document.getElementById('fphone').value;
      const message = document.getElementById('fmessage').value;

      const subject = encodeURIComponent(`Consulting Inquiry from ${name}${service ? ' – ' + service : ''}`);
      const body = encodeURIComponent(
        `Hello Uppala Madhu,\n\nI am interested in your services.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nService: ${service || 'Not specified'}\n\nMessage:\n${message || 'No additional message.'}\n\nRegards,\n${name}`
      );
      window.open(`mailto:uppala.madhu30@gmail.com?subject=${subject}&body=${body}`, '_blank');

      // Show success
      formSuccess.style.display = 'block';
      contactForm.reset();
      submitBtn.disabled = false;
      btnText.textContent = original;

      // Hide success after 5 seconds
      setTimeout(() => {
        formSuccess.style.display = 'none';
      }, 5000);
    }, 800);
  });
}


// ── FLOATING PARALLAX BACKGROUND ─────────────────────
window.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  const cube = document.querySelector('.hero-cube');
  if (cube) {
    cube.style.transform = `rotateX(${15 + y * 0.3}deg) rotateY(${x * 0.5}deg)`;
  }
}, { passive: true });


// ── FADE-IN ON SCROLL (GENERIC) ───────────────────────
const fadeEls = document.querySelectorAll('.service-card, .info-card, .highlight-item, .stat-bubble');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.6s ${i * 0.07}s ease, transform 0.6s ${i * 0.07}s ease`;
  fadeObserver.observe(el);
});


// ── SCROLL TO TOP ON LOGO CLICK ───────────────────────
document.querySelector('.nav-logo')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ── THEME TOGGLE (BLACK AND WHITE) ───────────────────
const themeToggleBtn = document.getElementById('themeToggle');

if (themeToggleBtn) {
  // Check local storage for theme preference
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'bw') {
    document.body.classList.add('bw-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('bw-theme');
    
    // Save preference to local storage
    if (document.body.classList.contains('bw-theme')) {
      localStorage.setItem('theme', 'bw');
    } else {
      localStorage.setItem('theme', 'dark');
    }
  });
}