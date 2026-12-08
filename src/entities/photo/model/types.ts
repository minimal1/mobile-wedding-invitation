export interface Photo {
  id: string;
  /** 격자용 작은 이미지. 없으면 플레이스홀더 */
  thumb?: string;
  /** 크게 볼 때 쓰는 이미지 */
  full?: string;
  /** 플레이스홀더에 보일 이름 */
  label: string;
}
