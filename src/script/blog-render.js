// ========== Blog page rendering ==========
(function() {
  function renderBlogList() {
    const list = document.getElementById('blogList');
    if (!list) return;
    if (typeof posts === 'undefined') {
      setTimeout(renderBlogList, 50);
      return;
    }
    posts.forEach((post, i) => {
      const card = document.createElement('a');
      card.className = 'contact-card blog-card';
      card.href = 'blog-post.html?id=' + i;
      card.innerHTML = 
        '<div class=\"text\" style=\"flex:1;\">' +
        '<div class=\"blog-date\">' + post.date + '</div>' +
        '<div class=\"label blog-title\">' + post.title + '</div>' +
        '<div class=\"blog-excerpt\">' + post.excerpt + '</div>' +
        '<div class=\"blog-tags\">' + post.tags.map(function(t) { return '<span class=\"blog-tag\">#' + t + '</span>'; }).join(' ') + '</div>' +
        '</div>' +
        '<div class=\"blog-arrow\">→</div>';
      list.appendChild(card);
    });
    if (typeof observeCards === 'function') {
      setTimeout(observeCards, 150);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderBlogList);
  } else {
    renderBlogList();
  }
})();
