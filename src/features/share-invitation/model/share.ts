/** 현재 주소에서 해시 경로만 바꾼 공유용 URL */
export function buildShareUrl(path: string) {
  const url = new URL(window.location.href);
  url.hash = path === '/' ? '' : `#${path}`;
  return url.toString();
}

/** Web Share API. 지원하지 않거나 취소하면 false */
export async function nativeShare(data: ShareData) {
  if (!navigator.share) return false;
  try {
    await navigator.share(data);
    return true;
  } catch (e) {
    // 사용자가 닫은 경우도 '처리됨'으로 봅니다
    return e instanceof DOMException && e.name === 'AbortError';
  }
}

interface KakaoSdk {
  isInitialized(): boolean;
  init(key: string): void;
  Share: { sendDefault(options: unknown): void };
}
declare global {
  interface Window {
    Kakao?: KakaoSdk;
  }
}

const KAKAO_SDK = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js';
let loading: Promise<KakaoSdk> | undefined;

/** 카카오 SDK 는 공유 버튼을 누를 때만 불러옵니다 */
function loadKakao(appKey: string) {
  loading ??= new Promise<KakaoSdk>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = KAKAO_SDK;
    s.crossOrigin = 'anonymous';
    s.onload = () => (window.Kakao ? resolve(window.Kakao) : reject(new Error('Kakao SDK')));
    s.onerror = reject;
    document.head.append(s);
  }).then((k) => {
    if (!k.isInitialized()) k.init(appKey);
    return k;
  });
  return loading;
}

export async function kakaoShare(appKey: string, opts: { title: string; description: string; url: string; imageUrl?: string }) {
  const kakao = await loadKakao(appKey);
  kakao.Share.sendDefault({
    objectType: 'feed',
    content: {
      title: opts.title,
      description: opts.description,
      imageUrl: opts.imageUrl ?? new URL('og.png', opts.url).toString(),
      link: { mobileWebUrl: opts.url, webUrl: opts.url },
    },
    buttons: [{ title: '청첩장 보기', link: { mobileWebUrl: opts.url, webUrl: opts.url } }],
  });
}
