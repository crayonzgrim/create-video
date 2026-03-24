import { interpolate, spring, SpringConfig } from "remotion";

// 부드러운 페이드인
export const fadeIn = (frame: number, startFrame = 0, duration = 20) =>
  interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateRight: "clamp",
  });

// 슬라이드 + 페이드
export const slideUp = (frame: number, startFrame = 0, distance = 40) => ({
  opacity: fadeIn(frame, startFrame),
  transform: `translateY(${interpolate(
    frame,
    [startFrame, startFrame + 20],
    [distance, 0],
    { extrapolateRight: "clamp" }
  )}px)`,
});

// 스프링 스케일
export const springScale = (
  frame: number,
  fps: number,
  delay = 0,
  config?: Partial<SpringConfig>
) =>
  spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 200, ...config },
  });

// 텍스트 길이 기반 프레임 수 계산 (한국어 기준 ~4글자/초)
export const textToFrames = (text: string, fps: number) => {
  const charsPerSecond = 4;
  const seconds = Math.max(3, text.length / charsPerSecond);
  return Math.ceil(seconds * fps);
};
