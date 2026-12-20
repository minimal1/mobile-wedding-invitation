# 프로젝트 스킬 출처

각 스킬은 원본을 그대로 복사했습니다. 라이선스 파일은 각 폴더 안에 있습니다. 사용 규칙은 루트의 [CLAUDE.md](../../CLAUDE.md)를 봅니다.

| 폴더 | 원본 | 버전 / 커밋 | 라이선스 | 바꾼 점 |
| --- | --- | --- | --- | --- |
| `frontend-design/` | [anthropics/skills](https://github.com/anthropics/skills) `skills/frontend-design` (Anthropic 공식) | `c82f95b` (2026-12-04) | Apache-2.0 (`LICENSE.txt`) | 없음 |
| `ui-ux-pro-max/` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) `.claude/skills/ui-ux-pro-max` | v2.15.0, `1be577a` (2026-12-20) | MIT (`LICENSE`, 저장소 루트에서 복사) | 스킬 자체 테스트 폴더 `scripts/tests/` 제외 |
| `design-taste-frontend/` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) 릴리스 v2.6.0의 `design-taste-frontend-2.6.0.zip` (작은 배포판) | v2.6.0, SHA-256 `9b7262eb…9e67c02` 일치 확인 | MIT (`LICENSE`) | 없음 |

## 고른 이유

- **Taste:** 저장소 전체(약 120MB)에는 옛 kit 자료와, Claude가 멈출 때마다 Node 스크립트를 자동 실행하는 Stop 훅이 들어 있습니다. 작성자가 새 프로젝트용으로 안내하는 작은 배포판(약 2MB, 훅 없음)을 넣었습니다.
- **UI UX Pro Max:** 원본 저장소에는 `banner-design`, `brand`, `slides` 등 다른 스킬도 함께 있지만, 요청한 `ui-ux-pro-max` 하나만 넣었습니다.

## 업데이트

원본에서 같은 경로를 다시 받아 폴더를 통째로 바꾸고, 위 표의 버전을 고칩니다. 스킬 안의 파일을 직접 수정하지 않습니다.
