import { Member, Translation, Language } from './types';

export const TRANSLATIONS: Record<string, Translation> = {
  KR: {
    title: "HKT48 응원봉",
    all: "전체",
    teamH: "팀 H",
    teamKIV: "팀 KIV",
    trainee: "연구생",
    instruction: "멤버를 터치하면 응원봉 색상이 변경됩니다!",
    helpModal: {
      title: "사용 설명서",
      paragraphs: [
        "이 앱은 HKT48 멤버 공식 응원봉 색상을 재현하는 웹 시뮬레이터입니다.",
        "1. [팀/전체] 버튼을 통해 각 팀별 혹은 전체 멤버 리스트를 볼 수 있습니다.",
        "2. 리스트에서 멤버를 선택하거나 상단의 응원봉 아이콘을 클릭하면 응원봉 화면으로 전환됩니다.",
        "3. 응원봉 화면에서 기기 전체 화면으로 멤버별 공식 응원봉 컬러 2가지를 확인할 수 있습니다.",
        "4. 응원봉 화면의 좌우 화살표를 눌러 멤버를 넘겨보거나, 전원 버튼으로 불빛을 끄고 켤 수 있습니다.",
        "5. 상단의 격자 아이콘을 클릭하여 멤버 리스트 방사형 뷰로 돌아갈 수 있습니다.",
        "6. 스마트폰이나 태블릿을 사용 중이라면 기기를 흔들어 실제 응원봉처럼 즐겨보세요."
      ]
    },
    selectLanguage: "언어 설정"
  },
  JP: {
    title: "HKT48 ペンライト",
    all: "全部",
    teamH: "チーム H",
    teamKIV: "チーム KIV",
    trainee: "研究生",
    instruction: "メンバーをタップしてペンライトの色を変えよう！",
    helpModal: {
      title: "使い方",
      paragraphs: [
        "このアプリはHKT48メンバーの公式ペンライトカラーを再現するウェブシミュレーターです。",
        "1. [チーム/全部] ボタンで、各チーム別または全メンバーのリストを表示できます。",
        "2. リストからメンバーを選択するか、上部のペンライトアイコンをタップすると、ペンライト画面に切り替わります。",
        "3. ペンライト画面では、メンバー別の公式ペンライトカラー2色を確認できます。",
        "4. 左右の矢印をタップしてメンバーを切り替えたり、電源ボタンでライトをオン/オフできます。",
        "5. 上部のグリッドアイコンをタップすると、カテゴリメンバーリストに戻ります。",
        "6. 端末を振ることで、実際のペンライトのように楽しむことができます。"
      ]
    },
    selectLanguage: "言語設定"
  },
  EN: {
    title: "HKT48 Lightstick",
    all: "All",
    teamH: "Team H",
    teamKIV: "Team KIV",
    trainee: "Trainee",
    instruction: "Touch a member to change the lightstick color!",
    helpModal: {
      title: "User Manual",
      paragraphs: [
        "This app is a web simulator reproducing the official lightstick colors for HKT48 members.",
        "1. Use the [Team/All] buttons to view the member list by team or entirely.",
        "2. Select a member from the list or click the flashlight icon at the top to switch to the lightstick screen.",
        "3. On the lightstick screen, you will see two official lightstick colors for each member.",
        "4. Tap the left/right arrows to switch members, or toggle the lights with the power button.",
        "5. Click the grid icon at the top to return to the category member list.",
        "6. You can shake your device to use it like a real lightstick."
      ]
    },
    selectLanguage: "Language"
  }
};

export const HKT48_MEMBERS: Member[] = [
  // Team H
  {
    id: 'ikuno-rina',
    name: { KR: '이쿠노 리나', JP: '生野 莉奈', EN: 'Ikuno Rina' },
    team: 'H',
    colors: ['#F3B75C', '#9F44D3'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0100_320.jpg'
  },
  {
    id: 'ishibashi-ibuki',
    name: { KR: '이시바시 이부키', JP: '石橋 颯', EN: 'Ishibashi Ibuki' },
    team: 'H',
    colors: ['#FFD400', '#FFD400'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0078_320.jpg'
  },
  {
    id: 'ishimatsu-yuina',
    name: { KR: '이시마츠 유이나', JP: '石松 結菜', EN: 'Ishimatsu Yuina' },
    team: 'H',
    colors: ['#F8ABA6', '#FF2424'],
    image: 'https://boosty.app/attachments/image/c5a7/c5a737de-bcbe-41ac-a361-5b62fddaf431.jpg?h=0&w=1960'
  },
  {
    id: 'ichimura-airi',
    name: { KR: '이치무라 아이리', JP: '市村 愛里', EN: 'Ichimura Airi' },
    team: 'H',
    colors: ['#FF2424', '#B2EBF4'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0079_320.jpg'
  },
  {
    id: 'kitagawa-hiiro',
    name: { KR: '키타가와 히이로', JP: '北川 陽彩', EN: 'Kitagawa Hiiro' },
    team: 'H',
    colors: ['#FF2424', '#FFD400'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0108_320.jpg'
  },
  {
    id: 'kurihara-sae',
    name: { KR: '쿠리하라 사에', JP: '栗原 紗英', EN: 'Kurihara Sae' },
    team: 'H',
    colors: ['#F8ABA6', '#F8ABA6'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0046_320.jpg'
  },
  {
    id: 'shibui-mina',
    name: { KR: '시부이 미나', JP: '渋井 美奈', EN: 'Shibui Mina' },
    team: 'H',
    colors: ['#0100FF', '#FFFFFF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0109_320.jpg'
  },
  {
    id: 'toyonaga-aki',
    name: { KR: '토요나가 아키', JP: '豊永 阿紀', EN: 'Toyonaga Aki' },
    team: 'H',
    colors: ['#FFD400', '#F3B75C'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0067_320.jpg'
  },
  {
    id: 'nakano-minami',
    name: { KR: '나카노 미나미', JP: '中野 南実', EN: 'Nakano Minami' },
    team: 'H',
    colors: ['#FFFFFF', '#FFD400'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0127_320.jpg'
  },
  {
    id: 'fujino-kokoha',
    name: { KR: '후지노 코코하', JP: '藤野 心葉', EN: 'Fujino Kokoha' },
    team: 'H',
    colors: ['#9F44D3', '#B2EBF4'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0112_320.jpg'
  },
  {
    id: 'fuchigami-mai',
    name: { KR: '후치가미 마이', JP: '渕上 舞', EN: 'Fuchigami Mai' },
    team: 'H',
    colors: ['#3DDB6F', '#F8ABA6'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0042_320.jpg'
  },
  {
    id: 'matsunaga-yui',
    name: { KR: '마츠나가 유이', JP: '松永 悠良', EN: 'Matsunaga Yui' },
    team: 'H',
    colors: ['#FFFFFF', '#3DDB6F'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0129_320.jpg'
  },
  {
    id: 'yanase-reia',
    name: { KR: '야나세 레이아', JP: '梁瀬 鈴雅', EN: 'Yanase Reia' },
    team: 'H',
    colors: ['#FFFFFF', '#FFFFFF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0117_320.jpg'
  },
  {
    id: 'yamauchi-yuna',
    name: { KR: '야마우치 유나', JP: '山内 祐奈', EN: 'Yamauchi Yuna' },
    team: 'H',
    colors: ['#FFFFFF', '#F8ABA6'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0052_320.jpg'
  },
  {
    id: 'ryuto-ayane',
    name: { KR: '류토 아야네', JP: '龍頭 綺音', EN: 'Ryuto Ayane' },
    team: 'H',
    colors: ['#FFFFFF', '#FF2424'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0133_320.jpg'
  },

  // Team KIV
  {
    id: 'akiyoshi-yuka',
    name: { KR: '아키요시 유카', JP: '秋吉 優花', EN: 'Akiyoshi Yuka' },
    team: 'KIV',
    colors: ['#3DDB6F', '#F3B75C'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0023_320.jpg'
  },
  {
    id: 'izawa-miyu',
    name: { KR: '이자와 미유', JP: '井澤 美優', EN: 'Izawa Miyu' },
    team: 'KIV',
    colors: ['#0100FF', '#0100FF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0101_320.jpg'
  },
  {
    id: 'ishii-ayane',
    name: { KR: '이시이 아야네', JP: '石井 彩音', EN: 'Ishii Ayane' },
    team: 'KIV',
    colors: ['#F8ABA6', '#FF2424'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0119_320.jpg'
  },
  {
    id: 'ihara-hanna',
    name: { KR: '이하라 한나', JP: '猪原 絆愛', EN: 'Ihara Hanna' },
    team: 'KIV',
    colors: ['#F8ABA6', '#0100FF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0103_320.jpg'
  },
  {
    id: 'imamura-maria',
    name: { KR: '이마무라 마리아', JP: '今村 麻莉愛', EN: 'Imamura Maria' },
    team: 'KIV',
    colors: ['#F8ABA6', '#FFD400'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0056_320.jpg'
  },
  {
    id: 'eura-yuka',
    name: { KR: '에우라 유카', JP: '江浦 優香', EN: 'Eura Yuka' },
    team: 'KIV',
    colors: ['#3DDB6F', '#B2EBF4'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0122_320.jpg'
  },
  {
    id: 'eguchi-kokoha',
    name: { KR: '에구치 코코하', JP: '江口 心々華', EN: 'Eguchi Kokoha' },
    team: 'KIV',
    colors: ['#F8ABA6', '#B2EBF4'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0104_320.jpg'
  },
  {
    id: 'ouchi-rinka',
    name: { KR: '오오우치 린카', JP: '大内 梨果', EN: 'Ouchi Rinka' },
    team: 'KIV',
    colors: ['#3DDB6F', '#9F44D3'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0105_320.jpg'
  },
  {
    id: 'oba-risaki',
    name: { KR: '오오바 리사키', JP: '大庭 凜咲', EN: 'Oba Risaki' },
    team: 'KIV',
    colors: ['#F8ABA6', '#F8ABA6'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0106_320.jpg'
  },
  {
    id: 'kuriyama-rina',
    name: { KR: '쿠리야마 리나', JP: '栗山 梨奈', EN: 'Kuriyama Rina' },
    team: 'KIV',
    colors: ['#B2EBF4', '#FFFFFF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0084_320.jpg'
  },
  {
    id: 'takemoto-kurumi',
    name: { KR: '타케모토 쿠루미', JP: '竹本 くるみ', EN: 'Takemoto Kurumi' },
    team: 'KIV',
    colors: ['#F8ABA6', '#FF2424'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0087_320.jpg'
  },
  {
    id: 'tachibana-kokoro',
    name: { KR: '타치바나 코코로', JP: '立花 心良', EN: 'Tachibana Kokoro' },
    team: 'KIV',
    colors: ['#91DEC0', '#91DEC0'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0110_320.jpg'
  },
  {
    id: 'tanaka-iori',
    name: { KR: '타나카 이오리', JP: '田中 伊桜莉', EN: 'Tanaka Iori' },
    team: 'KIV',
    colors: ['#3DDB6F', '#3DDB6F'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0088_320.jpg'
  },
  {
    id: 'fukui-karen',
    name: { KR: '후쿠이 카렌', JP: '福井 可憐', EN: 'Fukui Karen' },
    team: 'KIV',
    colors: ['#9F44D3', '#F8ABA6'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0111_320.jpg'
  },
  {
    id: 'morisaki-saaya',
    name: { KR: '모리사키 사아야', JP: '森﨑 冴彩', EN: 'Morisaki Saaya' },
    team: 'KIV',
    colors: ['#B2EBF4', '#B2EBF4'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0115_320.jpg'
  },
  {
    id: 'yasui-hina',
    name: { KR: '야스이 히나', JP: '安井 妃奈', EN: 'Yasui Hina' },
    team: 'KIV',
    colors: ['#B2EBF4', '#9F44D3'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0116_320.jpg'
  },

  // 연구생 (Trainee)
  {
    id: 'aoki-hinako',
    name: { KR: '아오키 히나코', JP: '青木 日菜子', EN: 'Aoki Hinako' },
    team: 'Trainee',
    colors: ['#F3B75C', '#0100FF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0118_320.jpg'
  },
  {
    id: 'ishikawa-amiyu',
    name: { KR: '이시카와 아미유', JP: '石川 歩実優', EN: 'Ishikawa Amiyu' },
    team: 'Trainee',
    colors: ['#FFC4EB', '#FF1493'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0120_320.jpg'
  },
  {
    id: 'ijima-riria',
    name: { KR: '이지마 리리아', JP: '猪島 莉玲亜', EN: 'Ijima Riria' },
    team: 'Trainee',
    colors: ['#B2EBF4', '#FF1493'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0121_320.jpg'
  },
  {
    id: 'kure-yuna',
    name: { KR: '쿠레 유나', JP: '呉 優菜', EN: 'Kure Yuna' },
    team: 'Trainee',
    colors: ['#B2EBF4', '#FFC4EB'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0124_320.jpg'
  },
  {
    id: 'tsurukawa-nachi',
    name: { KR: '츠루카와 나치', JP: '靏川 那智', EN: 'Tsurukawa Nachi' },
    team: 'Trainee',
    colors: ['#FFD400', '#FFD400'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0126_320.jpg'
  },
  {
    id: 'nagano-rara',
    name: { KR: '나가노 라라', JP: '長野 らら', EN: 'Nagano Rara' },
    team: 'Trainee',
    colors: ['#FFD400', '#0100FF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0128_320.jpg'
  },
  {
    id: 'matsumoto-moka',
    name: { KR: '마츠모토 모카', JP: '松本 苺花', EN: 'Matsumoto Moka' },
    team: 'Trainee',
    colors: ['#FFC4EB', '#E2B0FF'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0130_320.jpg'
  },
  {
    id: 'yamakawa-maria',
    name: { KR: '야마카와 마리아', JP: '山川 万里愛', EN: 'Yamakawa Maria' },
    team: 'Trainee',
    colors: ['#FFD400', '#B2EBF4'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0131_320.jpg'
  },
  {
    id: 'yoshida-mei',
    name: { KR: '요시다 메이', JP: '吉田 めい', EN: 'Yoshida Mei' },
    team: 'Trainee',
    colors: ['#FFD400', '#3DDB6F'],
    image: 'https://cf-pc.c-hkt48.com/img/profile/images/0132_320.jpg'
  }
];

export const TEAM_COLORS = {
  H: '#6CBA4D',
  KIV: '#5791D1',
  Trainee: '#cccccc'
};

export const NAMED_COLORS: Record<string, Record<Language, string>> = {
  '#F3B75C': { KR: '오렌지', JP: 'オレンジ', EN: 'ORANGE' },
  '#9F44D3': { KR: '보라', JP: '紫', EN: 'PURPLE' },
  '#FFD400': { KR: '노랑', JP: '黄色', EN: 'YELLOW' },
  '#F8ABA6': { KR: '핑크', JP: 'ピンク', EN: 'PINK' },
  '#FF2424': { KR: '빨강', JP: '赤', EN: 'RED' },
  '#FFC4EB': { KR: '연핑크', JP: '薄ピンク', EN: 'LIGHT PINK' },
  '#E2B0FF': { KR: '연보라', JP: '薄紫', EN: 'LIGHT PURPLE' },
  '#FF1493': { KR: '딥핑크', JP: '濃いピンク', EN: 'DEEP PINK' },
  '#B2EBF4': { KR: '소라', JP: '空色', EN: 'SKY BLUE' },
  '#91DEC0': { KR: '에메랄드', JP: 'エメラルド', EN: 'EMERALD' },
  '#0100FF': { KR: '블루', JP: 'ブルー', EN: 'BLUE' },
  '#3DDB6F': { KR: '초록', JP: '緑', EN: 'GREEN' },
  '#FFFFFF': { KR: '흰색', JP: '白', EN: 'WHITE' },
  '#6CBA4D': { KR: '초록', JP: '緑', EN: 'GREEN' },
  '#5791D1': { KR: '블루', JP: 'ブルー', EN: 'BLUE' },
  '#CCCCCC': { KR: '연구생', JP: '研究生', EN: 'TRAINEE' }
};

export const COLOR_METADATA: Record<string, { id: number; jp: string; kr: string }> = {
  '#FFFFFF': { id: 1, jp: '白', kr: '흰색' },
  '#F8ABA6': { id: 2, jp: '櫻', kr: '사쿠라' },
  '#3DDB6F': { id: 3, jp: '緑', kr: '초록' },
  '#FFD400': { id: 4, jp: '黄', kr: '노랑' },
  '#FF2424': { id: 5, jp: '赤', kr: '빨강' },
  '#B2EBF4': { id: 6, jp: 'パステルブルー', kr: '파스텔 블루' },
  '#9F44D3': { id: 7, jp: 'パープル', kr: '퍼플' },
  '#FFC4EB': { id: 8, jp: 'ピンク', kr: '핑크' },
  '#91DEC0': { id: 9, jp: 'エメラルドグリーン', kr: '에메랄드 그린' },
  '#9370DB': { id: 11, jp: 'バイオレット', kr: '바이올렛' },
  '#3CB371': { id: 12, jp: 'パールグリーン', kr: '펄그린' },
  '#FF1493': { id: 13, jp: 'パッションピンク', kr: '패션 핑크' },
  '#F3B75C': { id: 14, jp: 'オレンジ', kr: '오렌지' },
  '#0100FF': { id: 15, jp: '青', kr: '블루' },
};
