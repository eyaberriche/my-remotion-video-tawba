import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import hotelProject from "../../../projects/hotel/hotel.json";
import { projectMedia } from "../../shared/utils/projectMedia";
import type { HotelCutaway } from "./hotelCutaways";

export const FPS = 30;
export const SCRIPT_AUDIO_DURATION_SECONDS = hotelProject.timing.scriptAudioDurationSeconds;
export const TALKING_HEAD_DURATION_SECONDS = hotelProject.timing.talkingHeadDurationSeconds;
export const OUTRO_DURATION_SECONDS = hotelProject.timing.outroDurationSeconds;

export const MAIN_DURATION_IN_FRAMES = Math.round(
  TALKING_HEAD_DURATION_SECONDS * FPS,
);
export const OUTRO_DURATION_IN_FRAMES = Math.round(
  OUTRO_DURATION_SECONDS * FPS,
);
export const TOTAL_DURATION_IN_FRAMES =
  MAIN_DURATION_IN_FRAMES + OUTRO_DURATION_IN_FRAMES;

const AUDIO_PLAYBACK_RATE =
  SCRIPT_AUDIO_DURATION_SECONDS / TALKING_HEAD_DURATION_SECONDS;
const HOTEL_CUTAWAYS: HotelCutaway[] = hotelProject.cutaways;
const HOTEL_VIDEO = projectMedia("hotel", "videos", hotelProject.media.hotelCutaway);
const TALKING_HEAD_VIDEO = projectMedia("hotel", "videos", hotelProject.media.talkingHead);
const AUDIO_FILE = projectMedia("hotel", "videos", hotelProject.media.audio);
const OUTRO_LOGO = projectMedia("hotel", "images", hotelProject.media.outroLogo);

const CoverVideo: React.FC<{ src: string; startFrom?: number; muted?: boolean }> = ({
  src,
  startFrom,
  muted,
}) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <OffthreadVideo
      src={src}
      muted={muted}
      startFrom={startFrom}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center",
      }}
    />
  </AbsoluteFill>
);

// The hotel cutaway source has its own logo + captions burned into the pixels.
// There is no clean source to fall back on, so instead of cropping (which
// would zoom in hard on an already-low-res 296x640 clip) we blur just the
// two bands where the burned-in logo/captions actually sit. Both bands are
// punched into ONE shared mask (rather than two separately-decoded video
// layers) because decoding the same clip 3x per frame (sharp + 2 blur
// copies) overloads this machine's 8GB RAM and crashes the render browser
// partway through - see the frame-743 crash in render logs. One blurred
// copy + a two-window mask cuts that back to 2 decodes per frame.
const REDACT_MASK = [
  "linear-gradient(to bottom",
  "black 0px", // logo strip: flush with the top edge, no top feather needed
  "black 246px",
  "transparent 300px", // -> gap: real footage, unblurred
  "transparent 1075px",
  "black 1126px", // caption strip: feathers in from both sides
  "black 1389px",
  "transparent 1440px)",
].join(", ");

const RedactedHotelVideo: React.FC<{ startFrom?: number }> = ({ startFrom }) => {
  const src = HOTEL_VIDEO;
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CoverVideo src={src} startFrom={startFrom} muted />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          overflow: "hidden",
          maskImage: REDACT_MASK,
          WebkitMaskImage: REDACT_MASK,
        }}
      >
        <OffthreadVideo
          src={src}
          startFrom={startFrom}
          muted
          style={{
            width,
            height,
            objectFit: "cover",
            objectPosition: "center",
            filter: "blur(28px)",
            transform: "scale(1.08)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const HotelCutawayLayer: React.FC = () => {
  return (
    <>
      {HOTEL_CUTAWAYS.map((cutaway, i) => {
        const from = Math.round(cutaway.fromSeconds * FPS);
        const durationInFrames = Math.round(cutaway.durationSeconds * FPS);
        const hotelStartFrame = Math.round(
          (cutaway.hotelClipStartSeconds ?? 0) * FPS,
        );
        return (
          <Sequence key={i} from={from} durationInFrames={durationInFrames}>
            <CrossfadeIn>
              <RedactedHotelVideo startFrom={hotelStartFrame} />
            </CrossfadeIn>
          </Sequence>
        );
      })}
    </>
  );
};

const CrossfadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeFrames = Math.min(10, Math.floor(durationInFrames / 4));
  const opacity = interpolate(
    frame,
    [0, fadeFrames, durationInFrames - fadeFrames, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, OUTRO_DURATION_IN_FRAMES], [0.92, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#120a02",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <Img
        src={OUTRO_LOGO}
        style={{ width: "70%", transform: `scale(${scale})` }}
      />
    </AbsoluteFill>
  );
};

export const AgencyPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Sequence durationInFrames={MAIN_DURATION_IN_FRAMES}>
        <CoverVideo src={TALKING_HEAD_VIDEO} muted />
        <HotelCutawayLayer />
        <Audio
          src={AUDIO_FILE}
          playbackRate={AUDIO_PLAYBACK_RATE}
          preservePitch
        />
      </Sequence>
      <Sequence from={MAIN_DURATION_IN_FRAMES} durationInFrames={OUTRO_DURATION_IN_FRAMES}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
