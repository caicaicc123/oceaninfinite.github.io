// ========== Theme Management ==========
(function() {
  var saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  } else {
    document.documentElement.setAttribute('data-theme', 'auto');
  }
})();

function toggleTheme() {
  var root = document.documentElement;
  var current = root.getAttribute('data-theme');
  var next;
  if (current === 'light') {
    next = 'dark';
  } else if (current === 'dark') {
    next = 'auto';
  } else {
    var isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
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
  document.querySelectorAll('.modal.show').forEach(function(m) { m.classList.remove('show'); });
  document.getElementById('overlay').classList.remove('show');
}

function showAlert(message, url, appUrl) {
  var modal = document.getElementById('globalModal');
  document.getElementById('modalMessage').textContent = message;
  var actions = document.getElementById('modalActions');
  actions.innerHTML = '';

  if (appUrl) {
    var ab = document.createElement('button');
    ab.className = 'confirm';
    ab.textContent = '打开 App';
    ab.onclick = function() { window.open(appUrl, '_self'); closeModal(); };
    actions.appendChild(ab);
  }

  var wb = document.createElement('button');
  wb.className = 'confirm';
  wb.textContent = '在浏览器打开';
  wb.onclick = function() { window.open(url, '_blank'); closeModal(); };
  actions.appendChild(wb);

  var cb = document.createElement('button');
  cb.className = 'cancel';
  cb.textContent = '取消';
  cb.onclick = closeModal;
  actions.appendChild(cb);

  showModal('globalModal');
}

function showEmailModal() { showModal('emailModal'); }
function showWechatModal() { showModal('wechatModal'); }

function copyEmail(email) {
  navigator.clipboard.writeText(email).then(function() {
    showToast('已复制: ' + email);
    closeModal();
  }).catch(function() {
    showToast('复制失败，请手动复制');
  });
}

// ========== Toast ==========
function showToast(msg) {
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show';
  setTimeout(function() { toast.classList.add('done'); }, 100);
  setTimeout(function() { toast.classList.remove('show', 'done'); }, 2200);
}

// ========== SPA Router ==========
function getRoute() {
  var hash = window.location.hash || '#home';
  if (hash.indexOf('#post/') === 0) return { page: 'post', id: parseInt(hash.split('/')[1]) || 0 };
  return { page: hash.replace('#', '') || 'home' };
}

function navigateTo(hash) {
  window.location.hash = hash;
}

function renderPage() {
  var route = getRoute();
  var page = route.page;

  // Hide all sections
  document.querySelectorAll('.page-section').forEach(function(s) { s.style.display = 'none'; });

  // Reset intro animations for home
  if (page === 'home') {
    document.getElementById('section-home').style.display = '';
    window.scrollTo({ top: 0 });
    // Re-trigger nav scroll observer
    setTimeout(resetScrollSections, 300);
  } else {
    var target = document.getElementById('section-' + page);
    if (target) target.style.display = '';
    window.scrollTo({ top: 0 });
  }

  // Render blog list
  if (page === 'blog') {
    renderBlogList();
  }

  // Render post
  if (page === 'post') {
    renderBlogPost(route.id);
  }

  // Update active nav
  updateActiveNav(page);
}

function updateActiveNav(page) {
  document.querySelectorAll('.bottom-nav .nav-item').forEach(function(n) {
    n.classList.remove('active');
  });
  var active = document.querySelector('.bottom-nav .nav-item[data-page="' + (page === 'post' ? 'blog' : page) + '"]');
  if (active) active.classList.add('active');
}

// ========== Blog Rendering ==========
function renderBlogList() {
  var list = document.getElementById('blogList');
  if (!list) return;
  list.innerHTML = '';

  if (typeof posts === 'undefined') {
    list.innerHTML = '<p style="color:var(--word-color);opacity:0.5;">加载中...</p>';
    setTimeout(renderBlogList, 100);
    return;
  }

  posts.forEach(function(post, i) {
    var card = document.createElement('a');
    card.className = 'contact-card blog-card';
    card.href = '#post/' + i;
    card.innerHTML =
      '<div class="text" style="flex:1;">' +
      '<div class="blog-date">' + post.date + '</div>' +
      '<div class="label blog-title">' + post.title + '</div>' +
      '<div class="blog-excerpt">' + post.excerpt + '</div>' +
      '<div class="blog-tags">' + post.tags.map(function(t) { return '<span class="blog-tag">#' + t + '</span>'; }).join(' ') + '</div>' +
      '</div>' +
      '<div class="blog-arrow">&rarr;</div>';
    list.appendChild(card);
  });

  // Trigger animation
  setTimeout(function() {
    document.querySelectorAll('#section-blog .contact-card').forEach(function(c) { c.classList.add('visible'); });
  }, 100);
}

function renderBlogPost(id) {
  var content = document.getElementById('postContent');
  if (!content) return;

  if (typeof posts === 'undefined' || !posts[id]) {
    content.innerHTML = '<p style="text-align:center;padding:100px 0;">文章不存在 &#128546;<br><a href="#blog" class="spa-link">返回博客</a></p>';
    return;
  }

  var post = posts[id];
  document.title = post.title + ' - 博客';
  content.innerHTML =
    '<h1 class="post-title">' + post.title + '</h1>' +
    '<div class="post-meta">' +
    '<span>' + post.date + '</span>' +
    '<span class="post-tags-inline">' + post.tags.map(function(t) { return '<span class="blog-tag">#' + t + '</span>'; }).join(' ') + '</span>' +
    '</div>' +
    '<div class="post-body">' + post.content + '</div>';
}

// ========== Navigation ==========
function initNav() {
  // Hide nav on scroll down
  var lastScroll = 0;
  var nav = document.getElementById('bottomNav');
  window.addEventListener('scroll', function() {
    var current = window.scrollY;
    if (current > lastScroll && current > 200) {
      nav.classList.add('nav-hidden');
    } else {
      nav.classList.remove('nav-hidden');
    }
    lastScroll = current;
  });

  // Hash change listener
  window.addEventListener('hashchange', renderPage);

  // SPA link clicks
  document.addEventListener('click', function(e) {
    var link = e.target.closest('.spa-link');
    if (link) {
      e.preventDefault();
      var href = link.getAttribute('href');
      if (href) navigateTo(href);
    }
  });

  // Initial render
  renderPage();
}

// ========== Intersection Observer ==========
function observeCards() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.contact-card').forEach(function(card) { observer.observe(card); });
}

function observeHeadings() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('h2').forEach(function(h) { observer.observe(h); });
}

function resetScrollSections() {
  document.querySelectorAll('.scroll-section .contact-card').forEach(function(c) {
    c.classList.remove('visible');
  });
  document.querySelectorAll('.scroll-section h2').forEach(function(h) {
    h.classList.remove('visible');
  });
  observeCards();
  observeHeadings();
}

// ========== Init ==========
document.addEventListener('DOMContentLoaded', function() {
  document.body.style.opacity = '1';
  initNav();
  observeCards();
  observeHeadings();
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeModal(); });
});
