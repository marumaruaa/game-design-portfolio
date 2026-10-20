# 조정훈 — Game Design Portfolio

React + TypeScript + Vite + Tailwind CSS + React Router로 제작한 정적 포트폴리오입니다. OPERATION 1이 대표작이며 OPERATION 2는 개발 중으로 표시됩니다. 자료가 없는 영역은 독립 제작한 CSS 추상 그래픽으로 표시합니다. 실제 게임 스크린샷이 아닙니다.

## 1. 실행하기

1. Node.js 22 LTS 이상을 설치합니다(22.12 이상 권장).
2. 이 폴더를 VS Code로 열고 상단 메뉴 `터미널 → 새 터미널`을 선택합니다.
3. 최초 한 번 `npm install -g pnpm@11.25.0`을 실행합니다.
4. `pnpm install`로 라이브러리를 설치합니다.
5. `pnpm dev`를 실행합니다.
6. 터미널에 표시되는 `http://127.0.0.1:5173`을 엽니다. 종료는 터미널에서 Ctrl+C입니다.

배포용 파일 만들기: `pnpm build`. 완성된 파일은 `dist`에 생깁니다. 빌드 결과 확인: `pnpm preview`. HTML 파일을 더블클릭해서 실행하지 마세요. 서버 주소로 열어야 합니다.

이 작업 환경에 설치된 Node만으로도 다음 명령을 실행할 수 있습니다.
```powershell
node node_modules/vite/bin/vite.js --host 127.0.0.1
node node_modules/typescript/bin/tsc -b
node node_modules/vite/bin/vite.js build
```

## 2. 파일 안내

| 파일 | 수정 내용 |
| --- | --- |
| `src/data/profile.ts` | 이름, 자기소개, 학교, 기술, 연락처 |
| `src/data/projects.ts` | 프로젝트 목록, 설명, 이미지, 영상, 역할, 순서 |
| `src/data/caseStudies.ts` | 문제 해결 사례, 개선 전후 이미지 |
| `src/data/site.ts` | 사이트 제목, 소개, 배경 미디어, 빈 항목 표시 |
| `src/styles/index.css` | 색상, 폰트, 여백, 반응형, 인쇄 스타일 |
| `public/images` | 사진, 스크린샷, GIF |
| `public/videos` | MP4 영상 |
| `public/documents` | PDF 이력서·포트폴리오 |

문자열은 `'내용'` 형식입니다. 글 안의 작은따옴표는 `\'`로 입력하거나 바깥을 큰따옴표로 바꾸세요. 여러 줄은 백틱으로 감싸세요. 각 항목 뒤 쉼표와 중괄호는 유지합니다. 저장하면 개발 서버에 바로 반영됩니다. 오류가 생기면 터미널 메시지의 파일과 줄 번호를 확인하세요.

## 3. 메인 문구와 자기소개

`profile.ts`에서 `introduction`은 첫 화면의 짧은 문구, `description`은 소개 본문, `about`은 About의 별도 자기소개입니다. `about`을 비우면 기본 소개를 사용합니다. `skills`는 `['Unreal Engine', '추가할 프로그램']`처럼 입력합니다. 기술 숙련도나 경력은 실제 내용만 작성하세요.

`photo: 'images/profile.webp'`로 프로필 사진을 추가할 수 있습니다. `interests`, `experience`, `strengths`, `lessons`도 채우면 About에 표시됩니다.

## 4. OPERATION 1 스크린샷

1. `public/images/operation-1` 폴더를 만들고 `cover.webp`, `shot-01.webp` 등을 넣습니다.
2. `projects.ts`의 OPERATION 1 객체에서 `cover` 예시 앞의 `//`를 제거합니다.
3. `gallery: []`를 다음처럼 바꿉니다.

```ts
gallery: [
  { type: 'image', src: 'images/operation-1/shot-01.webp', alt: '두 플레이어의 협동 전투 화면', caption: '전투 장면' },
  { type: 'image', src: 'images/operation-1/shot-02.gif', alt: 'UI 작동 과정' },
],
```

`src`에는 `public/`을 쓰지 않습니다. 파일명은 영문 소문자와 하이픈을 권장합니다. `alt`에는 이미지 설명을 적어 주세요. 이미지 클릭으로 확대, 이전/다음 버튼 또는 키보드 좌우 방향키로 이동, ESC로 닫습니다. 모달은 키보드 초점을 내부에 유지하고 닫으면 원래 버튼으로 돌아갑니다.

권장: 표지 1600×900 이상, WebP/JPG, 장당 500KB 내외. 다른 사람의 게임 이미지를 본인 프로젝트 화면으로 사용하지 마세요.

## 5. MP4와 YouTube 영상

`public/videos/play.mp4`를 넣고 gallery에 다음 항목을 추가합니다.
```ts
{ type: 'video', src: 'videos/play.mp4', alt: 'OPERATION 1 플레이 영상', poster: 'images/operation-1/cover.webp' },
{ type: 'youtube', src: 'https://www.youtube.com/watch?v=영상ID', alt: '게임 소개 영상' },
```

YouTube는 실제 영상 주소 또는 11자리 ID를 입력하세요. 임베드가 허용된 공개/일부 공개 영상이어야 합니다. 외부 영상의 공개·임베드 설정에 따라 재생되지 않을 수 있습니다. MP4는 H.264/AAC를 권장합니다. 큰 파일은 YouTube에 올려 연결하면 저장소 용량을 줄일 수 있습니다.

메인 배경은 `site.ts`의 `heroMedia`에 이미지 또는 video 객체를 지정하세요. 영상 배경은 음소거·반복 재생됩니다. 자료가 없으면 기본 추상 그래픽이 표시됩니다.

## 6. 다른 게임 추가·삭제·순서 변경

`projects.ts`의 `projects` 배열에서 OPERATION 2 객체 전체를 복사하여 배열 안에 붙여 넣습니다. `slug`, `title`, 설명, 상태, 미디어 등을 바꿉니다. 예를 들어 `slug: 'my-puzzle'`이면 상세 주소는 `/#/projects/my-puzzle`입니다. `slug`는 서로 달라야 합니다.

- `featured: true`는 대표 프로젝트 하나에만 지정합니다.
- 배열에서 객체 위치를 위아래로 옮기면 카드 순서가 바뀝니다.
- `visible: false`이면 카드와 상세 접근을 모두 숨깁니다.
- 삭제할 때 해당 객체 전체를 제거합니다.
- 일반 프로젝트의 빈 상세 항목은 자동으로 숨깁니다.
- 카드 수가 늘어나면 데스크톱 2~3열, 모바일 1열로 자동 배치됩니다.

## 7. 상세 설명과 담당 역할

프로젝트 객체의 `period`, `team`, `role`, `platform`, `engine`을 채우면 기본 정보에 표시됩니다. 빈 값은 숨깁니다.

`sections` 배열에서 각 `text`를 수정하세요. `items: ['첫 항목', '두 번째 항목']`은 목록입니다. 섹션에 `media`를 넣으면 이미지/영상이 함께 표시됩니다. `visible:false`는 해당 섹션을 숨깁니다. OPERATION 1은 `featuredSections`를 수정합니다.

`teamContributions`에는 팀 전체 업무, `myContributions`에는 직접 수행한 업무만 적습니다. 두 열로 명확하게 구분됩니다. `site.ts`의 `showPlaceholders:false`로 대표작의 빈 섹션을 숨길 수 있습니다.

## 8. 기획 사례와 전후 비교

`caseStudies.ts`의 예시 객체를 복사하고 `visible:true`, `projectSlug:'operation-1'`, 고유 `id`를 설정합니다. 7개 `steps`의 `text`를 채웁니다. `media`를 지정하면 설명과 이미지를 나란히 표시합니다. `before`, `after`에 같은 크기·시점의 image 객체를 지정하면 비교 슬라이더가 나타납니다. 키보드 방향키로도 슬라이더를 조절할 수 있습니다.

실제 수치, 결과, 기여도를 확인한 후 작성하세요. 예시 사례는 기본적으로 숨겨져 있으며 가상의 성과를 표시하지 않습니다.

## 9. Steam·GitHub·연락처·PDF 연결

`projects.ts`의 `steam`에 `https://store.steampowered.com/app/...` 주소를 입력하면 메인/상세/Contact에 연결됩니다. `profile.ts`의 `email`, `github`을 채우면 연락 버튼이 표시됩니다. `otherLinks`는 `[{label:'외부 포트폴리오',url:'https://...'}]`로 추가합니다. 빈 URL은 표시하지 않습니다.

이력서를 `public/documents/resume.pdf`에 넣고 `resume:'documents/resume.pdf'`를 입력하세요. 다운로드 버튼이 생깁니다.

## 10. 색상·글씨 수정

`src/styles/index.css`의 `:root`에서 `--accent`는 포인트, `--muted`는 보조 글씨, `--line`은 구분선, `background`는 배경입니다. `@theme`의 `--color-accent`도 같은 색으로 맞추세요. `font-family`는 본문 폰트입니다. 현재 외부 폰트를 다운로드하지 않는 시스템 폰트 구성입니다. `public/fonts`에 사용권이 있는 웹폰트를 넣고 `@font-face`로 등록할 수 있습니다.

## 11. GitHub Pages 배포

1. GitHub에서 새 저장소를 생성합니다. 사이트 파일과 이미지는 공개 저장소에서 공개된다는 점을 고려하세요.
2. GitHub Desktop에서 이 폴더를 저장소로 추가하고 커밋 후 Publish repository 합니다. `node_modules`와 `dist`는 업로드하지 않습니다.
3. 기본 브랜치를 `main`으로 설정합니다. 다른 브랜치를 쓰면 `.github/workflows/deploy.yml`의 `branches`를 변경합니다.
4. 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 선택합니다.
5. 파일을 커밋·푸시하면 포함된 워크플로가 빌드하여 배포합니다. Actions 탭에서 완료 여부를 확인합니다.
6. Pages에 표시된 주소로 접속합니다.

HashRouter를 사용하므로 `https://사용자.github.io/저장소/#/projects/operation-1`을 직접 열거나 새로고침해도 정적 호스팅의 404 문제가 생기지 않습니다. `vite.config.ts`의 `base:'./'`로 저장소 하위 경로의 이미지도 지원합니다. 없는 `/#/경로`는 자체 404 화면으로 이동합니다. 해시를 뺀 `/projects/...`는 지원하지 않습니다.

## 12. Vercel 배포

1. GitHub에 코드를 올립니다.
2. Vercel에서 Add New → Project → 해당 저장소를 Import 합니다.
3. Framework Preset은 Vite, Build Command는 `pnpm build`, Output Directory는 `dist`입니다.
4. Node.js 22를 선택하고 Deploy 합니다. 별도 환경 변수는 필요하지 않습니다.
5. 이후 GitHub에 푸시할 때 자동으로 재배포됩니다. 상세 주소는 GitHub Pages와 동일하게 `/#/projects/...`를 사용합니다.

실제 계정 연결, 저장소 생성 및 원격 배포는 이번 작업에서 수행하지 않았습니다.

## 13. SEO와 공유 미리보기

`site.ts`에서 `title`, `description`, `url`, `ogImage`를 수정하세요. `index.html`의 title·description·og 태그도 같은 내용으로 수정합니다. 공유 봇은 JavaScript를 실행하지 않을 수 있으므로 HTML의 메타데이터가 중요합니다. 기본 OG SVG는 레이아웃용입니다. 실제 공유 호환성을 위해 1200×630 PNG/JPG를 `public/images`에 추가하고 `og:image`에 배포 후 전체 HTTPS 주소를 입력하세요.

HashRouter의 해시 부분은 서버에 전달되지 않으므로 **프로젝트별 독립 검색 인덱싱과 프로젝트별 OG 카드는 제한**됩니다. 브라우저 내 제목/설명은 프로젝트별로 바뀌지만 공유 봇은 공통 사이트 메타데이터를 사용합니다. 프로젝트별 SEO가 필요하면 후속 작업으로 정적 사전 렌더링/다중 HTML 배포가 필요합니다.

## 14. 접근성·관리

모바일 메뉴, 본문 건너뛰기, 키보드 초점 표시, native dialog, alt 설명, 애니메이션 감소 설정, 인쇄용 CSS를 포함했습니다. 외부 링크는 새 탭으로 열립니다. 실제 자료가 준비되면 기획 의도·역할·결과를 먼저 채우고 `showPlaceholders:false`로 제출용 화면을 정리하세요.

레퍼런스 `https://cnozv.github.io/`는 브라우저에서 모바일 화면을 직접 확인했습니다. 큰 직무 타이포그래피, 이미지 중심 프로젝트 카드, 다크 섹션 구성과 정보 흐름을 참고했습니다. 레퍼런스의 코드·이미지·문구를 복사하지 않았습니다. 레퍼런스 데스크톱 및 상세 화면의 전체 동작은 별도로 검증하지 않았습니다.

## 15. 검증 결과 (2026-10-19)

- TypeScript 검사와 Vite 프로덕션 빌드 성공. 최종 결과는 `dist` 폴더에 있습니다.
- 개발 서버 실행 및 HTTP 200 응답 확인.
- 실제 브라우저에서 메인, OPERATION 1/2 상세, 상세 새로고침, 브라우저 뒤로 가기, 404 확인.
- 섹션 내비게이션, 일반 프로젝트 빈 항목 숨김, 빈 외부 링크 숨김 확인.
- 자체 제작 그래픽을 사용한 갤러리 확대, 오른쪽 방향키 이동, ESC 닫기, 원래 버튼으로 초점 복귀 확인.
- 비교 슬라이더를 50→70으로 변경하여 실제 clip-path 변화 확인.
- 390px iframe 화면에서 모바일 메뉴 열기, About 이동 및 자동 닫힘 확인.
- 개발 전용 `/checks/qa.html`에서 갤러리·비교·모바일 화면을 재검증할 수 있습니다. 이 페이지는 프로덕션 `dist`에 포함되지 않습니다.
- 메인 화면 캡처: `docs/home-preview.png`.

미검증: 실제 MP4/YouTube 재생(원본 미제공), 실제 Steam·연락처 연결(주소 미제공), 실제 원격 배포, 실물 모바일 기기, 인쇄 출력 및 공유 서비스의 OG 표시. 관련 기능과 설정은 구현했지만 최종 자료를 넣은 뒤 확인해야 합니다. 테스트용 서버는 검증 후 종료했으므로 `pnpm dev`로 다시 실행하세요.

## Steam 시네마틱 연결
OPERATION 1 상세 상단은 projects.ts의 trailer에 지정된 Steam 공식 HLS 영상을 재생합니다. 자동 재생 없이 재생 버튼으로 시작하며, 전체 화면과 음량 조절을 지원합니다. Steam URL은 steam 필드에 있으며 메인·상세·Contact에 반영됩니다. Steam에서 영상을 교체하여 기존 주소가 바뀌면 trailer.src와 poster를 갱신하세요. 로컬 브라우저에서 약 2분 56초 영상의 실제 재생 진행을 확인했습니다. 재생 실패 시 Steam 이동 링크가 유지됩니다.

## 이전 게임 프로젝트 갤러리

`src/data/projects.ts`의 `projects` 배열 안에 다음 항목을 추가하세요. 예시의 내용은 실제 자료로 바꾸세요.

```ts
createProject({
  title: '게임 제목',
  year: '2024',
  genre: '퍼즐',
  description: '게임을 소개하는 한 문장',
  thumbnail: 'images/my-game/cover.webp',
  youtube: 'https://www.youtube.com/watch?v=실제영상ID',
  status: '개발 완료',
}),
```

- 사진 파일은 `public/images/my-game/cover.webp`에 넣고, 경로에는 `public/`을 제외합니다.
- `thumbnail: ''`이면 유효한 YouTube 주소의 기본 썸네일을 사용합니다.
- `youtube: ''`이면 재생 버튼 없이 일반 상세 페이지 카드로 표시합니다. 유효하지 않은 주소도 일반 카드로 표시합니다.
- watch, youtu.be, shorts, embed, live 주소를 지원합니다. 임베드 제한 영상은 ‘YouTube에서 보기’로 이동하세요.
- 제목에서 상세 URL의 slug를 자동 생성합니다. 제목이 겹칠 때는 `slug: '고유한-영문이름'`을 추가하세요.
- 배열 내 위치를 바꾸면 순서가 바뀌고, 객체를 제거하면 삭제됩니다. `visible:false`로 임시 비공개할 수 있습니다.
- 기존 OPERATION 2 객체에도 `thumbnail`과 `youtube`를 입력할 수 있습니다. 개발 중 상태는 유지됩니다.
- 모달은 닫기 버튼·ESC·바깥 배경 클릭으로 닫힙니다. 닫힐 때 iframe을 제거하여 영상도 정지합니다.
- `/checks/gallery.html`은 개발용 검증 화면이며 프로덕션 빌드에는 포함되지 않습니다.
