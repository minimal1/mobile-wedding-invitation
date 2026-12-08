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
}

export interface Transport {
  /** 예: 지하철, 버스, 자가용 */
  title: string;
  lines: string[];
}

export interface Account {
  /** 예: 신랑, 아버지 */
  relation: string;
  bank: string;
  number: string;
  holder: string;
}

export type ThemeName = 'rose' | 'classic' | 'modern';

export interface WeddingConfig {
  /** 친구용 디자인 테마 (참고 레포의 3가지 테마) */
  theme: ThemeName;
  groom: Person;
  bride: Person;
  /** ISO 8601, 한국시간 (+09:00) */
  dateTime: string;
  venue: Venue;
  transport: Transport[];
  /** 친구용 인사말 */
  greeting: string[];
  /** 어르신용 인사말 (짧고 정중하게) */
  elderGreeting: string[];
  accounts: { groom: Account[]; bride: Account[] };
  /** 배경음악 파일 경로 (public/ 기준). 비우면 버튼이 숨겨집니다 */
  bgm: string;
  /** 카카오톡 공유용 JavaScript 키. 비우면 카카오 버튼이 숨겨집니다 */
  kakaoAppKey: string;
  /** 꽃잎 흩날림 효과 */
  petals: boolean;
}
