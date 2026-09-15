import { Composition } from "remotion";
import {
  UmrahReel,
  UMRAH_FPS,
  UMRAH_TOTAL_DURATION_IN_FRAMES,
} from "./templates/umrah/UmrahReel";
import {
  EducationalUmrahReel,
  EDUCATIONAL_REEL_FPS,
  EDUCATIONAL_REEL_TOTAL_DURATION_IN_FRAMES,
} from "./templates/reels/EducationalUmrahReel";

export const MyComposition = () => {
  return (
    <>
      <Composition
        id="UmrahReel"
        component={UmrahReel}
        durationInFrames={UMRAH_TOTAL_DURATION_IN_FRAMES}
        fps={UMRAH_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="EducationalUmrahReel"
        component={EducationalUmrahReel}
        durationInFrames={EDUCATIONAL_REEL_TOTAL_DURATION_IN_FRAMES}
        fps={EDUCATIONAL_REEL_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
