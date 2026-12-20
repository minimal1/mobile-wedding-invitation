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
- **표지와 순서 바꾸기:** `모청사진` 폴더의 `order.json` 을 고쳐요. 아래 '표지와 순서' 를 봐요.
- **형식:** JPG, PNG, WebP 를 받아요. 아이폰 HEIC 는 건너뛰니 JPG 로 저장해 올려 주세요. 큰 원본도 괜찮아요 (배포 때 웹용으로 줄여요).
- 설정이 없거나 폴더가 비어 있으면 저장소에 커밋된 사진으로 배포돼요.
- 저장소에 60일 동안 아무 변화가 없으면 GitHub 이 매일 배포를 멈출 수 있어요. 그때는 Actions 화면에서 다시 켜면 돼요.

## 표지와 순서 (`order.json`)

`모청사진` 폴더에 `order.json` 이라는 파일을 두면, 배포 때 사진과 함께 읽어서 표지와 갤러리 순서를 정해요.

```json
{
  "top": "SM_02135",
  "gallery": ["SM_03094", "SM_02214-3"]
}
```

- `top`: 표지 사진. 없으면 지금 표지를 그대로 써요.
- `gallery`: 갤러리에 보일 순서. 위에서부터 차례로 보여요. 여기 적지 않은 사진은 맨 뒤에 파일 이름 순서로 붙어요.
- 이름은 확장자(.jpg, .jpeg) 없이 적어도 되고, 앞부분만 적어도 돼요 (`SM_02135` 는 `SM_02135선수정-.jpg` 와 맞아요). 앞부분이 같은 사진이 여러 장이면 이름순 첫 번째를 써요.
- 표지로 쓴 사진은 `gallery` 에도 적었을 때만 갤러리에 나와요.
- 파일이 없거나 형식이 틀리면 표지는 그대로, 갤러리는 파일 이름 순서로 보여요. 무엇이 틀렸는지는 배포 기록의 "드라이브 모청사진 가져오기" 단계에 나와요.
- 고치는 법: 드라이브에서 `order.json` 을 내려받아 메모장으로 고친 뒤, 같은 이름으로 다시 올려 "새 버전으로 바꾸기"를 고르면 돼요. 바로 보고 싶으면 Actions 에서 Run workflow 를 눌러요.

## 잘 안 될 때

- `Permission 'iam.serviceAccounts.getAccessToken' denied`: 1단계 명령어가 끝까지 실행됐는지 확인해요.
- `폴더 목록을 못 읽었어요 (404)`: 2단계 공유가 됐는지, `GDRIVE_PHOTO_FOLDER_ID` 가 맞는지 확인해요.
- 연결을 끊고 싶으면 드라이브 폴더 공유에서 서비스 계정을 빼거나, GitHub 변수 `GCP_WORKLOAD_IDENTITY_PROVIDER` 를 지우면 돼요.
