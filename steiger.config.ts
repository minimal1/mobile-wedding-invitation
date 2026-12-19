import fsd from '@feature-sliced/steiger-plugin';
import { defineConfig } from 'steiger';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // 화면이 청첩장 한 장뿐이라 사진·공유·계좌 조각은 한 곳에서만 쓰입니다.
    // 조각마다 정보를 바꾸는 자리가 나뉘어 있는 편이 고치기 쉬워 그대로 둡니다.
    rules: { 'fsd/insignificant-slice': 'off' },
  },
]);
