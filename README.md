# 모바일 청첩장

[mobile-wedding-card-skill](https://github.com/unoShin/mobile-wedding-card-skill) 의 섹션 구성을
React 19 + Vite 8 + TypeScript 7 + FSD 로 다시 만든 정적 사이트입니다. 백엔드 없이 GitHub Pages 로 배포합니다.
화면은 인기 모바일 청첩장의 '종이 질감 클래식' 스타일입니다: 결이 보이는 밝은 종이 바탕(#f7f6f3)에 가운데 정렬, 구역마다 작은 한글 소제목(모시는 글, 사진첩 등)과 명조 제목(고운바탕), 본문은 Pretendard입니다. 화면 글에는 영어를 쓰지 않고, 외래어는 앱·버스·로비·내비게이션과 브랜드 이름만 둡니다. 글자 크기 차이는 작게(본문 16, 제목 20), 구역 사이는 넓게 두고, 색은 일요일·식 날·혼례 순서 번호에만 옅은 연지빛(#9c5560, #f6d9d3)을 씁니다. 휴대폰이 다크 모드여도 밝게 보입니다.

| 주소 | 내용 |
| --- | --- |
| `#/` | 청첩장: 표지 사진 → 시 한 대목(선택)·인사말/혼주 → 예식 일시(달력)·남은 시간 → 갤러리(화면 폭 사진 넘기기, 크게 보기) → 오시는 길(선 약도·지도 앱) → 식순(전통혼례 홀기) → 계좌 → 공유, 배경음악·꽃잎(선택) |

참고 레포의 RSVP·방명록은 백엔드가 필요해서 넣지 않았습니다.

## 정보 바꾸기
- 모든 정보: `src/entities/wedding/config/wedding-config.ts` (현재 플레이스홀더)
  - `theme`: `'paper'`(기본, 종이 질감 클래식) `| 'spring'`(흰 바탕 + 청홍) `| 'warm'`(예전 오프화이트 + 황토빛 주황) `| 'rose' | 'classic' | 'modern'` (구성은 같고 색만 바뀜)
  - `greetingTitle` / `greetingSub` / `greeting`: 인사말 첫 문장(앞부분) / 첫 문장(뒷부분) / 본문. 앞의 둘을 비우면 첫 문장 없이 본문부터 보입니다
  - `poem`: 인사말 위에 싣는 짧은 시. `lines` 에 한 줄씩 넣고, 연을 바꿀 때는 `''` 한 항목을 넣습니다. 비워 두면 시 자리가 숨겨지고, `author` 를 채우면 출처 줄이 붙습니다
  - `ceremony`: 식순 (단계 이름과 한 줄 설명, 비우면 식순 구역 숨김)
  - `venue.routeMap`: 오시는 길 선 약도의 양쪽 역과 소요 시간 (비우면 약도 숨김)
  - `bgm`: `public/` 에 mp3 를 넣고 `'./bgm.mp3'` 처럼 입력 (비우면 버튼 숨김)
  - `kakaoAppKey`: 카카오 JavaScript 키 (비우면 카카오 버튼 숨김)
- 카카오톡 미리보기 제목/설명: `index.html` 의 `<title>`, `og:*` / 이미지: `public/og.png` (1200×630)
  - `og:image`, `og:url` 은 배포 주소(https://minimal.is-an.ai/) 기준 전체 주소로 적어야 미리보기에 뜹니다
- 사진: `photos-original/` 에 원본을 넣고 `npm run photos` (대표 사진은 파일 이름을 `main` 으로 시작)
- 갤러리 사진은 구글 드라이브 '모청사진' 폴더에서 매일 자동으로 가져와요 (설정: [docs/drive-photo-sync.md](docs/drive-photo-sync.md)). 표지와 갤러리 순서는 그 폴더의 `order.json` 으로 정해요

## 명령어
```bash
npm install
npm run dev        # 개발 서버
npm test           # 빈 화면 방지 스모크 테스트 (참고 레포의 JSDOM 테스트)
npm run lint:fsd   # FSD 규칙 검사 (steiger)
npm run build
```

## 배포
`main` 에 push 하거나 매일 새벽 4시(한국시간)에 `.github/workflows/deploy.yml` 이 테스트·FSD 검사·드라이브 사진 가져오기·빌드 후 GitHub Pages 에 올립니다.
저장소 Settings → Pages → Source 를 **GitHub Actions** 로 한 번 설정해 주세요.
청첩장 주소는 https://minimal.is-an.ai/ 입니다. [is-an.ai](https://github.com/is-an-ai-org/is-an.ai) 의 `records/minimal.json` 이 `minimal1.github.io` 를 가리키고, 저장소 Settings → Pages → Custom domain 에 `minimal.is-an.ai` 를 넣어 연결합니다. 예전 주소(https://minimal1.github.io/mobile-wedding-invitation/)로 들어와도 새 주소로 넘어갑니다.

## 구조 (FSD)
```
src/
  app/        라우터(해시), 전역 스타일
  pages/      invitation(청첩장, 섹션 컴포넌트 포함)
  widgets/    account-list (두 페이지 공용 계좌 아코디언)
  features/   share-invitation (공유하기/청첩장 주소 복사/카카오톡)
  entities/   wedding (정보·날짜 포맷), photo (사진 목록·이미지)
  shared/     ui(Section: 머리말·제목·보조 문구 위계, Toaster, Petals), lib(복사, 토스트, 타이머), config(경로)
```
한 페이지에서만 쓰는 섹션은 FSD 2.1 권장(pages first)대로 페이지 안에 둡니다.

## 공유 미리보기 사진
- `public/og.png` (카카오톡·문자 공유 때 보이는 1200×630 사진)는 `npm run build` 때 `scripts/make-og-image.mjs` 가 새로 만듭니다.
- 종이색 바탕에 신랑 / 신부 이름·결혼합니다·일시·장소, 오른쪽에 표지 사진이 들어가며, 이름·날짜·장소는 `wedding-config.ts`, 사진은 드라이브에서 받은 표지를 씁니다.
- 이름이나 장소를 바꿔 새 글자가 생기면 `scripts/og/README.md` 대로 글꼴을 다시 만들어 주세요.
- 카카오톡은 미리보기를 한동안 저장해 두므로, 바뀐 사진이 바로 안 보이면 카카오 공유 디버거에서 주소의 캐시를 지워 주세요.
