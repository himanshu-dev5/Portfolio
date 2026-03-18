

// ===== TYPING ANIMATION =====
const typingEl = document.getElementById('typingText');
const words = ['Full Stack Developer', 'Frontend Engineer', 'PHP Developer', 'Problem Solver', 'CS Student'];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function type() {
  const current = words[wordIndex];
  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 400;
  }

  setTimeout(type, delay);
}
type();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== SKILL BARS ANIMATION =====
const skillBars = document.querySelectorAll('.skill-bar');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const width = bar.getAttribute('data-width');
      bar.style.width = width + '%';
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.skill-card, .project-card, .cert-card, .stat-card, .contact-card, .about-grid, .hero-text, .hero-image-wrap');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = (i * 0.08) + 's';
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.revealed, .skill-card, .project-card, .cert-card, .stat-card, .contact-card').forEach(el => {
    el.addEventListener('transitionend', () => {
      el.style.opacity = '';
      el.style.transform = '';
    }, { once: true });
  });
});

// Custom reveal class handler
const style = document.createElement('style');
style.textContent = `.revealed { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--purple-light)';
    }
  });
});

// ===== CUSTOM CURSOR =====
(function() {
  var dot  = document.getElementById('cursorDot');
  var ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  var mx = -200, my = -200, rx = -200, ry = -200, visible = false;

  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    if (!visible) {
      visible = true;
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    }
  });

  (function lerpRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(lerpRing);
  })();

  document.querySelectorAll('a,button,.skill-card,.project-card,.cert-card,.contact-card,.stat-card,.btn-primary,.btn-outline,.btn-resume').forEach(function(el) {
    el.addEventListener('mouseenter', function() { dot.classList.add('cursor-hover');  ring.classList.add('cursor-hover');  });
    el.addEventListener('mouseleave', function() { dot.classList.remove('cursor-hover'); ring.classList.remove('cursor-hover'); });
  });

  document.addEventListener('click', function(e) {
    for (var i = 0; i < 8; i++) {
      var p = document.createElement('div');
      p.className = 'cursor-particle';
      p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px';
      var angle = (i / 8) * 360, dist = 40 + Math.random() * 30;
      p.style.setProperty('--tx', Math.cos(angle * Math.PI / 180) * dist + 'px');
      p.style.setProperty('--ty', Math.sin(angle * Math.PI / 180) * dist + 'px');
      document.body.appendChild(p);
      setTimeout(function(){ p.remove(); }, 700);
    }
    ring.classList.add('cursor-click');
    setTimeout(function(){ ring.classList.remove('cursor-click'); }, 300);
  });

  document.addEventListener('mouseleave', function() { dot.style.opacity='0'; ring.style.opacity='0'; });
  document.addEventListener('mouseenter', function() { if(visible){dot.style.opacity='1'; ring.style.opacity='1';} });
})();

// ===== MAGNETIC EFFECT ON BUTTONS =====
document.querySelectorAll('.btn-primary, .btn-outline, .btn-resume, .btn-sm').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.3;
    const dy = (e.clientY - cy) * 0.3;
    btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-3px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ===== TRAIL PARTICLES ON MOVE =====
let trailTimer = 0;
document.addEventListener('mousemove', (e) => {
  trailTimer++;
  if (trailTimer % 4 !== 0) return; // Every 4th move
  const trail = document.createElement('div');
  trail.className = 'cursor-trail';
  trail.style.left = e.clientX + 'px';
  trail.style.top = e.clientY + 'px';
  document.body.appendChild(trail);
  setTimeout(() => trail.remove(), 600);
});

// ===== HERO IMAGE FALLBACK =====
const heroImg = document.getElementById('heroImg');
if (heroImg) {
  heroImg.onerror = () => {
    // Fallback: show initials avatar
    const wrap = heroImg.parentElement;
    heroImg.remove();
    wrap.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:5rem;font-weight:800;background:linear-gradient(135deg,#7c3aed,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">H</div>`;
  };
}
