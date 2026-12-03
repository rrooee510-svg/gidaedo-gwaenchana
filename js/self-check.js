/* 자가진단: 질문 하나씩 보여 주고, 가장 많이 고른 갈래로 결과 보여 주기 */
{
  const Q = [
    { q: '아침에 업무를 시작할 때 나는', a: [
      ['use',  '오늘 할 일 중 AI에게 맡길 것부터 골라 둔다'],
      ['lean', '일단 AI 창을 열어 놓아야 마음이 놓인다'],
      ['fear', 'AI는 아직 잘 안 켜게 된다']] },
    { q: '보고서 초안을 써야 할 때 나는', a: [
      ['use',  'AI로 뼈대를 잡고, 내 판단으로 고친다'],
      ['lean', 'AI가 써 준 걸 거의 그대로 쓴다'],
      ['fear', '혼자 끙끙대며 처음부터 쓴다']] },
    { q: 'AI가 쓴 내용에 틀린 부분이 있을 때', a: [
      ['use',  '어디가 틀렸는지 확인하고 바로 고친다'],
      ['lean', '틀린 줄 모르고 넘어간 적이 있다'],
      ['fear', '그래서 더 못 믿겠고 쓰기가 꺼려진다']] },
    { q: '동료가 AI로 일을 빨리 끝냈다는 말을 들으면', a: [
      ['use',  '어떻게 했는지 물어보고 따라 해 본다'],
      ['lean', '나도 그만큼 AI를 더 써야 할 것 같아 조급해진다'],
      ['fear', '괜히 나만 뒤처진 것 같아 마음이 무거워진다']] },
    { q: 'AI 없이 하루를 일해야 한다면', a: [
      ['use',  '조금 느리겠지만 할 수 있다'],
      ['lean', '솔직히 막막하다'],
      ['fear', '평소와 크게 다르지 않다']] },
    { q: '요즘 가장 가까운 마음은', a: [
      ['use',  '잘 쓰고 있지만, 이렇게 계속 바빠도 되나 싶다'],
      ['lean', '편하긴 한데, 내 실력이 줄어드는 것 같다'],
      ['fear', '배워야 하는 건 알지만, 어디서부터 해야 할지 겁난다']] }
  ];

  const R = {
    use: {
      title: '잘 쓰지만 가끔은 숨이 찬, 활용하는 자',
      body: 'AI를 도구로 다룰 줄 아는 사람이에요. 그만큼 일의 속도도 기대치도 함께 올라가서 쉴 틈이 줄었을 수 있어요. 잘하고 있다는 걸 먼저 알아주세요. 그리고 가끔은 속도보다 방향을 점검하는 시간을 가져 보세요.'
    },
    lean: {
      title: '든든한 지지대에 기댄, 의존하는 자',
      body: 'AI가 일의 큰 버팀목이 되어 주고 있어요. 기대는 건 부끄러운 일이 아니에요. 다만 지지대에 기대어 자라는 새싹도 뿌리는 스스로 내린답니다. 하루에 하나, 내 손으로 직접 하는 일을 남겨 두는 것부터 시작해 봐요.'
    },
    fear: {
      title: '조심스럽게 땅을 고르는, 두려운 자',
      body: '늦은 게 아니라 신중한 거예요. 낯선 것을 함부로 믿지 않는 태도는 오히려 큰 장점이에요. 실수해도 아무도 모르는 아주 작은 일 하나부터 AI에게 맡겨 보세요. 생각보다 별일 아니라는 걸 알게 될 거예요.'
    }
  };

  const TYPES = window.POST_TYPES || {};
  const ICONS = window.POST_ICONS || {};
  const POSTS = window.POSTS || [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const stage = document.getElementById('stage');
  const bar = document.getElementById('bar');
  const more = document.getElementById('more');
  const rec = document.getElementById('rec');
  let i = 0, picks = [];

  const intro = () => {
    i = 0; picks = [];
    bar.style.width = '0%';
    more.hidden = true;
    stage.innerHTML = `<h2>질문 ${Q.length}개, 1분이면 충분해요</h2>
      <p style="color:var(--muted)">AI를 잘 쓰든, 기대든, 아직 겁나든 모두 괜찮아요. 지금의 나를 알아보는 것만으로도 충분해요.</p>
      <button class="btn" type="button" id="start">시작하기</button>`;
    document.getElementById('start').addEventListener('click', ask);
  };

  const ask = () => {
    const cur = Q[i];
    bar.style.width = (i / Q.length * 100) + '%';
    // 보기 순서를 섞어서 갈래가 드러나지 않게
    const opts = cur.a.map((o, k) => ({ o, k })).sort(() => Math.random() - .5);
    stage.innerHTML = `<p class="q-count">${i + 1} / ${Q.length}</p>
      <h2 style="font-size:22px">${esc(cur.q)}</h2>
      <div class="opts">${opts.map(({ o }) => `<button type="button" data-t="${o[0]}">${esc(o[1])}</button>`).join('')}</div>
      <div class="quiz-nav">${i > 0 ? '<button class="linkbtn" type="button" id="back">← 이전 질문</button>' : '<span></span>'}</div>`;
    stage.querySelectorAll('.opts button').forEach(b => b.addEventListener('click', () => {
      picks[i] = b.dataset.t;
      i++;
      i < Q.length ? ask() : result();
    }));
    const back = document.getElementById('back');
    if (back) back.addEventListener('click', () => { i--; ask(); });
    stage.querySelector('.opts button').focus({ preventScroll: true });
  };

  const result = () => {
    bar.style.width = '100%';
    const count = { use: 0, lean: 0, fear: 0 };
    picks.forEach(t => count[t]++);
    // 동점이면 의존 → 두려움 → 활용 순으로 (위로가 더 필요한 쪽 먼저)
    const top = ['lean', 'fear', 'use'].reduce((a, b) => count[b] > count[a] ? b : a);
    const r = R[top];
    stage.innerHTML = `<div class="result">
      <span class="tag t-${top}">${ICONS[top] || ''}${esc(TYPES[top]?.label || '')}</span>
      <h2>${esc(r.title)}</h2>
      <p>${esc(r.body)}</p>
      <p class="note">고른 답: 활용 ${count.use} · 의존 ${count.lean} · 두려움 ${count.fear}</p>
      <div class="btns" style="margin-top:16px">
        <a class="btn" href="posts.html#${top}">이 갈래 글 모두 보기</a>
        <button class="btn ghost" type="button" id="again">다시 하기</button>
      </div></div>`;
    document.getElementById('again').addEventListener('click', intro);

    const list = POSTS.filter(p => p.type === top).concat(POSTS.filter(p => p.type !== top)).slice(0, 3);
    rec.innerHTML = list.map(p => {
      const ext = /^https?:\/\//.test(p.url);
      return `<a class="card" href="${esc(p.url)}"${ext ? ' target="_blank" rel="noopener"' : ''}>
        <span class="tag t-${esc(p.type)}">${ICONS[p.type] || ''}${esc(TYPES[p.type]?.label || '')}</span>
        <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
        <span class="meta"><span>${p.minutes ? esc(p.minutes) + '분' : ''}</span>${p.source === 'naver' ? '<span class="src-naver">네이버에서 읽기 ↗</span>' : '<span>읽기 →</span>'}</span></a>`;
    }).join('');
    more.hidden = list.length === 0;
  };

  intro();
}
