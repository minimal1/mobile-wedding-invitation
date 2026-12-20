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

export function ShareButtons({ path, title, text, kakaoAppKey }: Props) {
  const url = () => buildShareUrl(path);

  const share = async () => {
    const ok = await nativeShare({ title, text, url: url() });
    if (!ok) await copyText(url(), '청첩장 주소가 복사되었습니다');
  };

  const kakao = async () => {
    try {
      await kakaoShare(kakaoAppKey!, { title, description: text, url: url() });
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
        공유하기
      </button>
      <button type="button" className={styles.btn} onClick={() => copyText(url(), '청첩장 주소가 복사되었습니다')}>
        <Icon name="link" size={16} />
        청첩장 주소 복사
      </button>
    </div>
  );
}
