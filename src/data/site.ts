import type { Media } from './types';
export const site = {
  title: '조정훈 | Game Design Portfolio',
  description: '조정훈의 게임 기획 포트폴리오. Steam 출시작 OPERATION 1과 게임 개발 경험.',
  // true: 빈 상세 항목을 준비 중으로 표시 / false: 빈 항목을 숨김
  showPlaceholders: true,
  // 이미지 또는 영상 배경. 예: { type: 'video', src: 'videos/hero.mp4', alt: '소개 영상' }
  heroMedia: { type: 'image', src: 'images/hero-game.png', alt: '푸른 조명이 비추는 게임 속 실내 공간' } as Media | undefined,
  // 배포 후 사이트 전체 주소와 공유 이미지의 전체 주소를 입력하세요.
  url: '', ogImage: '',
};
