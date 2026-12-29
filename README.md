# ryu9634.github.io

개인 포트폴리오 사이트입니다. → **https://ryu9634.github.io**

빌드 도구 없는 정적 사이트입니다. HTML/CSS/JS 파일을 직접 수정하고 `main`에 푸시하면 됩니다.

## 구성

```
index.html            전체 내용 (슬라이드 18장: Cover / About / Career / 프로젝트 12건 / Stacks / Profile)
common.js             경력 연수 계산 + 페이지 번호 + 키보드로 한 장씩 넘기기
style.css             스타일
portfolio.html        구버전 상세 페이지 → index.html#career 로 리다이렉트
profile.jpg           프로필 사진
og-image.png / .svg   링크 공유 시 표시되는 미리보기 이미지
Develope_skill_icon/  Tech Stacks 슬라이드에서 쓰는 기술 아이콘 모음
```

## 화면 구조

PPT 처럼 **화면 한 장이 슬라이드 한 장**입니다. 클릭해야 열리는 팝업이나 접힌 영역은 없고, 모든 내용이 `index.html`에 그대로 적혀 있습니다.

- 데스크톱: 스크롤, 방향키, PageUp/PageDown, Space, 오른쪽 가장자리 버튼으로 한 장씩 넘어갑니다.
- 글자 크기가 화면 크기에 비례해서(`style.css`의 `html { font-size }`) 모니터가 달라도 같은 구도로 한 화면에 들어옵니다. 그래서 치수는 `px` 대신 `rem`으로 씁니다.
- 폭 900px 이하(모바일)에서는 슬라이드 대신 위에서 아래로 읽는 일반 문서로 바뀝니다.
- 브라우저 인쇄(PDF로 저장)를 하면 슬라이드 한 장이 한 쪽으로 나옵니다.

## 콘텐츠 수정 가이드

### 프로젝트 추가·수정

`index.html`만 고치면 됩니다.

1. 기존 `<section class="slide slide-project" id="p-...">` 하나를 복사해 내용을 바꿉니다. 왼쪽 `.p-side`가 제목·기간·기술, 오른쪽 `.p-main` 안의 `<article class="blk">`가 섹션 하나입니다.
2. Career 슬라이드(`#career`)의 목차 `.toc`에 `<a href="#p-...">` 항목을 추가합니다. 오른쪽 숫자(`<i>`)는 그 프로젝트가 있는 슬라이드 번호이므로, 중간에 슬라이드를 넣으면 뒤쪽 번호도 함께 고칩니다.

내용이 한 화면을 넘치면 슬라이드를 두 장으로 나누거나(담소 매칭 시스템 참고) `.p-main`에 `dense` 클래스를 붙여 글자를 조입니다. 반대로 내용이 적으면 `roomy` 클래스로 글자를 키웁니다.

### 경력 연수 — 직접 고치지 마세요

`class="js-career"`가 붙은 곳(표지, Profile)은 **매 방문 시 자동 계산**됩니다. HTML에 적힌 텍스트는 JS가 실패했을 때만 보이는 폴백입니다.

```html
<span class="js-career" data-career-start="2022-04">…</span>
```

바꿔야 할 값은 텍스트가 아니라 `data-career-start`(YYYY-MM)입니다. 시작한 달을 1개월째로 세므로 이력서 표기와 동일하게 나옵니다.

### 타임라인 / 기술 스택

- **Profile 이력** — `index.html`의 `.timeline`. 시간순으로 정렬합니다.
- **Tech Stacks** — `index.html`의 `.skills-grid`. 아이콘은 `Develope_skill_icon/`에 있는 파일명을 그대로 참조하고, 아이콘이 없는 기술은 텍스트만 넣으면 됩니다.

## 배포

`main` 브랜치에 푸시하면 `.github/workflows/jekyll-gh-pages.yml`이 GitHub Pages로 자동 배포합니다. 보통 1분 내외 걸리고, 반영 후에도 브라우저 캐시가 남아 있으면 강력 새로고침(Ctrl+F5)이 필요할 수 있습니다.

## 로컬 확인

```bash
python3 -m http.server 8000
```

`file://`로 직접 열면 일부 브라우저에서 로컬 리소스가 차단되므로 위처럼 서버로 띄우는 편이 확실합니다.

## 알아두면 좋은 것

- 외부 폰트(Google Fonts) 외에 의존성이 없습니다. 폰트 로딩이 막힌 환경에서도 시스템 폰트로 정상 동작합니다.
- 화면에 노출하지 않지만 남겨둘 정보(예: 정확한 자격 취득일)는 HTML 주석으로 적어두고 있습니다.
