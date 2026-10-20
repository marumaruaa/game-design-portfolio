import type { Media } from './types';
export type ContributionMaterial = {
  title: string;
  description: string;
  media: Media[];
  before?: Media & { type: 'image' };
  after?: Media & { type: 'image' };
};
// public/ 내부 경로를 입력하세요. 빈 항목은 자료 준비 중으로 표시됩니다.
export const operation1Contributions: ContributionMaterial[] = [
  {
    "title": "게임 UI 개선 및 기능 연동",
    "description": "",
    "media": [
      {
        "type": "video",
        "src": "videos/operation-1/ui-integration.mp4",
        "alt": "게임 UI 개선 및 기능 연동 시연 영상"
      }
    ]
  },
  {
    "title": "멀티플레이 기능 구현 및 테스트",
    "description": "",
    "media": [
      {
        "type": "video",
        "src": "videos/operation-1/multiplayer-test.mp4",
        "alt": "멀티플레이 기능 구현 및 테스트 시연 영상"
      }
    ]
  },
  {
    "title": "총기 부착물 시스템 및 데미지 밸런스 기획",
    "description": "",
    "media": [
      {
        "type": "video",
        "src": "videos/operation-1/weapon-attachments-balance.mp4",
        "alt": "총기 부착물 시스템 및 데미지 밸런스 기획 시연 영상"
      }
    ]
  },
  {
    "title": "플레이어 무기 조작 시스템 연동",
    "description": "",
    "media": [
      {
        "type": "video",
        "src": "videos/operation-1/player-weapon-controls.mp4",
        "alt": "플레이어 무기 조작 시스템 연동 시연 영상"
      }
    ]
  },
  {
    "title": "엔딩 시네마틱 재생 조건 및 로직 구현",
    "description": "",
    "media": [
      {
        "type": "video",
        "src": "videos/operation-1/ending-cinematic-logic.mp4",
        "alt": "엔딩 시네마틱 재생 조건 및 로직 구현 시연 영상"
      }
    ]
  },
  {
    "title": "게임 출시를 위한 사업자등록 및 게임제작업 등록 절차",
    "description": "",
    "media": [
      {
        "type": "image",
        "src": "images/operation-1/game-registration-fee.png",
        "alt": "게임제작업 등록 수수료 납부 안내 화면"
      },
      {
        "type": "image",
        "src": "images/operation-1/game-production-certificate.png",
        "alt": "게임제작업 등록증"
      },
      {
        "type": "image",
        "src": "images/operation-1/business-registration-application.png",
        "alt": "사업자등록 신청 접수 현황"
      }
    ]
  },
  {
    "title": "게임 개선 및 업데이트",
    "description": "",
    "media": [
      {
        "type": "image",
        "src": "images/operation-1/update-store.png",
        "alt": "Steam 상점에 표시된 OPERATION 1 업데이트 소식"
      },
      {
        "type": "image",
        "src": "images/operation-1/update-notes.png",
        "alt": "시네마틱 건너뛰기, 도움말 및 오류 수정 업데이트 안내"
      },
      {
        "type": "image",
        "src": "images/operation-1/update-download.png",
        "alt": "Steam에서 OPERATION 1 업데이트를 다운로드하는 화면"
      }
    ]
  }
];
