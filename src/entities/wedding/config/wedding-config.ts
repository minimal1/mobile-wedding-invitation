import type { WeddingConfig } from '../model/types';

/**
 * ✏️ 청첩장 정보는 이 파일만 고치면 됩니다. (이름·날짜·장소·교통·예식장 번호는 채움, 개인 전화·계좌·인사말 등은 아직 플레이스홀더)
 * 참고 레포(mobile-wedding-card-skill)의 data/config.json 과 같은 역할이며,
 * 청첩장 화면(#/)이 이 데이터를 씁니다.
 */
export const weddingConfig: WeddingConfig = {
  theme: 'paper',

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
    tel: '02-960-1700',
    routeMap: {
      left: { name: '고려대역', note: '도보 약 5분 · 셔틀' },
      right: { name: '청량리역', note: '도보 약 15분 · 셔틀' },
    },
  },

  transport: [
    {
      title: '지하철',
      lines: [
        { text: '6호선 고려대역 3번 출구', sub: '도보 약 5분' },
        { text: '1호선 청량리역 2번 출구', sub: '도보 약 15분' },
      ],
    },
    {
      title: '셔틀버스',
      lines: [{ text: '1호선 청량리역 2번 출구' }, { text: '6호선 고려대역 3번 출구 앞' }],
      notes: ['운행 시간 OO'],
    },
    {
      title: '버스',
      lines: [{ text: '세종대왕기념관 정류장 하차' }, { text: '간선 201, 273' }, { text: '지선 1226' }],
    },
    {
      title: '자가용',
      lines: [{ text: "내비게이션에 '세종대왕기념관' 검색" }],
      notes: ['기념관 주차장 무료 (약 250대)'],
    },
    {
      title: '피로연',
      lines: [{ text: '혼례장 뒤편 세종대왕기념관 2층' }],
      notes: ['로비 오른쪽 계단으로 올라오세요'],
    },
  ],

  // 인사말은 아직 예시 문구예요
  greetingTitle: ['함께 걷는', '첫걸음에'],
  greetingSub: ['전통 혼례로 올리는 저희의 시작을', '가까이서 지켜봐 주세요.'],
  greeting: [
    '서로 다른 길을 걸어온 두 사람이',
    '이제 같은 길을 함께 걷고자 합니다.',
    '오셔서 따뜻하게 축복해 주시면',
    '더없는 기쁨이겠습니다.',
  ],

  // 인사말 위에 싣는 짧은 시. 한 줄에 한 항목, '' 는 연 바꿈이에요. 비워 두면 시 자리는 보이지 않아요.
  // 다른 분의 시를 실을 때는 title, author 를 채우면 아래에 "시인, 「제목」 중에서"가 붙어요.
  poem: {
    title: '',
    author: '',
    lines: [
      '봄볕이 마당에 내려앉는 날',
      '서로의 이름을 처음처럼 부릅니다',
      '',
      '꽃잎이 손등에 내려앉듯',
      '조용히, 그러나 오래',
      '곁에 머물겠습니다',
      '',
      '오늘부터 우리의 계절은',
      '언제나 봄이겠습니다',
    ],
  },

  // 전통혼례 홀기의 큰 절차 (설명은 종이 청첩장 시안과 같은 문구)
  ceremony: [
    { title: '행례 선언', desc: '혼례의 시작을 알립니다' },
    { title: '친영례', desc: '신랑이 신부를 맞이하러 갑니다' },
    { title: '전안례', desc: '기러기를 올려 백년해로를 약속합니다' },
    { title: '점촉의', desc: '양가 어머니께서 촛불을 밝힙니다' },
    { title: '혼주 상견례', desc: '양가 부모님이 하객과 서로에게 인사합니다' },
    { title: '교배례', desc: '신랑 신부가 마주 서서 절을 나눕니다' },
    { title: '서천지례', desc: '하늘과 땅에 부부의 연을 맹세합니다' },
    { title: '서배우례', desc: '술잔을 나누며 서로에게 맹세합니다' },
    { title: '합근례', desc: '표주박 잔을 합쳐 한 몸이 됨을 약속합니다' },
    { title: '인사 · 예필', desc: '하객께 감사의 절을 올리고 혼례를 마칩니다' },
  ],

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
