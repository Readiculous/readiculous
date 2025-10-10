// 내 책장을 채워줘 - Framer Motion 애니메이션 설정

import type { Variants } from 'framer-motion';

// 페이드인 + 위로 올라오는 애니메이션
export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 20 },
};

export const fadeInUpTransition = {
  duration: 0.5,
};

// 스케일 인 애니메이션
export const scaleIn: Variants = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.9, opacity: 0 },
};

export const scaleInTransition = {
  duration: 0.3,
};

// 책 뽑아내기 애니메이션 (3단계 프로세스)
export const bookPullOut: Variants = {
  initial: { z: 0, rotateY: 90 },
  animate: {
    z: 100,
    rotateY: 0,
    transition: {
      z: { duration: 0.3, ease: 'easeOut' },
      rotateY: { duration: 0.4, delay: 0.2, ease: 'easeInOut' },
    },
  },
  exit: {
    z: 0,
    rotateY: 90,
    transition: {
      rotateY: { duration: 0.3, ease: 'easeIn' },
      z: { duration: 0.2, delay: 0.2, ease: 'easeIn' },
    },
  },
};

// 책 확대 애니메이션
export const bookExpand: Variants = {
  initial: { scale: 1 },
  animate: {
    scale: 2.5,
    transition: { duration: 0.5, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }, // 커스텀 스프링 곡선
  },
  exit: {
    scale: 1,
    transition: { duration: 0.3, ease: 'easeInOut' },
  },
};

// 모달 배경 애니메이션
export const modalBackdrop: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const modalBackdropTransition = {
  duration: 0.2,
};

// 모달 콘텐츠 애니메이션
export const modalContent: Variants = {
  initial: { scale: 0.95, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    scale: 0.95,
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

// 자식 요소 순차 애니메이션
export const staggerContainer: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// 호버 시 확대 효과
export const hoverScale = {
  scale: 1.05,
  transition: { duration: 0.2 },
};

// 클릭 시 축소 효과
export const pressScale = {
  scale: 0.95,
};
