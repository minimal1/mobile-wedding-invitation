import type { WeddingConfig } from '../model/types';

/**
 * ✏️ 청첩장 정보는 이 파일만 고치면 됩니다. (이름·날짜·장소·교통은 채움, 전화·계좌·인사말 등은 아직 플레이스홀더)
 * 참고 레포(mobile-wedding-card-skill)의 data/config.json 과 같은 역할이며,
 * 친구용(#/)과 어르신용(#/elder)이 이 데이터를 함께 씁니다.
 */
export const weddingConfig: WeddingConfig = {
  theme: 'warm',

  groom: {
    lastName: '전',
    firstName: '철민',
    relation: '아들',
    phone: '010-0000-0000',
    father: { name: '전성권', phone: '010-0000-0000' },
    mother: { name: '장경자', phone: '010-0000-0000' },
  },
  bride: {
    lastName: '진',
    firstName: '수연',
    relation: '딸',
    phone: '010-0000-0000',
    father: { name: '진원호', phone: '010-0000-0000' },
    mother: { name: '고정남', deceased: false, phone: '010-0000-0000' },
  },

  dateTime: '2027-04-24T15:00:00+09:00',

  venue: {
    name: '세종대왕기념관 궁중의례원',
    hall: '전통혼례',
    address: '서울특별시 동대문구 회기로 56',
    tel: '02-000-0000',
    routeMap: {
      left: { name: '고려대역', note: '도보 약 10분' },
      right: { name: '청량리역', note: '도보 약 20분 · 셔틀' },
    },
  },

  transport: [
    { title: '지하철', lines: ['6호선 고려대역 3번 출구 (도보 약 5~10분)', '1호선 청량리역 2번 출구 (도보 약 20분)'] },
    { title: '셔틀버스', lines: ['청량리역 · 고려대역에서 운행', '타는 곳 OO · 시간 OO'] },
    { title: '버스', lines: ["'OO' 정류장 하차", '간선 000, 000 · 지선 0000'] },
    { title: '자가용 · 주차', lines: ["내비게이션에 '세종대왕기념관' 검색", '기념관 주차장 (약 500대) 0시간 무료'] },
    { title: '피로연', lines: ['혼례장 뒤편 세종대왕기념관 2층'] },
  ],

  // 인사말은 아직 예시 문구예요
  greetingTitle: ['함께 걷는', '첫걸음에.'],
  greetingSub: ['전통 혼례로 올리는 저희의 시작을', '가까이서 지켜봐 주세요.'],
  greeting: [
    '서로 다른 길을 걸어온 두 사람이',
    '이제 같은 길을 함께 걷고자 합니다.',
    '오셔서 따뜻하게 축복해 주시면',
    '더없는 기쁨이겠습니다.',
  ],
  elderGreeting: ['귀한 걸음 하시어', '저희 두 사람의 새 출발을', '축복해 주시면 감사하겠습니다.'],

  accounts: {
    groom: [
      { relation: '신랑', bank: 'OO은행', number: '000-0000-0000-00', holder: '전철민' },
      { relation: '아버지', bank: 'OO은행', number: '000-0000-0000-00', holder: '전성권' },
      { relation: '어머니', bank: 'OO은행', number: '000-0000-0000-00', holder: '장경자' },
    ],
    bride: [
      { relation: '신부', bank: 'OO은행', number: '000-0000-0000-00', holder: '진수연' },
      { relation: '아버지', bank: 'OO은행', number: '000-0000-0000-00', holder: '진원호' },
      { relation: '어머니', bank: 'OO은행', number: '000-0000-0000-00', holder: '고정남' },
    ],
  },

  bgm: '',
  kakaoAppKey: '',
  petals: false,
};
