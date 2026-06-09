/* ═══════════════════════════════════════════════════════════════════════════
   SURYA VARSHITH — CYBERSECURITY PORTFOLIO
   JavaScript: Interactive effects and functionality
   ═══════════════════════════════════════════════════════════════════════════ */

// ──────────────────────────────────────────────────────────────────────────
// MATRIX RAIN ANIMATION
// ──────────────────────────────────────────────────────────────────────────
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
let cols, drops;
const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,./<>?';

function initMatrix() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const fontSize = 14;
  cols = Math.floor(canvas.width / fontSize);
  drops = Array(cols).fill(1);
}

function drawMatrix() {
  ctx.fillStyle = 'rgba(2,5,9,0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#00ff41';
  ctx.font = '13px Share Tech Mono, monospace';
  for (let i = 0; i < drops.length; i++) {
    const ch = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillStyle = drops[i] < 5 ? '#ffffff' : (Math.random() > 0.7 ? '#00e5ff' : '#00ff41');
    ctx.globalAlpha = Math.random() * 0.5 + 0.3;
    ctx.fillText(ch, i * 14, drops[i] * 14);
    ctx.globalAlpha = 1;
    if (drops[i] * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}

initMatrix();
window.addEventListener('resize', initMatrix);
setInterval(drawMatrix, 50);

// ──────────────────────────────────────────────────────────────────────────
// TERMINAL BOOT TYPING EFFECT
// ──────────────────────────────────────────────────────────────────────────
const bootLines = [
  'initializing_security_protocols...',
  'loading_profile: surya_varshith',
  'status: AVAILABLE_FOR_HIRE',
];
let lineIdx = 0, charIdx = 0;
const bootEl = document.getElementById('boot-text');
bootEl.classList.remove('typed-text');

function typeLine() {
  if (lineIdx >= bootLines.length) {
    bootEl.classList.add('typed-text');
    return;
  }
  const line = bootLines[lineIdx];
  if (charIdx <= line.length) {
    bootEl.textContent = line.substring(0, charIdx);
    charIdx++;
    setTimeout(typeLine, 45);
  } else {
    setTimeout(() => {
      lineIdx++;
      charIdx = 0;
      typeLine();
    }, 800);
  }
}
setTimeout(typeLine, 600);

// ──────────────────────────────────────────────────────────────────────────
// SCROLL REVEAL ANIMATIONS
// ──────────────────────────────────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { 
    if (e.isIntersecting) e.target.classList.add('visible'); 
  });
}, { 
  threshold: 0.08, 
  rootMargin: '0px 0px -30px 0px' 
});
revealEls.forEach(el => observer.observe(el));

// ──────────────────────────────────────────────────────────────────────────
// MOBILE MENU TOGGLE
// ──────────────────────────────────────────────────────────────────────────
function toggleMenu() { 
  document.getElementById('mobileMenu').classList.toggle('open'); 
}

function closeMenu() { 
  document.getElementById('mobileMenu').classList.remove('open'); 
}

// ──────────────────────────────────────────────────────────────────────────
// ACTIVE NAV LINK HIGHLIGHTING
// ──────────────────────────────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { 
    if (window.scrollY >= s.offsetTop - 80) current = s.id; 
  });
  navLinks.forEach(a => { 
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--g)' : ''; 
  });
});

// ──────────────────────────────────────────────────────────────────────────
// CONTACT FORM HANDLER
// ──────────────────────────────────────────────────────────────────────────
function handleContactForm(btn) {
  const form = btn.closest('.contact-form');
  const inputs = form.querySelectorAll('input, textarea');
  let valid = true;
  
  // Validate all fields
  inputs.forEach(inp => { 
    if (!inp.value.trim()) valid = false; 
  });
  
  if (!valid) {
    btn.textContent = 'ERROR: FILL_ALL_FIELDS';
    btn.style.color = 'var(--r)';
    btn.style.borderColor = 'var(--r)';
    setTimeout(() => { 
      btn.innerHTML = '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> SEND_MESSAGE';
      btn.style.color = 'var(--g)';
      btn.style.borderColor = 'var(--g)';
    }, 2000);
    return;
  }
  
  // Collect form data
  const formData = {
    name: form.querySelector('input[placeholder*="name"]').value,
    email: form.querySelector('input[placeholder*="email"]').value,
    subject: form.querySelector('input[placeholder*="Job"]').value,
    message: form.querySelector('textarea').value
  };
  
  // Send via FormSubmit.co or update with your email service
  // For now, just show success state
  btn.innerHTML = '✓ TRANSMISSION_SENT';
  btn.style.color = 'var(--c)';
  btn.style.borderColor = 'var(--c)';
  
  // Clear form after 2 seconds
  setTimeout(() => {
    inputs.forEach(inp => inp.value = '');
    btn.innerHTML = '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> SEND_MESSAGE';
    btn.style.color = 'var(--g)';
    btn.style.borderColor = 'var(--g)';
  }, 3000);
}

// ──────────────────────────────────────────────────────────────────────────
// SMOOTH SCROLL FOR ANCHOR LINKS
// ──────────────────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

console.log('%c SURYA VARSHITH — CYBERSECURITY PORTFOLIO', 'color: #00ff41; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #00ff41;');
console.log('%c v2.0-cyber | Designed & Built with Security Mindset', 'color: #00e5ff; font-size: 12px;');
