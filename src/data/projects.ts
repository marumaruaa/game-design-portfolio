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
  {id:'results',title:'Results & Retrospective',subtitle:'결과와 회고',text:`OPERATION 1을 졸업작품으로 개발하여 2026년 7월 7일 Steam에 정식 출시했습니다.
개발 과정에서 멀티플레이 기능 구현과 UI 개선 기획, 게임 테스트를 경험하며 게임의 완성도를 높이는 과정에 참여했습니다.
특히 Steam 출시를 단독으로 진행하고, 출시 이후 이용자들의 리뷰와 피드백을 직접 확인하며 개선 사항을 업데이트에 반영했습니다.
이번 프로젝트를 통해 게임은 단순히 개발하고 출시하는 것으로 끝나는 것이 아니라, 실제 플레이어의 입장에서 불편한 점을 발견하고 지속적으로 개선하는 과정이 중요하다는 것을 깨달았습니다.
또한 개발자의 의도와 실제 플레이어가 느끼는 경험은 다를 수 있다는 점을 배웠으며, 게임 기획 단계부터 이용자의 입장을 고려하는 것이 얼마나 중요한지 알게 되었습니다.
이러한 경험을 바탕으로 OPERATION 1에서 아쉬웠던 부분을 보완하고, 세계관과 스토리를 확장한 후속작 OPERATION 2를 개발하고 있습니다.
OPERATION 2에서는 기존의 2인 협동 방식에서 싱글플레이 중심으로 방향을 변경하고, 새로운 배경과 스토리를 통해 플레이어가 더욱 몰입할 수 있는 게임을 만드는 것을 목표로 하고 있습니다.`},
];
export const projects: Project[] = [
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
    slug:'real-or-fake', title:'REAL OR FAKE',
    year:'2026', genre:'심리 스릴러 / 액션 / 어드벤처', engine:'Unreal Engine 5',
    status:'개발 진행 중 (In Development)', period:'2026.11 ~ 2027.02 (예정)',
    team:'1명 · 개인 프로젝트', role:'게임 기획, 시스템 구현, 모델링, 레벨 디자인, 디버깅',
    description:'영상의 진위를 판별하고, 그 결과에 따라 현실과 가상의 경계를 넘나드는 심리 스릴러 게임',
    // 추후 이미지 경로와 YouTube URL을 입력하면 Coming Soon 대신 표시됩니다.
    thumbnail:'', youtube:'', mediaComingSoon:true,
    sections:[
      {id:'overview',title:'Project Overview',subtitle:'프로젝트 소개',text:'인터넷 영상의 진위를 판별하는 기관의 직원이 되어 다양한 사건을 조사하고, 판별 결과에 따라 새로운 공간으로 이동하며 이야기를 풀어나가는 게임입니다.\n\nOpenAI Codex와 Unreal Engine, Blender의 MCP를 연동하여 AI 기반 개발 환경을 구축하고, 게임 기획부터 시스템 구현, 모델링, 레벨 디자인, 디버깅까지 개인적으로 진행하고 있습니다.'},
      {id:'tools',title:'Development Environment',subtitle:'개발 환경',text:'',items:['개발 형태: 개인 프로젝트','사용 엔진: Unreal Engine 5','사용 언어: C++','사용 도구: OpenAI Codex, MCP, Blender']},
      {id:'features',title:'Key Features',subtitle:'주요 구현 기능',text:'',items:['CCTV 영상 재생, 배속 조절 및 구간 탐색 시스템','영상 진위 판별 및 정답 처리 시스템','판별 결과에 따른 포탈 생성 및 맵 이동','오브젝트 상호작용 및 카메라 연출','AI 기반 3D 모델링 및 레벨 디자인']},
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




