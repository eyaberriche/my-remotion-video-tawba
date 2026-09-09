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
  SceneMakkah,
  SceneMadinah,
  SceneLandmarks,
  SceneGuidance,
  SceneClosing,
} from "./scenes";
import type { UmrahContent } from "./content";

const content = projectContent as UmrahContent;

export const UMRAH_FPS = 30;
const s = (seconds: number) => Math.round(seconds * UMRAH_FPS);

// Durations are placeholders (no voice-over recorded yet) — tweak these
// once the real voice track is in CapCut so each visual keeps pace with it.
export const UMRAH_SCENES = [
  { key: "hook", duration: s(4.5), Component: SceneHook },
  { key: "reveal", duration: s(2.5), Component: SceneReveal },
  { key: "days", duration: s(4), Component: SceneDays },
  { key: "flight", duration: s(5), Component: SceneFlight },
  { key: "price", duration: s(3), Component: ScenePrice },
  { key: "makkah", duration: s(5), Component: SceneMakkah },
  { key: "madinah", duration: s(5), Component: SceneMadinah },
  { key: "landmarks", duration: s(5), Component: SceneLandmarks },
  { key: "guidance", duration: s(4), Component: SceneGuidance },
  { key: "closing", duration: s(3.5), Component: SceneClosing },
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
