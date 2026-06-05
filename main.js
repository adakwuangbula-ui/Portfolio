// ─────────────────────────────────────────────
//  EMMANUEL ADAKWU PORTFOLIO — main.js
// ─────────────────────────────────────────────

// ── NAV scroll effect ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Mobile menu ──
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Reveal on scroll ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Auto-reveal all section children
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll(
        '.metric-card, .skill-block, .tl-item, .cert-card, .about-card'
      );
      children.forEach((el, i) => {
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, i * 80);
      });
      sectionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('section').forEach(s => {
  // Pre-hide animatable children
  s.querySelectorAll('.metric-card, .skill-block, .tl-item, .cert-card, .about-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  sectionObserver.observe(s);
});

// ── Animated Counter ──
function animateCount(el, target, isDecimal, duration = 1800) {
  const start = performance.now();
  const decimals = isDecimal ? 1 : 0;
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = decimals
      ? current.toFixed(1)
      : Math.floor(current).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = decimals ? target.toFixed(1) : target.toLocaleString();
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card = entry.target;
      const countEl = card.querySelector('.count-up');
      const target = parseFloat(card.dataset.count);
      const isDecimal = card.hasAttribute('data-decimal');
      if (countEl && !card.dataset.animated) {
        card.dataset.animated = 'true';
        animateCount(countEl, target, isDecimal);
      }
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.metric-card').forEach(c => counterObserver.observe(c));

// ── Terminal typewriter ──
const terminalLines = [
  { type: 'comment', text: '# annotation_stats.py' },
  { type: 'blank' },
  { type: 'prompt', cmd: 'python annotation_stats.py', delay: 600 },
  { type: 'blank' },
  { type: 'output', key: 'total_annotations', val: '200,847', delay: 200 },
  { type: 'output', key: 'accuracy_rate', val: '99.4%', delay: 120 },
  { type: 'output', key: 'batch_rejections', val: '0', delay: 120 },
  { type: 'output', key: 'platforms_active', val: '8', delay: 120 },
  { type: 'output', key: 'global_percentile', val: 'top 5%', delay: 120 },
  { type: 'output', key: 'ner_sentences', val: '120,000+', delay: 120 },
  { type: 'output', key: 'audio_hours', val: '500+', delay: 120 },
  { type: 'output', key: 'iaa_kappa_avg', val: '0.974', delay: 120 },
  { type: 'blank' },
  { type: 'comment', text: '# Status: Zero rejections. 18 months.', delay: 200 },
  { type: 'cursor' },
];

const terminalEl = document.getElementById('terminal');
let lineIndex = 0;

function renderNextLine() {
  if (lineIndex >= terminalLines.length) return;
  const line = terminalLines[lineIndex++];
  const delay = line.delay || 0;

  setTimeout(() => {
    const span = document.createElement('div');

    if (line.type === 'blank') {
      span.innerHTML = '&nbsp;';
    } else if (line.type === 'comment') {
      span.innerHTML = `<span class="t-comment">${line.text}</span>`;
    } else if (line.type === 'prompt') {
      span.innerHTML = `<span class="t-prompt">❯ </span><span style="color:var(--text)">${line.cmd}</span>`;
    } else if (line.type === 'output') {
      span.innerHTML = `  <span class="t-key">${line.key}</span><span style="color:var(--text3)">: </span><span class="t-val">${line.val}</span>`;
    } else if (line.type === 'cursor') {
      span.innerHTML = `<span class="t-prompt">❯ </span><span class="t-cursor"></span>`;
    }

    terminalEl.appendChild(span);
    terminalEl.scrollTop = terminalEl.scrollHeight;
    renderNextLine();
  }, delay);
}

// Start terminal after short pause
setTimeout(renderNextLine, 800);

// ── Contact form ──
function handleSubmit(e) {
  e.preventDefault();
  const note = document.getElementById('formNote');
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    note.textContent = '✓ Message sent — I\'ll be in touch within 24 hours.';
    btn.textContent = 'Message Sent ✓';
    btn.style.background = 'var(--green)';
    e.target.reset();
  }, 1200);
}

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});
