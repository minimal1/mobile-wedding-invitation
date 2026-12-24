export interface Parent {
  name: string;
  /** 고인이면 이름 앞에 故 표시 */
  deceased?: boolean;
  phone?: string;
}

export interface Person {
  lastName: string;
  firstName: string;
  /** 예: 장남, 차녀, 아들, 딸 */
  relation: string;
  phone: string;
  father: Parent;
  mother: Parent;
}

export interface Venue {
  /** 예식장 이름 (지도 검색어로도 씁니다) */
  name: string;
  /** 예: 3층 그랜드홀 */
  hall: string;
  address: string;
  tel: string;
  /**
   * 카카오맵 '약도' 삽입 값. 키 발급 없이 카카오맵에서 만듭니다.
   * 카카오맵 → 장소 검색 → 약도 → 노출정보 모두 끄기 → 소스 생성하기 →
   * 생성된 소스의 timestamp 와 key 두 값을 옮겨 적으면 됩니다.
   */
  kakaoMap: { timestamp: string; key: string };
}

export interface TransportLine {
  /** 본문 글씨로 보이는 핵심 정보. 예: 6호선 고려대역 3번 출구 */
  text: string;
  /** 같은 줄 뒤에 작게 붙는 보조 정보. 예: 도보 약 5분 */
  sub?: string;
}

export interface Transport {
  /** 예: 지하철, 버스, 자가용 */
  title: string;
  /** 줄마다 본문 글씨로 보입니다 (역·정류장·노선처럼 나란히 놓이는 정보) */
  lines: TransportLine[];
  /** 아래에 흐린 설명 글씨로 붙는 참고 문구. 예: 운행 시간 */
  notes?: string[];
}

export interface Account {
  /** 예: 신랑, 아버지 */
  relation: string;
  bank: string;
  number: string;
  holder: string;
}

export interface CeremonyStep {
  /** 예: 전안례 */
  title: string;
  /** 한 줄 설명 */
  desc: string;
}

export interface Poem {
  /** 시 제목 (낫표 없이). 비워 두면 출처 줄에 시인 이름만 나옵니다 */
  title: string;
  /** 시인 이름. 비워 두면 출처 줄을 숨깁니다 */
  author: string;
  lines: string[];
}

export type ThemeName = 'paper' | 'spring' | 'warm' | 'rose' | 'classic' | 'modern';

export interface WeddingConfig {
  /** 색 테마. paper 가 기본(종이 질감 클래식), spring 은 직전 흰 바탕 + 청홍, warm 은 예전 오프화이트 + 황토빛 주황, 나머지는 참고 레포의 3가지 색 */
  theme: ThemeName;
  groom: Person;
  bride: Person;
  /** ISO 8601, 한국시간 (+09:00) */
  dateTime: string;
  venue: Venue;
  transport: Transport[];
  /** 친구용 인사말 구역의 큰 제목 (줄마다 한 항목) */
  greetingTitle: string[];
  /** 큰 제목 아래 회색 보조 문구 */
  greetingSub: string[];
  /** 친구용 인사말 본문 */
  greeting: string[];
  /**
   * 인사말 위에 싣는 시 한 대목. lines 가 비어 있으면 아무것도 그리지 않습니다.
   * lines 는 한 줄에 한 항목이고, 빈 문자열('')을 넣으면 연이 바뀝니다.
   */
  poem: Poem;
  /** 혼례 순서 (홀기). 비우면 식순 구역을 숨깁니다 */
  ceremony: CeremonyStep[];
  /** 혼례 순서 바로 아래 작은 안내 카드 (예: 커피차 안내). 비우면 숨깁니다 */
  ceremonyNote: string;
  accounts: { groom: Account[]; bride: Account[] };
  /** 배경음악 파일 경로 (public/ 기준). 비우면 버튼이 숨겨집니다 */
  bgm: string;
  /** 카카오톡 공유용 JavaScript 키. 비우면 카카오 버튼이 숨겨집니다 */
  kakaoAppKey: string;
  /** 꽃잎 흩날림 효과 */
  petals: boolean;
}
