/*
  글 목록 데이터
  - 새 글을 쓰면 맨 위에 한 덩어리를 추가하세요. (최신 글이 위)
  - type: 'use'(활용하는 자) / 'lean'(의존하는 자) / 'fear'(두려운 자)
  - source: 'site'(이 사이트 글) / 'naver'(네이버 블로그 글)
  - 네이버 글은 url에 네이버 글 주소를 그대로 넣으면 "네이버에서 읽기"로 표시돼요.

  네이버 글 등록 예시 (앞의 // 를 지우고 쓰세요):
  // { id: 'naver-1', type: 'lean', source: 'naver', date: '2026-11-20', minutes: 5,
  //   title: '네이버에 쓴 글 제목', summary: '한두 줄 요약',
  //   url: 'https://blog.naver.com/내아이디/글번호' },
*/
window.POSTS = [
  {
    id: 'afraid', type: 'fear', source: 'site', date: '2026-12-01', minutes: 5,
    title: '아직 한 번도 안 써 봤어도, 늦지 않았어요',
    summary: '옆자리 동료는 다 쓰는데 나만 모르는 것 같을 때. 겁나는 마음을 인정하고 아주 작게 시작하는 법.',
    url: 'posts/afraid.html'
  },
  {
    id: 'lean-on', type: 'lean', source: 'site', date: '2026-11-28', minutes: 6,
    title: 'AI 없이는 메일 한 통도 못 쓰겠다면',
    summary: '기대는 건 잘못이 아니에요. 다만 지지대와 뿌리는 다르다는 것, 그 차이를 함께 생각해 봐요.',
    url: 'posts/lean-on.html'
  },
  {
    id: 'use-well', type: 'use', source: 'site', date: '2026-11-25', minutes: 5,
    title: '잘 쓰는 사람도 가끔은 불안하다',
    summary: '일은 빨라졌는데 마음은 더 바빠졌다면. AI를 잘 쓰는 사람이 지치지 않고 계속 잘 쓰는 법.',
    url: 'posts/use-well.html'
  }
];

window.POST_TYPES = {
  use:  { label: '활용하는 자', desc: '잘 쓰지만 가끔 불안한 당신' },
  lean: { label: '의존하는 자', desc: 'AI 없이는 막막한 당신' },
  fear: { label: '두려운 자',   desc: '아직 시작이 겁나는 당신' }
};

window.POST_ICONS = {
  use: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 29V14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M16 15c-7 0-11-4-11-10 7 0 11 4 11 10zM16 18c6 0 11-3 11-9-6 0-11 3-11 9z" fill="currentColor"/></svg>',
  lean: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M23 3v26" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55"/><path d="M12 29c-1-7 3-14 11-19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M15 17c-6 1-10-1-11-6 6-1 10 1 11 6z" fill="currentColor"/></svg>',
  fear: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 26h24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="16" cy="21" rx="5" ry="3.6" fill="currentColor"/><path d="M16 17.5c0-3 1.5-5 4-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>'
};
