import React, { useEffect, useState } from "react";
import { AbsoluteFill, Sequence, continueRender, delayRender } from "remotion";
import projectContent from "../../../projects/umrah/umrah.json";
import { waitForFonts } from "../../shared/fonts";
import { UmrahContentContext } from "./content";
import {
  SceneHook,
  SceneReveal,
  SceneDays,
  SceneFlight,
  ScenePrice,
  SceneDates,
  SceneMakkah,
  SceneMadinah,
  SceneLandmarks,
  SceneReviewsIntro,
  SceneReviews,
  SceneGuidance,
  SceneClosing,
} from "./scenes";
import type { UmrahContent } from "./content";

const content = projectContent as UmrahContent;

export const UMRAH_FPS = 30;
const s = (seconds: number) => Math.round(seconds * UMRAH_FPS);

export const UMRAH_SCENES = [
  { key: "hook", duration: s(content.hookDurationSeconds), Component: SceneHook },
  { key: "reveal", duration: s(3), Component: SceneReveal },
  { key: "days", duration: s(5), Component: SceneDays },
  { key: "flight", duration: s(6), Component: SceneFlight },
  { key: "price", duration: s(5), Component: ScenePrice },
  { key: "dates", duration: s(6), Component: SceneDates },
  { key: "makkah", duration: s(18), Component: SceneMakkah },
  { key: "madinah", duration: s(18), Component: SceneMadinah },
  { key: "landmarks", duration: s(8), Component: SceneLandmarks },
  { key: "reviews-intro", duration: s(content.reviews.introDurationSeconds), Component: SceneReviewsIntro },
  { key: "reviews", duration: s(content.reviews.durationSeconds), Component: SceneReviews },
  { key: "guidance", duration: s(5), Component: SceneGuidance },
  { key: "closing", duration: s(6), Component: SceneClosing },
] as const;

export const UMRAH_TOTAL_DURATION_IN_FRAMES = UMRAH_SCENES.reduce(
  (sum, scene) => sum + scene.duration,
  0,
);

export const UmrahReel: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading Arabic font"));

  useEffect(() => {
    waitForFonts().then(() => continueRender(handle));
  }, [handle]);

  let from = 0;

  return (
    <UmrahContentContext.Provider value={content}>
      <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
        {UMRAH_SCENES.map(({ key, duration, Component }) => {
          const seqFrom = from;
          from += duration;
          return (
            <Sequence key={key} from={seqFrom} durationInFrames={duration}>
              <Component />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </UmrahContentContext.Provider>
  );
};
