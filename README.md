# 기대도 괜찮아 — 운영 안내

AI 앞에서 흔들리는 직장인을 위로하고 공감하는 블로그 웹사이트입니다.
서버 없이 HTML·CSS·JS 파일만으로 동작해요. `index.html`을 더블클릭하면 컴퓨터에서 바로 열립니다.

## 파일 구성

```
index.html          홈
about.html          소개 (블로그를 만든 이유, 운영자)
posts.html          글 목록 (갈래별 골라 보기)
self-check.html     자가진단 (질문 6개 → 결과와 추천 글)
posts/              글 한 편씩 (use-well / lean-on / afraid)
css/style.css       색, 글꼴, 여백 등 디자인 전체
js/main.js          공통 기능 + 네이버 블로그 주소 설정
js/posts-data.js    글 목록 데이터 (새 글은 여기에 등록)
js/posts.js         글 카드 그리기, 필터
js/self-check.js    자가진단 질문과 결과 문구
images/logo.svg     로고 겸 브라우저 탭 아이콘
```

## 1. 네이버 블로그 연결하기

`js/main.js` 맨 위의 한 줄만 바꾸면 모든 페이지의 "네이버 블로그" 버튼이 연결돼요.

```js
const NAVER_URL = 'https://blog.naver.com/내아이디';
```

주소를 넣기 전까지 버튼에는 "(준비 중)"이 표시돼요.

## 2. 새 글 쓰기 (이 사이트에)

1. `posts/` 폴더에서 아무 글이나 복사해 새 이름으로 저장해요. 예: `posts/my-new-post.html`
2. 파일 안에서 바꿀 곳
   - `<title>`과 `<meta name="description">`
   - 갈래 표시: `t-use`(활용) / `t-lean`(의존) / `t-fear`(두려움)와 그 글자
   - 제목(`<h1>`), 날짜
   - 본문 (`<div class="narrow prose">` 안쪽)
   - 하단 `data-current="..."`를 새 글 이름(`my-new-post`)으로
3. `js/posts-data.js`의 목록 맨 위에 한 덩어리를 추가해요.

```js
{ id: 'my-new-post', type: 'lean', source: 'site', date: '2026-12-10', minutes: 5,
  title: '새 글 제목', summary: '한두 줄 요약', url: 'posts/my-new-post.html' },
```

## 3. 네이버에 쓴 글을 목록에 보여 주기

`js/posts-data.js`에 이렇게 추가하면 카드에 "네이버에서 읽기 ↗"가 붙고, 누르면 네이버 원문이 새 창으로 열려요.

```js
{ id: 'naver-1', type: 'fear', source: 'naver', date: '2026-12-05', minutes: 4,
  title: '네이버 글 제목', summary: '한두 줄 요약',
  url: 'https://blog.naver.com/내아이디/글번호' },
```

## 4. 운영자 소개 바꾸기

`about.html`의 "운영자" 부분 문구가 예시예요. 이름(닉네임), 소개 글로 바꾸고, 아래 "예시 문구예요" 안내 줄은 지워 주세요.
사진을 쓰려면 `images/` 폴더에 넣고 `<img src="images/logo.svg" ...>`의 파일 이름을 바꾸면 돼요.

## 5. 인터넷에 올리기 (무료)

- **Netlify:** netlify.com 가입 → "Add new site → Deploy manually" → 이 폴더를 통째로 끌어다 놓으면 끝.
- **GitHub Pages:** 저장소를 만들고 파일을 올린 뒤 Settings → Pages에서 main 브랜치를 선택.

올린 뒤에는 네이버 블로그 프로필이나 공지 글에 사이트 주소를 걸어 두면 양쪽이 서로 연결돼요.

## 참고

- 글꼴은 Pretendard를 쓰고, 불러오지 못할 때는 Noto Sans KR → 기기 기본 글꼴 순으로 대신 보여요.
- 카카오톡·SNS 공유 미리보기 이미지가 필요하면 1200×630 크기 이미지를 `images/og-image.png`로 넣고 각 페이지 `<head>`에 `<meta property="og:image" content="사이트주소/images/og-image.png">`를 추가하세요.
