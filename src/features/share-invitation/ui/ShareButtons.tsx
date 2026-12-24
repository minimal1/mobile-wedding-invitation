import { useEffect, useState } from 'react';
import { copyText, showToast } from '@/shared/lib';
import { Icon } from '@/shared/ui';
import { buildShareUrl, kakaoShare, nativeShare } from '../model/share';
import styles from './ShareButtons.module.css';

interface Props {
  /** 공유할 라우트 경로 */
  path: string;
  title: string;
  text: string;
  /** 비우면 카카오톡 버튼을 숨깁니다 */
  kakaoAppKey?: string;
}

/**
 * 공유하기 버튼 하나. 휴대폰의 공유 창을 열고, 공유 창이 없는 브라우저(일부 앱 안 브라우저·컴퓨터)에서는
 * 청첩장 주소를 조용히 복사한 뒤 토스트 대신 버튼 글자를 잠깐 '주소를 복사했어요'로 바꿉니다.
 */
export function ShareButtons({ path, title, text, kakaoAppKey }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const share = async () => {
    const url = buildShareUrl(path);
    const ok = await nativeShare({ title, text, url });
    if (ok) return;
    await copyText(url, false);
    setCopied(true);
  };

  const kakao = async () => {
    try {
      await kakaoShare(kakaoAppKey!, { title, description: text, url: buildShareUrl(path) });
    } catch {
      showToast('카카오톡 공유를 불러오지 못했습니다');
    }
  };

  return (
    <div className={styles.row}>
      {kakaoAppKey && (
        <button type="button" className={styles.btn} data-kakao onClick={kakao}>
          카카오톡 공유
        </button>
      )}
      <button type="button" className={styles.btn} onClick={share}>
        <Icon name="share" size={16} />
        <span aria-live="polite">{copied ? '주소를 복사했어요' : '공유하기'}</span>
      </button>
    </div>
  );
}
