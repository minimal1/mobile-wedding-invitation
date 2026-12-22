# 공유 미리보기 글꼴

`GowunBatang-Regular.subset.ttf` 는 고운바탕(SIL Open Font License, `OFL.txt`)에서
`chars.txt` 의 글자만 남긴 작은 글꼴로, `scripts/make-og-image.mjs` 가 공유 미리보기 사진을 그릴 때 씁니다.

이름·장소를 바꿔 새 글자가 생기면 `npm run og` 가 어떤 글자가 없는지 알려 줍니다.
그때 `chars.txt` 에 글자를 더하고, 고운바탕 원본(`GowunBatang-Regular.ttf`, Google Fonts)을 받아 아래처럼 다시 만들어 주세요.

```
pip install fonttools
pyftsubset GowunBatang-Regular.ttf --text-file=scripts/og/chars.txt \
  --unicodes=U+0020 --output-file=scripts/og/GowunBatang-Regular.subset.ttf --layout-features='*' --no-hinting
```
