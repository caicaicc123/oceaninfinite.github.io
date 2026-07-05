// ========== Theme Management ==========
(function() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  } else {
    document.documentElement.setAttribute('data-theme', 'auto');
  }
})();

function toggleTheme() {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme');
  let next;
  if (current === 'light') {
    next = 'dark';
  } else if (current === 'dark') {
    next = 'auto';
  } else {
    // Check what auto resolves to and flip
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    next = isDark ? 'light' : 'dark';
  }
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  showToast('主题: ' + (next === 'auto' ? '跟随系统' : next === 'dark' ? '深色' : '浅色'));
}

// ========== Modal System ==========
function showModal(id) {
  document.getElementById('overlay').classList.add('show');
  document.getElementById(id).classList.add('show');
}
function closeModal() {
  document.querySelectorAll('.modal.show').forEach(m => m.classList.remove('show'));
  document.getElementById('overlay').classList.remove('show');
}

// ========== Alert Modal ==========
function showAlert(message, url, appUrl) {
  const modal = document.getElementById('globalModal');
  document.getElementById('modalMessage').textContent = message;
  const actions = document.getElementById('modalActions');
  actions.innerHTML = '';
  
  if (appUrl) {
    // Try app scheme first
    const appBtn = document.createElement('button');
    appBtn.className = 'confirm';
    appBtn.textContent = '打开 App';
    appBtn.onclick = function() { window.open(appUrl, '_self'); closeModal(); };
    actions.appendChild(appBtn);
  }
  
  const webBtn = document.createElement('button');
  webBtn.className = 'confirm';
  webBtn.textContent = '在浏览器打开';
  webBtn.onclick = function() { window.open(url, '_blank'); closeModal(); };
  actions.appendChild(webBtn);
  
  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'cancel';
  cancelBtn.textContent = '取消';
  cancelBtn.onclick = closeModal;
  actions.appendChild(cancelBtn);
  
  showModal('globalModal');
}

// ========== Email Modal ==========
function showEmailModal() {
  showModal('emailModal');
}

function copyEmail(email) {
  navigator.clipboard.writeText(email).then(() => {
    showToast('已复制: ' + email);
    closeModal();
  }).catch(() => {
    showToast('复制失败，请手动复制');
  });
}

// ========== Wechat Modal ==========
function showWechatModal() {
  showModal('wechatModal');
}

// ========== Toast ==========
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show';
  setTimeout(() => toast.classList.add('done'), 100);
  setTimeout(() => {
    toast.classList.remove('show', 'done');
  }, 2200);
}

// ========== Intersection Observer for Animations ==========
function observeCards() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stagger delay for contact cards
        const cards = entry.target.closest('.contact-wrapper, .featured-grid');
        if (cards) {
          const allCards = cards.querySelectorAll('.contact-card');
          allCards.forEach((card, i) => {
            card.style.transitionDelay = (i * 0.08) + 's';
          });
        }
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.contact-card').forEach(card => observer.observe(card));
}

// Observe h2 elements for animation
function observeHeadings() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('h2').forEach(h => observer.observe(h));
}

// ========== Navigation ==========
function initNav() {
  // Hide nav on scroll down, show on scroll up
  let lastScroll = 0;
  const nav = document.getElementById('bottomNav');
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > lastScroll && current > 200) {
      nav.classList.add('nav-hidden');
    } else {
      nav.classList.remove('nav-hidden');
    }
    lastScroll = current;
  });

  // Nav item click - only intercept same-page nav, let cross-page links work
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      const isCrossPage = href && (href.includes('.html') || href.includes('#') && !document.querySelector(href.split('#')[1]));
      if (isCrossPage) return; // let browser handle cross-page links
      
      e.preventDefault();
      document.querySelectorAll('.nav-item[data-page]').forEach(n => n.classList.remove('active'));
      this.classList.add('active');
      const page = this.dataset.page;
      if (page === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (page === 'blog') {
        showToast('博客页面即将上线');
      } else if (page === 'about') {
        const target = document.querySelector('#about-card');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        else window.location.href = 'index.html#about';
      }
    });
  });
}

// ========== Init ==========
document.addEventListener('DOMContentLoaded', () => {
  // Fade in body
  document.body.style.opacity = '1';
  
  observeCards();
  observeHeadings();
  initNav();

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Close overlay on click
  document.getElementById('overlay').addEventListener('click', closeModal);
});
