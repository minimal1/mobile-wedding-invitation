# CLAUDE.md

모바일 청첩장 (React 19 + Vite + TypeScript + FSD, GitHub Pages 정적 배포). 구조와 명령어는 [README.md](README.md)를 따릅니다.

## 디자인 스킬: UI 작업에는 항상 세 스킬을 함께 씁니다

화면에 보이는 것, 움직이는 것, 누르는 것을 바꾸는 작업(섹션 추가·수정, 색·글꼴·여백, 레이아웃, 애니메이션, 사진 배치, 공유 미리보기, 디자인 리뷰)을 시작하기 전에 아래 세 프로젝트 스킬을 **모두** 불러와 따릅니다. 데이터·설정 값만 바꾸는 작업(`wedding-config.ts` 정보 수정, 사진 동기화 스크립트 등)은 예외입니다.

| 순서 | 스킬 | 위치 | 이 레포에서 맡는 일 |
| --- | --- | --- | --- |
| 1 | `frontend-design` | `.claude/skills/frontend-design/` | 방향 잡기. 주제(결혼식, 하객, 휴대폰에서 링크로 여는 초대장)에 뿌리를 둔 의도적인 색·글꼴·구성 결정 |
| 2 | `design-taste-frontend` (Taste Skill) | `.claude/skills/design-taste-frontend/` | 연출과 마감. 템플릿처럼 보이는 요소(배지, 카드 세 개, 장식선, 대문자 라벨 등) 걷어내기, 문구는 쉬운 말로, 휴대폰 폭 다시 구성 |
| 3 | `ui-ux-pro-max` | `.claude/skills/ui-ux-pro-max/` | 품질 검사. 접근성(대비 4.5:1, 대체 텍스트), 터치 영역 44px, 성능(이미지 용량, 레이아웃 흔들림), 애니메이션과 줄인 모션 설정, 납품 전 체크리스트(`references/pro-rules.md`) |

세 스킬이 서로 다르게 말할 때는 이렇게 정합니다.

1. **사용자의 지시와 이 레포의 기존 정체성이 먼저입니다.** 현재 디자인 '종이 질감 클래식'(사용자가 인기 청첩장 스타일 중 직접 고름: 결이 보이는 밝은 종이 #f7f6f3, 가운데 정렬, 구역마다 작은 영문 소제목 Cormorant Garamond + 명조 제목 Gowun Batang + Pretendard 본문, 글자 크기 차이는 작게 본문 16·제목 20, 구역 사이 넓게, 먹색 글씨 #333131, 연지빛 #9c5560·#f6d9d3 은 일요일·식 날·순서 번호에만, 흰 바탕+옅은 테두리 버튼, 자동 다크 모드 없음)은 사용자가 바꾸자고 할 때만 바꿉니다. 스킬이 새 팔레트나 글꼴을 제안해도 기존 토큰(`src/app/styles`, `theme`) 안에서 풀어냅니다.
   - 이 디자인의 영문 소제목(INVITATION, GALLERY 등)은 사용자가 고른 스타일의 일부라서 Taste·frontend-design 의 '머리말 금지'보다 우선합니다.
2. **접근성·터치·성능 규칙(ui-ux-pro-max 1~3순위)은 미감보다 우선합니다.** 하객 대부분이 휴대폰으로, 어르신도 봅니다. 글씨를 흐리게 하거나 작게 만드는 선택은 피합니다.
3. 방향은 frontend-design, 구체적인 연출과 금지 목록은 Taste, 최종 점검은 ui-ux-pro-max 순서로 봅니다.

### 이 레포에 맞춘 주의점

- **섹션 수:** Taste의 "전체 웹사이트는 최소 8개 섹션" 규칙은 적용하지 않습니다. 청첩장 섹션 구성은 README의 순서를 따르고, 사용자가 요청할 때만 섹션을 더하거나 뺍니다.
- **개인정보:** 신랑·신부·혼주 이름, 연락처, 계좌, 예식장 주소를 스킬의 검색 질의나 스크립트 인자에 넣지 않습니다. "Korean wedding invitation mobile" 처럼 일반적인 말로만 찾습니다.
- **보조 스크립트는 선택입니다.** ui-ux-pro-max의 `scripts/search.py`(Python 3, 외부 패키지 없음)와 Taste의 `scripts/*.mjs`(Node 22+, 브라우저 점검은 Chrome/Edge 필요)는 돌릴 수 있을 때만 씁니다. 못 돌리면 각 스킬의 `references/` 문서를 읽고 따릅니다. 이 스크립트들을 위해 무엇도 설치하지 않습니다.
- **결과물 파일:** ui-ux-pro-max의 `--persist`, Taste 스크립트가 만드는 `.taste-skill/` 같은 산출물은 사용자가 원할 때만 레포에 남깁니다. 남기지 않을 때는 레포 밖 임시 폴더를 출력 위치로 씁니다.
- **스킬 파일은 수정하지 않습니다.** 원본 출처와 버전은 [.claude/skills/SOURCES.md](.claude/skills/SOURCES.md)에 있습니다. 업데이트할 때는 원본에서 다시 가져오고 그 파일을 고칩니다.

## 작업을 마치기 전에

```bash
npm test
npm run lint:fsd
npm run build
```

세 명령이 모두 통과해야 하고, UI를 바꿨다면 ui-ux-pro-max의 납품 전 체크리스트를 390px 폭 기준으로 한 번 훑습니다.
