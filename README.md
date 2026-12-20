# 모바일 청첩장

[mobile-wedding-card-skill](https://github.com/unoShin/mobile-wedding-card-skill) 의 섹션 구성을
React 19 + Vite 8 + TypeScript 7 + FSD 로 다시 만든 정적 사이트입니다. 백엔드 없이 GitHub Pages 로 배포합니다.
화면은 '봄날 대례청'이라는 밝고 무난한 디자인입니다: 흰 바탕 한 장 위에 구역을 가운데 정렬로 이어 붙이고(구역마다 띠색을 바꾸지 않음), 전통 혼례의 청홍(청실홍실)을 포인트로 씁니다(홍은 날짜·아이콘, 청은 신랑 측 표시). 글꼴은 Pretendard 하나, 장식은 줄이고 여백을 넉넉히 둡니다. 휴대폰이 다크 모드여도 밝게 보입니다.

| 주소 | 내용 |
| --- | --- |
| `#/` | 청첩장: 표지 사진 → 인사말/혼주 → 예식 일시(달력)·남은 날 → 갤러리(세 줄 격자, 크게 보기) → 오시는 길(선 약도·지도 앱) → 식순(전통혼례 홀기) → 계좌 → 공유, 배경음악·꽃잎(선택) |

참고 레포의 RSVP·방명록은 백엔드가 필요해서 넣지 않았습니다.

## 정보 바꾸기
- 모든 정보: `src/entities/wedding/config/wedding-config.ts` (현재 플레이스홀더)
  - `theme`: `'spring'`(기본, 흰 바탕 + 청홍) `| 'warm'`(예전 오프화이트 + 황토빛 주황) `| 'rose' | 'classic' | 'modern'` (구성은 같고 색만 바뀜)
  - `greetingTitle` / `greetingSub` / `greeting`: 인사말 구역의 큰 제목 / 보조 문구 / 본문
  - `ceremony`: 식순 (단계 이름과 한 줄 설명, 비우면 식순 구역 숨김)
  - `venue.routeMap`: 오시는 길 선 약도의 양쪽 역과 소요 시간 (비우면 약도 숨김)
  - `bgm`: `public/` 에 mp3 를 넣고 `'./bgm.mp3'` 처럼 입력 (비우면 버튼 숨김)
  - `kakaoAppKey`: 카카오 JavaScript 키 (비우면 카카오 버튼 숨김)
- 카카오톡 미리보기 제목/설명: `index.html` 의 `<title>`, `og:*` / 이미지: `public/og.png` (1200×630)
  - `og:image`, `og:url` 은 배포 주소(https://minimal1.github.io/mobile-wedding-invitation/) 기준 전체 주소로 적어야 미리보기에 뜹니다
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

## 구조 (FSD)
```
src/
  app/        라우터(해시), 전역 스타일
  pages/      invitation(청첩장, 섹션 컴포넌트 포함)
  widgets/    account-list (두 페이지 공용 계좌 아코디언)
  features/   share-invitation (공유하기/링크 복사/카카오톡)
  entities/   wedding (정보·날짜 포맷), photo (사진 목록·이미지)
  shared/     ui(Section: 머리말·제목·보조 문구 위계, Toaster, Petals), lib(복사, 토스트, 타이머), config(경로)
```
한 페이지에서만 쓰는 섹션은 FSD 2.1 권장(pages first)대로 페이지 안에 둡니다.
