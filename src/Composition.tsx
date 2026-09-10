import { Composition } from "remotion";
import {
  UmrahReel,
  UMRAH_FPS,
  UMRAH_TOTAL_DURATION_IN_FRAMES,
} from "./templates/umrah/UmrahReel";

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
    </>
  );
};
