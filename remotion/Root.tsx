import { Composition } from "remotion";
import { YouTubeVideo, youtubeVideoSchema } from "./compositions/YouTubeVideo";
import { Thumbnail, thumbnailSchema } from "./compositions/Thumbnail";
import { StoryVideo, storyVideoSchema } from "./compositions/StoryVideo";
import { loadScenes, getTotalFrames } from "./utils/load-scenes";
import { loadDangunScenes, getDangunTotalFrames } from "./utils/load-scenes-dangun";
import { loadBrainScenes, getBrainTotalFrames } from "./utils/load-scenes-brain";
import { loadJumongScenes, getJumongTotalFrames } from "./utils/load-scenes-jumong";
import { loadDopamineScenes, getDopamineTotalFrames } from "./utils/load-scenes-dopamine";
import { loadOverthinkingScenes, getOverthinkingTotalFrames } from "./utils/load-scenes-overthinking";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  const scenes = loadScenes();
  const totalFrames = getTotalFrames(scenes, FPS);

  const dangunScenes = loadDangunScenes();
  const dangunTotalFrames = getDangunTotalFrames(dangunScenes, FPS);

  const brainScenes = loadBrainScenes();
  const brainTotalFrames = getBrainTotalFrames(brainScenes, FPS);

  const jumongScenes = loadJumongScenes();
  const jumongTotalFrames = getJumongTotalFrames(jumongScenes, FPS);

  const dopamineScenes = loadDopamineScenes();
  const dopamineTotalFrames = getDopamineTotalFrames(dopamineScenes, FPS);

  const overthinkingScenes = loadOverthinkingScenes();
  const overthinkingTotalFrames = getOverthinkingTotalFrames(overthinkingScenes, FPS);

  return (
    <>
      {/* Law of Attraction - Stick Figure Story Video */}
      <Composition
        id="LawOfAttraction"
        component={StoryVideo}
        schema={storyVideoSchema}
        defaultProps={{
          title: "The Law of Attraction — Imagination Is Weak, but Memory Is Powerful",
          scenes,
          bgmSrc: null,
        }}
        durationInFrames={totalFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* Dangun Myth - Korean Story Video */}
      <Composition
        id="DangunMyth"
        component={StoryVideo}
        schema={storyVideoSchema}
        defaultProps={{
          title: "The Myth of Dangun — The Birth of Korea",
          scenes: dangunScenes,
          bgmSrc: null,
          bgColor: "#1a1a1a",
        }}
        durationInFrames={dangunTotalFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* Jumong - Korean Historical Story */}
      <Composition
        id="JumongMyth"
        component={StoryVideo}
        schema={storyVideoSchema}
        defaultProps={{
          title: "Jumong — The Archer Who Built a Kingdom",
          scenes: jumongScenes,
          bgmSrc: null,
          bgColor: "#1a1a1a",
        }}
        durationInFrames={jumongTotalFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* Brain Delete Button - Psychology & Mind */}
      <Composition
        id="BrainDeleteButton"
        component={StoryVideo}
        schema={storyVideoSchema}
        defaultProps={{
          title: "Your Brain Has a Delete Button — Here's How to Use It",
          scenes: brainScenes,
          bgmSrc: null,
        }}
        durationInFrames={brainTotalFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* Dopamine Trap - Psychology & Mind */}
      <Composition
        id="DopamineTrap"
        component={StoryVideo}
        schema={storyVideoSchema}
        defaultProps={{
          title: "Why Nothing Feels Fun Anymore — The Dopamine Trap",
          scenes: dopamineScenes,
          bgmSrc: null,
        }}
        durationInFrames={dopamineTotalFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* Overthinking DMN - Psychology & Mind */}
      <Composition
        id="OverthinkingTrap"
        component={StoryVideo}
        schema={storyVideoSchema}
        defaultProps={{
          title: "Why You Can't Stop Overthinking — The Default Mode Network Trap",
          scenes: overthinkingScenes,
          bgmSrc: null,
        }}
        durationInFrames={overthinkingTotalFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* Legacy: text-only video */}
      <Composition
        id="YouTubeVideo"
        component={YouTubeVideo}
        schema={youtubeVideoSchema}
        defaultProps={{
          title: "Sample Video",
          hook: "This is the hook",
          sections: [
            {
              heading: "First Point",
              content: "Content goes here.",
              durationInSeconds: 30,
            },
          ],
          cta: "Subscribe and like!",
        }}
        durationInFrames={30 * 60}
        fps={FPS}
        width={1920}
        height={1080}
      />

      <Composition
        id="Thumbnail"
        component={Thumbnail}
        schema={thumbnailSchema}
        defaultProps={{
          title: "Sample Thumbnail",
          subtitle: "Subtitle text",
        }}
        durationInFrames={1}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
