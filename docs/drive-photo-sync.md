# 드라이브 사진 자동 반영 설정

구글 드라이브의 `철쑤네 > 청첩장 > 모청사진` 폴더에 사진을 올리면, 매일 새벽 4시(한국시간) 배포 때 청첩장 갤러리에 자동으로 들어가요.

- 폴더는 공개하지 않고, 이 청첩장 전용 "서비스 계정"에만 보기 권한을 줘요.
- 키 파일은 만들지 않아요. 배포할 때마다 GitHub 이 구글에서 잠깐 쓰는 읽기 전용 토큰을 받아요(워크로드 아이덴티티 제휴).
- 토큰은 이 저장소(`minimal1/mobile-wedding-invitation`)의 `main` 브랜치에서 돌아가는 배포만 받을 수 있어요.

처음 한 번만 아래 3단계를 하면 돼요. 컴퓨터가 편해요.

## 1. Cloud Shell 에 명령어 붙여 넣기 (5분)

1. https://console.cloud.google.com 에 드라이브를 쓰는 구글 계정으로 로그인해요.
2. 오른쪽 위 `>_` 모양 버튼(**Cloud Shell 활성화**)을 눌러요. 아래쪽에 검은 창이 열려요. 처음이면 "계속"/"승인"을 눌러요.
3. 아래 상자를 통째로 복사해 검은 창에 붙여 넣고 Enter 를 눌러요. 중간에 확인을 물으면 `y` 를 눌러요.

```bash
PROJECT_ID="wedding-photos-$RANDOM"
REPO_ID="1488679007"   # minimal1/mobile-wedding-invitation 저장소 번호
gcloud projects create "$PROJECT_ID" --name="wedding-photos" &&
gcloud config set project "$PROJECT_ID" &&
gcloud services enable drive.googleapis.com iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com &&
gcloud iam service-accounts create photos --display-name="청첩장 사진 읽기" &&
gcloud iam workload-identity-pools create github --location=global --display-name="GitHub" &&
gcloud iam workload-identity-pools providers create-oidc invitation \
  --location=global --workload-identity-pool=github --display-name="청첩장 저장소" \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository_id=assertion.repository_id,attribute.ref=assertion.ref" \
  --attribute-condition="assertion.repository_id=='${REPO_ID}' && assertion.ref=='refs/heads/main'" &&
PROJECT_NUMBER=$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)') &&
SA="photos@${PROJECT_ID}.iam.gserviceaccount.com" &&
gcloud iam service-accounts add-iam-policy-binding "$SA" --role=roles/iam.workloadIdentityUser \
  --member="principalSet://iam.googleapis.com/projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/github/attribute.repository_id/${REPO_ID}" &&
echo "" && echo "===== 아래 세 줄을 메모해 두세요 =====" &&
echo "서비스 계정 이메일: ${SA}" &&
echo "GCP_WORKLOAD_IDENTITY_PROVIDER: projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/github/providers/invitation" &&
echo "GCP_SERVICE_ACCOUNT: ${SA}"
```

4. 마지막에 나오는 세 줄을 메모장에 복사해 둬요. 비밀 값은 아니에요.

만든 건 이 청첩장용 프로젝트 하나, 서비스 계정 하나, GitHub 연결 하나뿐이에요. 결제 정보는 필요 없어요.

## 2. 드라이브 폴더 공유하기 (1분)

1. 드라이브에서 `모청사진` 폴더를 오른쪽 클릭 → **공유**.
2. 1-4의 **서비스 계정 이메일**을 붙여 넣고 권한 **뷰어** → **보내기** (알림 메일 체크는 꺼도 돼요).

"링크가 있는 모든 사용자"로 바꾸지 마세요. 서비스 계정에만 공유하면 충분해요.

## 3. GitHub 에 값 세 개 넣기 (2분)

저장소 **Settings → Secrets and variables → Actions → Variables 탭 → New repository variable** 을 세 번 눌러 넣어요.

| Name | Value |
| --- | --- |
| `GCP_WORKLOAD_IDENTITY_PROVIDER` | 1-4 에서 메모한 `projects/...` 로 시작하는 값 |
| `GCP_SERVICE_ACCOUNT` | 1-4 에서 메모한 서비스 계정 이메일 |
| `GDRIVE_PHOTO_FOLDER_ID` | 폴더 주소 `drive.google.com/drive/folders/` 뒤의 글자 |

Secrets 탭에는 아무것도 넣지 않아요.

마지막으로 **Actions → Deploy to GitHub Pages → Run workflow** 를 눌러 한 번 돌려 봐요. "드라이브 모청사진 가져오기" 단계를 눌러 보면 받은 사진 이름이 나와요.

## 평소에 할 일

- **사진 추가:** 폴더에 올리기만 하면 다음 날 새벽 배포에 들어가요. 바로 보고 싶으면 위처럼 직접 돌리면 돼요.
- **순서 바꾸기:** `src/entities/photo/config/gallery-order.ts` 에 파일 이름을 보일 순서대로 적어요. 적지 않은 사진은 맨 뒤에 파일 이름 순서로 붙어요.
- **형식:** JPG, PNG, WebP 를 받아요. 아이폰 HEIC 는 건너뛰니 JPG 로 저장해 올려 주세요. 큰 원본도 괜찮아요 (배포 때 웹용으로 줄여요).
- **표지 사진:** 드라이브 사진은 갤러리에만 들어가요. 파일 이름을 `main` 으로 시작하면 표지로 쓰여요.
- 설정이 없거나 폴더가 비어 있으면 저장소에 커밋된 사진으로 배포돼요.
- 저장소에 60일 동안 아무 변화가 없으면 GitHub 이 매일 배포를 멈출 수 있어요. 그때는 Actions 화면에서 다시 켜면 돼요.

## 잘 안 될 때

- `Permission 'iam.serviceAccounts.getAccessToken' denied`: 1단계 명령어가 끝까지 실행됐는지 확인해요.
- `폴더 목록을 못 읽었어요 (404)`: 2단계 공유가 됐는지, `GDRIVE_PHOTO_FOLDER_ID` 가 맞는지 확인해요.
- 연결을 끊고 싶으면 드라이브 폴더 공유에서 서비스 계정을 빼거나, GitHub 변수 `GCP_WORKLOAD_IDENTITY_PROVIDER` 를 지우면 돼요.
