import type { WeddingConfig } from '../model/types';

/**
 * ✏️ 청첩장 정보는 이 파일만 고치면 됩니다. (지금은 모두 플레이스홀더)
 * 참고 레포(mobile-wedding-card-skill)의 data/config.json 과 같은 역할이며,
 * 친구용(#/)과 어르신용(#/elder)이 이 데이터를 함께 씁니다.
 */
export const weddingConfig: WeddingConfig = {
  theme: 'rose',

  groom: {
    lastName: '김',
    firstName: '신랑',
    relation: '장남',
    phone: '010-0000-0000',
    father: { name: '신랑아버지', phone: '010-0000-0000' },
    mother: { name: '신랑어머니', phone: '010-0000-0000' },
  },
  bride: {
    lastName: '이',
    firstName: '신부',
    relation: '장녀',
    phone: '010-0000-0000',
    father: { name: '신부아버지', phone: '010-0000-0000' },
    mother: { name: '신부어머니', deceased: false, phone: '010-0000-0000' },
  },

  dateTime: '2027-05-15T12:30:00+09:00',

  venue: {
    name: 'OOO 웨딩홀',
    hall: '0층 OO홀',
    address: '서울특별시 OO구 OO로 000',
    tel: '02-000-0000',
  },

  transport: [
    { title: '지하철', lines: ['O호선 OO역 0번 출구 (도보 약 0분)'] },
    { title: '버스', lines: ["'OO' 정류장 하차", '간선 000, 000 · 지선 0000'] },
    { title: '자가용 · 주차', lines: ["내비게이션에 'OOO 웨딩홀' 검색", '건물 지하 주차장 0시간 무료'] },
  ],

  greeting: [
    '평생을 같이하고 싶은 사람을 만났습니다.',
    '서로 아껴주고 이해하며',
    '사랑을 베풀며 살고 싶습니다.',
    '저희 약속 위에 따뜻한 격려로 축복해 주셔서',
    '힘찬 출발의 디딤이 되어 주십시오.',
  ],
  elderGreeting: ['귀한 걸음 하시어', '저희 두 사람의 새 출발을', '축복해 주시면 감사하겠습니다.'],

  accounts: {
    groom: [
      { relation: '신랑', bank: 'OO은행', number: '000-0000-0000-00', holder: '김신랑' },
      { relation: '아버지', bank: 'OO은행', number: '000-0000-0000-00', holder: '신랑아버지' },
      { relation: '어머니', bank: 'OO은행', number: '000-0000-0000-00', holder: '신랑어머니' },
    ],
    bride: [
      { relation: '신부', bank: 'OO은행', number: '000-0000-0000-00', holder: '이신부' },
      { relation: '아버지', bank: 'OO은행', number: '000-0000-0000-00', holder: '신부아버지' },
      { relation: '어머니', bank: 'OO은행', number: '000-0000-0000-00', holder: '신부어머니' },
    ],
  },

  bgm: '',
  kakaoAppKey: '',
  petals: true,
};
