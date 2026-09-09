import { Composition } from "remotion";
import { AgencyPromo, FPS, TOTAL_DURATION_IN_FRAMES } from "./templates/hotel/AgencyPromo";
import {
  UmrahReel,
  UMRAH_FPS,
  UMRAH_TOTAL_DURATION_IN_FRAMES,
} from "./templates/umrah/UmrahReel";

export const MyComposition = () => {
  return (
    <>
      <Composition
        id="AgencyPromo"
        component={AgencyPromo}
        durationInFrames={TOTAL_DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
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
