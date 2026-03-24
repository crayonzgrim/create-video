import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { z } from "zod";
import { IntroScene } from "../components/IntroScene";
import { ContentScene } from "../components/ContentScene";
import { OutroScene } from "../components/OutroScene";

const sectionSchema = z.object({
  heading: z.string(),
  content: z.string(),
  durationInSeconds: z.number(),
});

export const youtubeVideoSchema = z.object({
  title: z.string(),
  hook: z.string(),
  sections: z.array(sectionSchema),
  cta: z.string(),
});

type Props = z.infer<typeof youtubeVideoSchema>;

const INTRO_DURATION = 5 * 30; // 5초
const OUTRO_DURATION = 5 * 30; // 5초

export const YouTubeVideo: React.FC<Props> = ({
  title,
  hook,
  sections,
  cta,
}) => {
  const frame = useCurrentFrame();

  let currentFrame = INTRO_DURATION;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* 인트로 - 후킹 */}
      <Sequence from={0} durationInFrames={INTRO_DURATION}>
        <IntroScene title={title} hook={hook} />
      </Sequence>

      {/* 본론 섹션들 */}
      {sections.map((section, index) => {
        const sectionDuration = section.durationInSeconds * 30;
        const from = currentFrame;
        currentFrame += sectionDuration;

        return (
          <Sequence
            key={index}
            from={from}
            durationInFrames={sectionDuration}
          >
            <ContentScene
              heading={section.heading}
              content={section.content}
              sectionIndex={index}
            />
          </Sequence>
        );
      })}

      {/* 아웃트로 - CTA */}
      <Sequence from={currentFrame} durationInFrames={OUTRO_DURATION}>
        <OutroScene cta={cta} />
      </Sequence>
    </AbsoluteFill>
  );
};
