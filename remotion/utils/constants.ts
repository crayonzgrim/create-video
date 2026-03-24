// 영상 기본 설정
export const VIDEO_CONFIG = {
  FPS: 30,
  WIDTH: 1920,
  HEIGHT: 1080,
} as const;

export const SHORTS_CONFIG = {
  FPS: 30,
  WIDTH: 1080,
  HEIGHT: 1920,
} as const;

// 타이밍 (프레임 단위)
export const TIMING = {
  INTRO_DURATION: 5 * VIDEO_CONFIG.FPS,
  OUTRO_DURATION: 5 * VIDEO_CONFIG.FPS,
  TRANSITION_DURATION: 15, // 0.5초
} as const;

// 색상 팔레트
export const COLORS = {
  BG_PRIMARY: "#0a0a0a",
  BG_GRADIENT_START: "#1a1a2e",
  BG_GRADIENT_END: "#16213e",
  TEXT_PRIMARY: "#ffffff",
  TEXT_SECONDARY: "#cccccc",
  ACCENT_RED: "#ff6b6b",
  ACCENT_GOLD: "#ffd700",
  YOUTUBE_RED: "#ff0000",
} as const;
