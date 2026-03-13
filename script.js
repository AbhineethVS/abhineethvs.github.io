// ============================================
// DEMO POPUP
// ============================================
function toggleDemo(btn) {
  const popup = btn.nextElementSibling;
  popup.classList.toggle('open');
}

// Close popup when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.demo-wrapper')) {
    document.querySelectorAll('.demo-popup').forEach(p => p.classList.remove('open'));
  }
});

// ============================================
// COPY TO CLIPBOARD
// ============================================
function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✓';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'copy';
      btn.classList.remove('copied');
    }, 1500);
  });
}

// ============================================
// FADE IN ON SCROLL
// ============================================
const fadeEls = document.querySelectorAll('.fade-in');
fadeEls.forEach(el => el.classList.add('hidden'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.remove('hidden');
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

fadeEls.forEach(el => observer.observe(el));
