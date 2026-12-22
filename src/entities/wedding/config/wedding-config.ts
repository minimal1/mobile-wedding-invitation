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
        { text: '1호선 청량리역 2번 출구', sub: '도보 약 15분' },
        { text: '6호선 고려대역 3번 출구', sub: '도보 약 5분' },
      ],
    },
    {
      title: '셔틀버스',
      lines: [{ text: '1호선 청량리역 2번 출구' }, { text: '6호선 고려대역 3번 출구 앞' }],
      notes: ['운행 시간 OO'],
    },
    {
      title: '버스',
      // 버스 번호는 줄마다, 내리는 곳은 셔틀버스처럼 아래 설명 글로 적어요
      lines: [{ text: '간선 201, 273' }, { text: '지선 1226' }],
      notes: ['세종대왕기념관 정류장에서 내리세요'],
    },
    {
      title: '자가용',
      lines: [{ text: "내비게이션에 '세종대왕기념관' 검색" }],
      notes: ['기념관 주차장 무료 (약 250대)'],
    },
  ],

  // 인사말은 아직 예시 문구예요
  // 인사말 첫 문장. 둘 다 비우면 첫 문장 없이 본문부터 보여요
  greetingTitle: [],
  greetingSub: [],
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

  // 전통혼례 순서 8단계 (실물 청첩장·궁중의례원 안내와 같은 문구)
  ceremony: [
    { title: '신행행렬', desc: '신랑, 신부가 가마를 타고 시집, 장가 가는 행렬' },
    { title: '초자례 급 초녀례', desc: '신랑, 신부가 각각 부모님으로부터 덕담과 서약을 행함' },
    {
      title: '전안례',
      desc: '신랑이 기럭아범과 함께 신부 집에 도착하여 백년해로의 서약의 징표로 신부의 어머니에게 기러기를 드리는 예',
    },
    {
      title: '교배지례',
      desc: '부부가 될 남자와 여자가 처음으로 대면하여 절을 하는 인사. 신부가 두번 절을 한 후 신랑이 답으로 한번 절하는 순서로 두번 반복 함',
    },
    { title: '서천지례', desc: '삼라만상의 창조주와 조상님전에 혼인을 고하는 절차' },
    { title: '서배우례', desc: '신랑과 신부가 술을 반쯤 마신다음 술잔을 교환하여 서로간의 서약을 맹세하는 절차' },
    {
      title: '합근지례',
      desc: '근배례라고도 하는데 근배란 표주박잔이라는 뜻으로 신랑과 신부가 표주박잔에 술을 마시고 부부의 연을 맺는 절차',
    },
    { title: '예필', desc: '행사 종료' },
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
