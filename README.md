# 문학철 포트폴리오

풀스택 개발자 문학철의 포트폴리오 사이트입니다. 팀 프로젝트 **잼박스(JamBox)** 하나를 깊게 보여 줍니다.
React 19 + TypeScript + Vite로 만들었고, 스타일은 컴포넌트마다 일반 CSS 파일로 나눴습니다.

## 실행

```bash
npm install
npm run dev        # 개발 서버 (http://localhost:5173)
npm run typecheck  # 타입 검사
npm run build      # 타입 검사 후 배포용 빌드 → dist/
npm run preview    # 빌드 결과 미리 보기
```

## 폴더 구조

역할별로 폴더를 나눴고, 컴포넌트는 폴더 하나에 `이름.tsx` + `이름.css` + `index.ts`를 함께 둡니다.
`@/`는 `src/`를 가리킵니다(`vite.config.ts`·`tsconfig.json`).

```
src/
├─ main.tsx                 # 진입점 — 전역 스타일을 불러오고 App을 그린다
├─ App.tsx                  # 섹션 순서
├─ data/                    # 화면에 들어가는 글·숫자·링크 (내용 수정은 여기만)
│  ├─ types.ts              #   공용 타입(Shot, TraceFeature 등)
│  ├─ profile.ts            #   이름·이메일·GitHub·외부 링크·상단 메뉴
│  ├─ hero.ts               #   첫 화면
│  ├─ project.ts            #   프로젝트 개요·팀·숫자
│  ├─ trace.ts              #   기능 흐름(화면 → 공용 규칙 → API → 데이터)
│  ├─ screens.ts            #   그 밖의 화면
│  ├─ design.ts             #   설계 그림·설계 결정·코드 발췌
│  ├─ troubles.ts           #   문제 해결 기록
│  ├─ history.ts            #   릴리스·협업·남은 과제
│  └─ skills.ts             #   기술
├─ sections/                # 페이지 섹션 (위에서 아래 순서)
│  ├─ Hero/ · Project/ · Trace/ · Screens/ · Design/
│  └─ Troubles/ · History/ · Skills/ · Contact/
├─ components/
│  ├─ layout/               # 페이지 틀: Header(현재 섹션 표시·모바일 메뉴), Footer
│  └─ ui/                   # 공용 UI: Section(섹션 틀), Tabs(키보드 지원 탭), Zoom(크게 보기 <dialog>), CodeBlock, Icon
├─ hooks/                   # useActiveSection(현재 섹션), useInView(처음 보일 때 한 번)
├─ utils/                   # text.tsx — 파일 경로를 '/' 뒤에서만 줄바꿈
├─ styles/                  # index.css(진입) → tokens.css(색·글꼴·크기) · base.css(리셋·접근성) · utilities.css(버튼·마커 등)
└─ assets/                  # 잼박스 화면 캡처(screens/)·설계 그림(diagrams/)
```

## 내용 고치기

- **연락처**: `src/data/profile.ts`의 `profile.email`, `profile.github`
- **숫자**: `src/data/project.ts`. 모두 잼박스 저장소에서 확인한 실제 값입니다(2026-12-08 기준). 저장소에서 다시 세려면:
  ```bash
  git log --author=MoonHakCheol --no-merges --oneline | wc -l   # 내 커밋(병합 제외)
  gh pr list -R MoonHakCheol/Neuromin-Jambox --state merged --limit 200 --json number --jq length
  gh release list -R MoonHakCheol/Neuromin-Jambox --limit 100 | wc -l
  ```
- **측정하지 않은 성능 수치는 넣지 않습니다.** 면접에서 근거를 물었을 때 저장소로 보여 줄 수 있는 값만 씁니다.
- 화면 캡처를 바꿀 때는 `src/assets/screens/`의 파일을 같은 이름으로 덮어쓰고, 크기가 바뀌었으면 데이터 파일의 `width`·`height`도 고칩니다(레이아웃 흔들림 방지).

## 디자인 메모

- 색: 차가운 회색 바탕(`--paper`) + 남색 잉크(`--ink`) + 잼박스 지도 마커의 노랑 한 가지(`--pin*`). 노랑은 글자색으로 쓰지 않습니다(대비 부족).
- 글꼴: 잼박스 서비스와 같은 Pretendard 하나. 코드에만 JetBrains Mono(합자 끔).
- 번호 마커(`.pin`)는 순서가 있는 내용(기능 흐름 단계)에만 씁니다.
- 움직임은 기능 흐름의 경로 그리기 하나뿐이고, 운영체제의 '움직임 줄이기' 설정을 따릅니다.

## 배포

`npm run build` 후 생성되는 `dist/` 폴더를 정적 호스팅(GitHub Pages, Netlify, Vercel 등)에 올리면 됩니다.
`base: './'`(상대 경로)로 빌드하므로 GitHub Pages의 하위 경로(`/저장소이름/`)에서도 설정 변경 없이 동작합니다.
