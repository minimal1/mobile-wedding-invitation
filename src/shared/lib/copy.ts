import { showToast } from './toast';

/** 클립보드 복사 + 토스트. 일부 인앱 브라우저용 폴백 포함. done 에 false 를 주면 토스트 없이 복사만 */
export async function copyText(text: string, done: string | false = '복사되었습니다') {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  if (done) showToast(done);
}
