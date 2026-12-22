import { operation1Contributions } from './operation1Contributions';
import type { Project, Section } from './types';
// 이전 게임은 createProject({ ... })로 추가하면 상세 페이지의 기본값도 자동 생성됩니다.
// 제목이 같으면 서로 다른 slug를 추가해 주세요. 배열 순서가 카드 순서입니다.
export function createProject(input: Pick<Project, 'title' | 'year' | 'genre' | 'description' | 'status'> & Partial<Project>): Project {
  return {
    slug: input.title.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, ''),
    subtitle: '', engine: '', platform: '', period: '', team: '', role: '', steam: '',
    sections: [{id:'overview',title:'Project Overview',subtitle:'프로젝트 개요',text:input.description}],
    gallery: [], teamContributions: [], myContributions: [],
    ...input,
  };
}
// 배열 순서대로 OTHER PROJECTS에 표시됩니다. slug는 영문 소문자/숫자/하이픈으로 고유하게 정하세요.
// public/images/a.webp 파일 → src: 'images/a.webp' (맨 앞 / 없이 작성)
const featuredSections: Section[] = [
  {id:'overview',title:'Project Overview',subtitle:'프로젝트 개요',text:`OPERATION 1은 Unreal Engine 5를 기반으로 개발한 2인 협동 멀티플레이 FPS 졸업작품입니다.
플레이어는 좀비로 가득한 시설에서 서로 협력하여 총 6개의 핵연료를 봉인하고, 최종 탈출 지점까지 생존하는 것을 목표로 합니다.
졸업작품으로 개발을 시작해 Steam 정식 출시까지 이어졌으며, 멀티플레이 기능 구현과 UI 개선 기획, 게임 테스트에 참여했습니다.
또한 출시 이후에는 Steam 이용자 리뷰와 피드백을 바탕으로 게임의 문제점을 파악하고 개선 사항을 반영하며, 실제 이용자 관점에서 게임의 완성도를 높이는 경험을 쌓았습니다.`},
  {id:'contributions',title:'Project Roles',subtitle:'프로젝트 역할 분담',text:''},
  {id:'launch-results',title:'Launch Results & Player Insights',subtitle:'Steam 출시 성과 및 이용자 현황',text:`OPERATION 1은 2026년 7월 7일 Steam에 정식 출시되었으며, 2026년 11월 25일 기준 누적 다운로드 636건, 위시리스트 등록 418건을 기록했습니다. 위시리스트 전환율은 37.1%로 Steam 평균을 상회했으며, 러시아, 중국, 미국 등 다양한 국가에서 다운로드가 이루어졌습니다.

Steamworks를 통한 게임 등록부터 정식 출시까지의 전 과정을 단독으로 담당했습니다. 출시 이후에는 국가별 다운로드 현황과 위시리스트 전환율, 이용자 리뷰를 확인하며 게임에 대한 반응을 분석했습니다. 이를 바탕으로 이용자 피드백을 게임 개선 및 업데이트에 반영하며 출시 이후의 운영 과정까지 경험했습니다.`,
    images:[
      {type:'image',src:'images/operation-1/steam-downloads.png',alt:'Steamworks 지역별 다운로드 현황, 총 다운로드 636',caption:'지역별 다운로드 현황 · 2026.11.25 기준'},
      {type:'image',src:'images/operation-1/steam-wishlists.png',alt:'Steamworks 위시리스트 현황, 누적 등록 418건, 구매 및 활성화 155건, 현재 위시리스트 179건, 전환율 37.1%',caption:'위시리스트 현황 · 2026.11.25 기준'},
    ],
  },
  {id:'results',title:'Results & Retrospective',subtitle:'결과와 회고',text:`OPERATION 1을 2026년 7월 7일 Steam에 정식 출시하며, 기획 단계의 아이디어를 실제 이용자가 플레이할 수 있는 결과물로 완성했습니다.
처음에는 생각했던 기능을 구현하는 것에 집중했지만, 프로젝트를 마무리하면서 기능의 구현 여부보다 각각의 요소가 얼마나 자연스럽게 연결되고 일관된 재미를 전달하는지가 중요하다는 것을 배웠습니다.
완성된 결과물에 대한 성취감도 있었지만, 게임의 콘텐츠 구성과 플레이 동기, 몰입감 측면에서는 아쉬움이 남았습니다. 이러한 경험은 앞으로 게임을 기획할 때 무엇을 우선적으로 고려해야 하는지 판단하는 기준이 되었습니다.
현재는 기존 작품의 연장선이 아닌 새로운 콘셉트와 플레이 경험을 중심으로 개인 프로젝트를 개발하고 있습니다. 익숙한 방식에 머무르기보다 새로운 아이디어를 실험하고 직접 구현하며, 기획의 가능성을 넓혀가고자 합니다.`},
];
export const projects: Project[] = [
  createProject({
    slug:'hamjji-hangadeuk', title:'햄찌가 한가득', featured:true,
    subtitle:'두 마리를 합쳐 새로운 햄찌를 만나는 모바일 퍼즐',
    year:'2026', genre:'합성 퍼즐', engine:'Unity 6', platform:'iOS', team:'1인 개발', role:'게임 기획 및 개발',
    status:'App Store 정식 출시', appStore:'https://apps.apple.com/kr/app/%ED%96%84%EC%B0%8C%EA%B0%80-%ED%95%9C%EA%B0%80%EB%93%9D/id6848496058', github:'https://github.com/marumaruaa/hamjji-hangadeuk',
    description:'햄찌를 떨어뜨려 같은 단계끼리 합치고, 도감에 모은 햄찌와 함께 노는 모바일 게임입니다.',
    sections:[
      {id:'overview',title:'Game Design',subtitle:'손가락 하나로 조작하는 합성 퍼즐',
        text:'혼자 기획부터 개발까지 맡아, 한 손으로 즐길 수 있는 합성 퍼즐을 만들었습니다.\n사육장을 누른 채 좌우로 움직여 햄찌를 놓을 위치를 정하고, 손을 떼면 햄찌가 떨어집니다. 같은 단계의 햄찌 두 마리가 만나면 한 단계 큰 햄찌가 됩니다.\n첫 세 마리는 주황색 두 마리와 흰색 한 마리로 순서를 고정했습니다. 처음 두 마리로 합성을 익히고, 세 번째부터는 다음 햄찌를 어디에 놓을지 고민하게 됩니다.'},
      {id:'balance',title:'Difficulty',subtitle:'점수가 오를수록 줄어드는 도움',
        text:'초반에는 사육장에 있는 햄찌 중 위가 비어 있어 바로 합칠 수 있는 단계를 우선 추첨합니다. 점수가 오르면 이 확률을 낮추고, 화면에 이미 보여 준 다음 햄찌는 바꾸지 않습니다.',
        items:['0~29점 · 우선 추첨 70%','30~99점 · 45%','100~249점 · 20%','250점 이상 · 1~4단계 균등 추첨']},
      {id:'rules',title:'Game Systems',subtitle:'합성이 끝나는 순간과 다시 쌓이는 순간',
        text:'최대 크기인 11단계 햄찌 두 마리가 만나면 둘 다 사라지고 기본 66점에 연쇄 보너스를 더합니다. 큰 햄찌가 차지하던 공간이 비면서 위에 쌓인 햄찌들이 다시 떨어집니다. 위험선을 잠깐 넘는 것만으로 게임이 끝나지 않도록, 선 위에 쌓인 상태가 1.6초 동안 이어질 때만 종료합니다.'},
      {id:'room',title:'Collection',subtitle:'도감에서 만난 친구와 보내는 ‘햄찌의 하루’',
        text:'프로필에서 해금한 햄찌가 지내는 방에 들어갈 수 있습니다. 퍼즐에서는 손을 놓으면 햄찌가 떨어지지만, 방에서는 0.3초간 길게 눌러 원하는 장소에 데려다 놓을 수 있습니다. 방에서 놀아도 점수와 해금 상태는 그대로 유지됩니다.',
        items:['벚꽃 정원 · 그네에 태우거나 돗자리와 연못으로 옮기기','캠핑장 · 모닥불 곁에서 놀고 밤하늘의 별똥별 찾기','은하수 놀이터 · 행성 궤도를 돌고 로켓 타기','바닷속 · 조개에 햄찌를 올려 진주 왕관 씌우기']},
      {id:'release',title:'App Store',subtitle:'iOS 버전 정식 출시',
        text:'2026년 12월, ‘햄찌가 한가득’ iOS 버전을 App Store에 정식 출시했습니다. 스토어용 스크린샷에는 합성 플레이와 도감, 배경 선택, 캠핑장에서의 상호작용을 담았습니다.'}
    ]
  }),
  {
    slug:'operation-1',title:'OPERATION 1',subtitle:'협력하지 않으면 살아남을 수 없다',
    genre:'2인 협동 멀티플레이 FPS',engine:'Unreal Engine 5.7.4',platform:'PC / Steam',status:'출시 완료',
    year:'',period:'',team:'',role:'',description:'Unreal Engine 5.7.4로 개발하고 Steam에 출시한 2인 협동 FPS',
    featured:true,visible:true,steam:'https://store.steampowered.com/app/4868590/operation/',github:'',
    // Steam 공식 스트리밍 주소. 영상 교체 시 이 주소와 poster를 함께 변경하세요.
    trailer: { type:'video', src:'https://video.akamai.steamstatic.com/store_trailers/4868590/1708362522/fd55ab38912683fb2d6757d212049dc862a188bf/1781788604/hls_264_master.m3u8?t=1782203830', alt:'OPERATION 1 시네마틱 트레일러', poster:'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/257361837/dd1192895f8ce891c0969f712a29129dd21b4ab8/movie_600x337.jpg?t=1782203830' },
    cover: {type:'image',src:'images/operation-1/featured-stairwell.png',alt:'OPERATION 1의 푸른 조명 아래 시설 계단과 출입구'},
    sections:featuredSections, gallery:[],
    // 다른 팀원이 담당한 작업과 팀 전체가 함께한 작업을 구분합니다.
    otherContributions:[
      '게임 레벨 디자인 및 맵 제작',
      '인트로 및 엔딩 시네마틱 제작',
      '좀비 AI 및 전투 시스템 개발',
      '게임 환경 구성 및 에셋 배치',
    ],
    teamContributions:[
      '게임 전체 기획 및 주요 시스템 구성',
      '게임 세계관과 스토리 기획',
    ],
    myContributions: operation1Contributions.map(item => item.title),
  },
  createProject({
    slug:'real-or-fake', visible:false, title:'REAL OR FAKE',
    year:'2026', genre:'미스터리 / 추리 / 시뮬레이션 / 어드벤처', engine:'Unreal Engine 5',
    status:'개발 진행 중 (In Development)', period:'2026.11 ~ 2027.02 (예정)',
    team:'1명 · 개인 프로젝트', role:'게임 기획, 시스템 구현, 모델링, 레벨 디자인, 디버깅',
    description:'과거 미제사건의 현장을 시뮬레이션으로 재현하고, 증거와 인물의 진술을 바탕으로 사건의 진실을 추적하는 미스터리 추리 어드벤처 게임',
    screenshots:[
      {src:'images/real-or-fake/corridor.png', alt:'복싱장과 시설관리구역 표지판이 보이는 지하 복도'},
      {src:'images/real-or-fake/storage.png', alt:'선반과 상자가 있는 창고'},
      {src:'images/real-or-fake/central-court.png', alt:'지하 중앙상가와 점포 안내판'},
      {src:'images/real-or-fake/office.png', alt:'사무실 책상 위의 모니터와 사건 기록 자료'},
    ],
    sections:[
      {id:'overview',title:'Project Overview',subtitle:'프로젝트 소개',text:"REAL OR FAKE는 미스터리한 미제사건을 수사하는 탐정 시뮬레이션 게임입니다.\n\n플레이어는 탐정이 되어 과거 사건의 기록을 분석하고, 시뮬레이션을 통해 사건 당시의 공간으로 진입합니다. 재현된 사건 현장을 자유롭게 탐색하며 증거를 수집하고, 등장인물의 진술과 사건의 시간대를 비교하여 숨겨진 진실과 범인을 찾아가는 것을 목표로 합니다.\n\n단순한 현장 탐색을 넘어 플레이어의 조사 순서, 발견한 증거, 인물과의 대화에 따라 수사 과정이 달라지는 게임을 개발하고 있습니다."},
      {id:'tools',title:'Development Environment',subtitle:'개발 환경',text:'',items:['개발 형태: 개인 프로젝트','사용 엔진: Unreal Engine 5','사용 언어: C++','사용 도구: OpenAI Codex, MCP, Blender']},
      {id:'features',title:'Key Features',subtitle:'주요 구현 기능',text:'',groups:[
        {title:'사건 현장 시뮬레이션',items:['사무실과 사건 현장을 연결하는 포탈 및 공간 이동 시스템','과거 사건을 재현한 탐색형 레벨 구성']},
        {title:'플레이어 조작 및 시점 전환',items:['1인칭과 3인칭 실시간 시점 전환','오브젝트 상호작용 시스템','근접 공격, 연속 콤보 및 회피 시스템']},
        {title:'레벨 디자인 및 환경 제작',items:['2014년 11월 한국 주상복합 상가 환경 구현','복싱장, 서점, 카페, 휴대전화 매장 등 다양한 탐색 공간 제작','시대적 배경을 반영한 간판, 광고, 가구 및 소품 배치','플레이어 이동 동선, 충돌 및 NavMesh 구성']},
      ]},
      {id:'roadmap',title:'Development Roadmap',subtitle:'향후 개발 방향',text:'',items:['NPC 대화 및 목격자 진술 시스템','발견한 증거와 시간대에 따른 대화 변화','증거 수집 및 사건 기록 시스템','사건 재구성 및 범인 추리 시스템','다양한 미제사건을 기반으로 한 에피소드 구성']},
    ],
  }),
  // YouTube 제목을 기준으로 등록했습니다. 연도·장르·개발 상태는 확인 후 입력하세요.
  createProject({
    slug:'jam-survivor', title:'Jam Survivor', year:'', genre:'2D 서바이벌', engine:'Unity C#', status:'',
    role:'게임 기획 및 시스템 디자인', team:'3명',
    sections:[{id:'overview',title:'Game Introduction',subtitle:'게임 소개',text:'제한된 시야에서 적을 상대하며 생존하는 2D 액션 게임'}],
    description:'게임잼 프로젝트 소개 영상\n게임잼 주제: 잼, 버스, 밤', thumbnail:'',
    youtube:'https://www.youtube.com/watch?v=nqslxGDFWMI',
  }),
  createProject({
    slug:'da-eat-spider', title:'DaEatSpider', year:'', genre:'2D 퍼즐 / 전략', engine:'Unity C#', status:'',
    role:'게임 기획', team:'2명',
    sections:[{id:'overview',title:'Game Introduction',subtitle:'게임 소개',text:'알고리즘을 활용한 2D 게임'}],
    description:'알고리즘 프로젝트 소개 영상', thumbnail:'',
    youtube:'https://www.youtube.com/watch?v=Xwq9kFbvzFc',
  }),
  createProject({
    slug:'politics-war-ar-arena', title:'POLITICS WAR: AR ARENA', year:'', genre:'AR 대전 게임', engine:'Unity C#', status:'',
    role:'게임 기획', team:'2명',
    sections:[{id:'overview',title:'Game Introduction',subtitle:'게임 소개',text:'정치인을 소재로 한 AR 대전 게임'}],
    description:'지능형혼합현실 프로젝트 소개영상', thumbnail:'',
    youtube:'https://www.youtube.com/watch?v=EpF46uLdUSQ',
  }),
  createProject({
    slug:'coupang-master', title:'쿠팡 마스터', year:'', genre:'2D 캐주얼 게임', engine:'C++ · SDL', status:'',
    role:'게임 기획 및 시스템 기획', team:'3명',
    sections:[{id:'overview',title:'Game Introduction',subtitle:'게임 소개',text:'SDL을 활용하여 제작한 2D 캐주얼 게임'}],
    description:'게임객체지향프로그래밍 프로젝트 소개 영상', thumbnail:'',
    youtube:'https://www.youtube.com/watch?v=GzzyulRr28E',
  }),
  createProject({
    slug:'halloween-sandwich', title:'할로윈 샌드위치', year:'', genre:'텍스트 기반 게임', engine:'C++', status:'',
    role:'게임 기획', team:'3명',
    sections:[{id:'overview',title:'Game Introduction',subtitle:'게임 소개',text:'C++로 제작한 게임 자료구조 프로젝트'}],
    description:'게임자료구조 프로젝트 소개 영상', thumbnail:'',
    youtube:'https://www.youtube.com/watch?v=sp33lttG7KM&t=241s',
  }),
  createProject({
    slug:'dungeon-escape', title:'던전탈출게임', year:'', genre:'텍스트 기반 RPG', engine:'C · Linux', status:'',
    role:'게임 기획 및 개발', team:'3명',
    sections:[{id:'overview',title:'Game Introduction',subtitle:'게임 소개',text:'C언어로 제작한 텍스트 기반 던전 탐험 RPG'}],
    description:'게임서버프로그래밍 프로젝트 소개 영상', thumbnail:'',
    youtube:'https://www.youtube.com/watch?v=d1HbFzQMTyA',
  }),
  createProject({
    slug:'lost-us', title:'LOST US', year:'', genre:'텍스트 기반 추리 게임', engine:'Python', status:'',
    role:'게임 기획 및 개발', team:'4명',
    sections:[{id:'overview',title:'Game Introduction',subtitle:'게임 소개',text:'Python으로 제작한 텍스트 기반 추리 게임'}],
    description:'게임프로그래밍입문 프로젝트 소개 영상', thumbnail:'',
    youtube:'https://www.youtube.com/watch?v=yLC_p3btVDw',
  }),
];




