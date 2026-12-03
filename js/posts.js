/* 글 카드 그리기: 홈(#latest), 글 목록(#post-list), 글 하단(#related) */
{
  const POSTS = (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date));
  const TYPES = window.POST_TYPES || {};
  const ICONS = window.POST_ICONS || {};

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = d => { const [y, m, day] = d.split('-'); return `${y}. ${Number(m)}. ${Number(day)}.`; };
  const isExternal = u => /^https?:\/\//.test(u);

  const card = (p, base) => {
    const t = TYPES[p.type] || { label: '' };
    const naver = p.source === 'naver';
    const href = isExternal(p.url) ? p.url : base + p.url;
    const ext = isExternal(p.url) ? ' target="_blank" rel="noopener"' : '';
    return `<a class="card" href="${esc(href)}"${ext}>
      <span class="tag t-${esc(p.type)}">${ICONS[p.type] || ''}${esc(t.label)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <span class="meta"><span>${esc(fmtDate(p.date))}${p.minutes ? ' · ' + esc(p.minutes) + '분' : ''}</span>
      ${naver ? '<span class="src-naver">네이버에서 읽기 ↗</span>' : '<span>읽기 →</span>'}</span>
    </a>`;
  };

  // 홈: 최신 글
  const latest = document.getElementById('latest');
  if (latest) {
    const n = Number(latest.dataset.limit || 6);
    latest.innerHTML = POSTS.slice(0, n).map(p => card(p, '')).join('') || '<p class="empty">아직 글이 없어요.</p>';
  }

  // 글 목록: 필터
  const list = document.getElementById('post-list');
  if (list) {
    const buttons = [...document.querySelectorAll('.filters button')];
    const show = type => {
      const items = type === 'all' ? POSTS : POSTS.filter(p => p.type === type);
      list.innerHTML = items.map(p => card(p, '')).join('') || '<p class="empty">이 갈래의 글은 곧 올라와요.</p>';
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === type)));
      const desc = document.getElementById('filter-desc');
      if (desc) desc.textContent = type === 'all' ? `모든 글 ${items.length}편` : `${TYPES[type].desc}을 위한 글 ${items.length}편`;
    };
    const fromHash = () => {
      const h = location.hash.slice(1);
      show(TYPES[h] ? h : 'all');
    };
    buttons.forEach(b => b.addEventListener('click', () => {
      const f = b.dataset.filter;
      if (f === 'all') history.replaceState(null, '', location.pathname); else location.hash = f;
      show(f);
    }));
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // 글 하단: 함께 읽을 글 (같은 갈래 먼저)
  const related = document.getElementById('related');
  if (related) {
    const cur = POSTS.find(p => p.id === related.dataset.current);
    const others = POSTS.filter(p => p.id !== related.dataset.current);
    if (cur) others.sort((a, b) => (b.type === cur.type) - (a.type === cur.type));
    related.innerHTML = others.slice(0, 3).map(p => card(p, related.dataset.base || '')).join('') || '<p class="empty">곧 더 많은 글이 올라와요.</p>';
  }
}
