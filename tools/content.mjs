export const domain = 'subpathlabo.com';
export const email = 'jaesic@subpathlabo.com';
export const publicName = 'jaesic';
export const bingSiteCode = '6CE3E5663AB270030FCA3D3478530369'; // Bing Webmaster Tools: shows who owns the site; public, and it has to stay there
export const naverSiteCode = 'c81f3f7027fd690c8a6bd61ec1890f4c065b7213'; // Naver Search Advisor: the same, a tag in the home pages
// IndexNow (Bing, Naver, Yandex and others): public by design, it only shows that who submits an address owns the site.
export const indexNowKey = '2054f96f33002032c4a515270784d0ad';

// Official pages only. The app is sold in the Korean App Store alone.
// A link given per language opens the Korean store from the Korean page and the visitor's own store from the English page.
export const links = {
  app: { site: 'https://byeongyeokfit.com/', stores: [['App Store', 'https://apps.apple.com/kr/app/id6789924626'], ['Google Play', 'https://play.google.com/store/apps/details?id=com.subpathlabo.byeongyeokfit']] },
  robin: { stores: [['App Store', { ko: 'https://apps.apple.com/kr/app/id6850967901', en: 'https://apps.apple.com/app/id6850967901' }], ['Google Play', 'https://play.google.com/store/apps/details?id=com.subpathlabo.blackhall']] },
  // Not in the stores yet. With the first address here its buttons, "Out now" on the home page and the 32 introduction pages change by themselves:
  // ['Google Play', 'https://play.google.com/store/apps/details?id=com.subpathlab.bloomorgloom'], ['App Store', 'https://apps.apple.com/app/id…']
  bloom: { stores: [] },
  game: { site: 'https://superjumpchallenger.com/', stores: [['Steam', 'https://store.steampowered.com/app/5496430/PENGULP/']] }
};

export const content = {
  ko: {
    title: 'Subpath Laboratory(서브패스 래버러토리) | 앱·게임 개발',
    description: '서브패스 래버러토리는 앱과 게임을 만드는 1인 개발 스튜디오입니다. 병역핏과 의적 블랙홀을 출시했고, PENGULP와 Bloom or Gloom(블룸글룸)을 준비하고 있습니다.',
    skip: '본문으로 건너뛰기', nav: ['프로젝트', '소개', '문의'],
    intro: '서브패스 래버러토리 · 앱·게임 개발 스튜디오',
    projects: '앱과 게임',
    app: {
      category: '공부·운동 목표 플래너', status: '출시', name: '병역핏',
      description: '목표를 고르면 하루에 쓸 수 있는 시간에 맞춰 오늘 할 공부와 운동을 정해 줍니다. 군인은 병역핏으로, 군인이 아니면 일반핏으로 시작합니다.',
      features: ['전역 D-day와 복무율, 휴가·훈련 일정', '한국사·외국어·교양 짧은 수업과 3D 운동 240가지', '자격증·복지 혜택·지역 지원 찾기와 커뮤니티'],
      note: '공식 군·정부 서비스가 아닌 민간 참고 서비스입니다.',
      link: '병역핏 사이트',
      caption: 'App Store에 올린 1.2.0 화면 · 예시 데이터',
      alts: ['병역핏 홈 화면: 전역 D-day와 복무율, 이번 주 기록과 다가오는 일정', '병역핏 학습 화면: 언어, 자격증, 교양, 헬스', '병역핏 운동 화면: 바벨 스쿼트 3D 시연과 자극 부위']
    },
    robin: {
      category: '도트 방치형 RPG', status: '출시', name: '의적 블랙홀', subtitle: 'Robin Black Hole',
      description: '빛을 쓰면 세금을 내야 하는 도시. 낮에는 바닥을 쓸고, 밤에는 갓을 눌러쓰고 나가 빼앗긴 빛을 되찾아 옵니다.',
      features: ['폐기장 청소부에서 임원까지 오르는 낮의 직장', '방송을 켜고 탑의 보스와 맞붙는 밤', '장비 84종과 칸이 움직이는 만화 컷신'],
      note: '유료 상품과 확률형 아이템이 들어 있습니다.',
      link: '의적 블랙홀 소개', caption: '실제 게임 화면으로 만든 스토어 그림',
      alts: ['의적 블랙홀: 방송을 켜고 밤에 보스와 싸우는 장면', '의적 블랙홀: 낮에 쓰레기를 빨아들이는 피버 장면', '의적 블랙홀: 폐기장 청소부, 식당 주방장, 그룹 임원으로 승진하는 장면']
    },
    game: {
      category: '멀티플레이 파티 게임', status: '12월 30일 Steam 출시 예정', name: 'PENGULP', subtitle: '펭걸프',
      description: '펭귄 팀과 물범 팀으로 나눠 하는 얼음땡 게임입니다. 한 방에 20명까지 들어올 수 있고, 모자란 자리는 봇이 채웁니다.',
      features: ['위험하면 얼음, 동료가 건드려 주면 땡', '한 명이 커다란 물범이 되어 모두를 쫓는 물범 대왕', '썰매 레이스와 펭귄 등반'],
      note: '유료 상품과 확률형 아이템이 들어 있습니다. 출시일은 바뀔 수 있습니다.',
      link: 'PENGULP 사이트', caption: '실제 게임 화면',
      alts: ['PENGULP에서 왕관을 쓴 물범 대왕이 눈 덮인 마을에서 펭귄들을 쫓는 화면']
    },
    bloom: {
      category: '습관 기록 앱', status: ['곧 출시', '출시'], name: 'Bloom or Gloom', subtitle: '블룸 오어 글룸',
      description: '하루 한 번 습관을 기록하면 토분 속 3D 식물이 그만큼 자랍니다. 무슨 식물인지는 키워 봐야 압니다.',
      features: ['기록할 때마다 조금씩 달라지는 민들레, 해바라기, 벼, 부채선인장, 표고', '놓쳐도 잠들어 기다리는 맑음, 놓치면 시드는 폭풍', '계정 없이 기기에만 남는 기록과 32개 언어'],
      note: '광고와 유료 상품이 들어 있습니다.',
      link: 'Bloom or Gloom 소개', caption: '실제 앱 화면 · 예시 데이터',
      alts: ['Bloom or Gloom 오늘 화면: 활짝 핀 해바라기와 기록하기 버튼', 'Bloom or Gloom에서 21번의 기록으로 민들레의 정체가 드러난 화면', 'Bloom or Gloom 표본첩: 완주한 해바라기와 민들레']
    },
    aboutTitle: '소개',
    about: `Subpath Laboratory는 ${publicName}이 운영하는 1인 앱·게임 개발 스튜디오입니다.`,
    contactTitle: '문의', contact: '서비스 문의와 협업 제안은 이메일로 보내주세요.',
    privacy: '개인정보·콘텐츠 안내',
    businessTitle: '사업자 정보',
    businessDetails: [
      ['상호', '서브패스 래버러토리(Subpath Laboratory)'],
      ['대표자', '최재석'],
      ['사업자등록번호', '201-22-70135'],
      ['D-U-N-S 번호', '697009647'],
      ['개업일', '2026년 7월 22일'],
      ['사업 형태', '대한민국 개인사업자']
    ],
    privacyTitle: '사이트 이용 안내',
    privacyIntro: '이 안내는 Subpath Laboratory 회사 소개 사이트에만 적용됩니다. 각 앱과 게임의 개인정보처리방침은 해당 서비스 사이트에서 확인할 수 있습니다.',
    privacySections: [
      ['웹사이트', '회원가입, 문의 양식, 광고, 방문 분석 스크립트는 없습니다. 사이트 제공과 보안을 위해 GitHub Pages와 Cloudflare가 IP 주소 등 접속 정보를 처리합니다.'],
      ['이메일 문의', '메일을 보내면 발신자 주소와 문의 내용이 전달됩니다. 문의에 필요한 내용만 보내주시고, 비밀번호나 신분증 등 민감한 자료는 보내지 마세요.'],
      ['문의 및 관련 안내', '사이트 개인정보 관련 문의는 아래 이메일로 보내주세요. 연결된 외부 서비스에는 해당 서비스의 개인정보처리방침이 적용됩니다.']
    ],
    contentTitle: '콘텐츠 이용',
    contentUse: '공개 페이지의 검색 색인과 AI 기반 정보 조회·요약을 허용합니다. 인용·요약할 때는 원문 링크로 출처를 밝혀 주세요. 이 허용은 이미지·로고·코드 등의 재배포, 상품화 또는 AI 모델 학습을 위한 별도의 이용 허락은 아닙니다.',
    contentRights: '법령이 허용하는 이용과 개별 라이선스는 그대로 적용됩니다. 제3자 자료의 권리는 해당 권리자에게 있으며, 별도 이용은 아래 이메일로 문의해 주세요.',
    back: '회사 소개로 돌아가기', notFound: '페이지를 찾을 수 없습니다.',
    notFoundBody: '이 주소의 페이지는 없거나 변경되었습니다. 회사와 서비스 소개는 홈에서 확인해 주세요.'
  },
  en: {
    title: 'Subpath Laboratory | Apps & Games',
    description: 'Subpath Laboratory is a one-person app and game studio. Byeongyeokfit and Robin Black Hole are out now, and PENGULP and Bloom or Gloom are on the way.',
    skip: 'Skip to content', nav: ['Projects', 'About', 'Contact'],
    intro: 'App and game development',
    projects: 'Apps and games',
    app: {
      category: 'Study and workout planner', status: 'Out now', name: 'Byeongyeokfit',
      description: 'Pick a goal and it sets today\'s study and workout to fit the time you have. Made for people serving in the Korean military, with a separate mode for everyone else.',
      features: ['Discharge countdown, service progress and leave schedules', '240 exercises in 3D and short lessons in Korean history, languages and general knowledge', 'Certificates, benefits, local support and a community'],
      note: 'In Korean. An independent reference service, not an official military or government service.',
      link: 'Visit Byeongyeokfit', caption: 'Version 1.2.0 on the App Store · Sample data',
      alts: ['Byeongyeokfit home with a discharge countdown, service progress and upcoming events', 'Byeongyeokfit lessons: languages, certificates, general knowledge and fitness', 'Byeongyeokfit workout screen showing a barbell squat in 3D']
    },
    robin: {
      category: 'Pixel-art idle RPG', status: 'Out now', name: 'Robin Black Hole', subtitle: '의적 블랙홀',
      description: 'In this city, you pay a tax to use light. By day he sweeps the floors. By night he puts on his hat and steals the light back.',
      features: ['Day jobs, from dump janitor to executive', 'Nights spent fighting tower bosses on a live stream', '84 pieces of gear and comic cutscenes with moving panels'],
      note: 'Contains in-app purchases, including random items.',
      link: 'About Robin Black Hole', caption: 'Store artwork made from actual gameplay',
      alts: ['Robin Black Hole fighting a boss at night during a live stream', 'Robin Black Hole pulling in trash during a daytime fever', 'Robin Black Hole promoted from dump janitor to head cook to executive']
    },
    game: {
      category: 'Multiplayer party game', status: 'Coming to Steam on December 30', name: 'PENGULP',
      description: 'A game of freeze tag between a penguin team and a seal team. Up to 20 players can join one room, and bots fill the empty spots.',
      features: ['Freeze when a seal gets close; a teammate\'s touch sets you free', 'Seal King: one player becomes a huge seal and chases everyone', 'Sled races and penguin climbing'],
      note: 'Contains in-app purchases, including random items. The release date may change.',
      link: 'Visit PENGULP', caption: 'Actual gameplay',
      alts: ['PENGULP gameplay: a crowned Seal King chasing penguins through a snowy town']
    },
    bloom: {
      category: 'Habit tracker', status: ['Coming soon', 'Out now'], name: 'Bloom or Gloom',
      description: 'Record your habit once a day, and the 3D plant in the clay pot grows with you. What it is, you find out by growing it.',
      features: ['Dandelion, sunflower, rice, prickly pear and shiitake that change a little with every record', 'Clear, where a missed plant sleeps and waits, or Storm, where it withers', 'No account, records that stay on your device, and 32 languages'],
      note: 'Contains ads and in-app purchases.',
      link: 'About Bloom or Gloom', caption: 'Actual app screens · Sample data',
      alts: ['Bloom or Gloom today screen with a sunflower in bloom and the Record button', 'Bloom or Gloom telling that 21 records grew a dandelion', 'Bloom or Gloom specimen book with a finished sunflower and dandelion']
    },
    aboutTitle: 'About',
    about: `Subpath Laboratory is a one-person app and game studio run by ${publicName}.`,
    contactTitle: 'Contact', contact: 'For product questions and collaboration, reach us by email.',
    privacy: 'Privacy & content use', privacyTitle: 'Website notice',
    businessTitle: 'Business information',
    businessDetails: [
      ['Registered business name', 'Subpath Laboratory (서브패스 래버러토리)'],
      ['Representative', 'CHOI JAESEOK (최재석)'],
      ['Business registration number', '201-22-70135'],
      ['D-U-N-S Number', '697009647'],
      ['Business start date', 'July 22, 2026'],
      ['Business type', 'Sole proprietorship registered in South Korea']
    ],
    privacyIntro: 'This notice applies only to the Subpath Laboratory company website. Each app and game has its own privacy policy on its product website.',
    privacySections: [
      ['Website', 'There are no sign-up or contact forms, advertising or analytics scripts. GitHub Pages and Cloudflare process connection information, including IP addresses, to deliver and secure this website.'],
      ['Email inquiries', 'When you email us, we receive your sender address and message. Include only what is needed for your inquiry; do not send passwords, identity documents or other sensitive materials.'],
      ['Questions and related information', 'Please email us with questions about website privacy. External services linked from this site apply their own privacy policies.']
    ],
    contentTitle: 'Content use',
    contentUse: 'Search indexing and AI-assisted retrieval and summarization of public pages are permitted. Cite the original page with a link when quoting or summarizing. This permission is not a separate license to redistribute images, logos or code, commercialize them, or train AI models.',
    contentRights: 'Uses permitted by law and individual licenses remain unaffected. Third-party materials remain subject to their owners\' rights. Contact us below for other uses.',
    back: 'Back to the company site', notFound: 'Page not found.',
    notFoundBody: 'This page is unavailable or has moved. Visit our home page to learn about the studio and our projects.'
  }
};
