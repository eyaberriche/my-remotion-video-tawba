import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import social from "../../assets/social.json";
import { BRAND } from "../../shared/brand";
import { arabicFontFamily, waitForFonts } from "../../shared/fonts";
import {
  IconBook,
  IconLantern,
  IconPhone,
} from "../../shared/icons";
import projectContent from "../../../projects/reels/reels.json";

type ReelStep = {
  key: string;
  title: string;
  shortText: string;
  visual: "ihram" | "talbiyah" | "tawaf" | "maqam" | "zamzam" | "sai" | "hair";
  durationSeconds: number;
};

type EducationalReelContent = {
  title: string;
  subtitle: string;
  introDurationSeconds: number;
  steps: ReelStep[];
  cta: { title: string; subtitle: string };
};

const content = projectContent as EducationalReelContent;
export const EDUCATIONAL_REEL_FPS = 30;
const s = (seconds: number) => Math.round(seconds * EDUCATIONAL_REEL_FPS);
const reelImage = (fileName: string) => staticFile(`reels/images/${fileName}`);

const FadeUp: React.FC<{ delay?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ delay = 0, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 20 });
  return <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`, ...style }}>{children}</div>;
};

const SceneShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 300], [1, 1.035], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(155deg, #FFFFFF 0%, #FBF7EE 58%, #F3E8CE 100%)", fontFamily: arabicFontFamily, direction: "rtl", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${drift})` }}>
        <div style={{ position: "absolute", top: -160, left: -140, width: 460, height: 460, borderRadius: "50%", background: "rgba(27,58,92,0.06)" }} />
        <div style={{ position: "absolute", bottom: -180, right: -160, width: 540, height: 540, borderRadius: "50%", background: "rgba(212,175,55,0.13)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: `linear-gradient(90deg, transparent, ${BRAND.gold}, transparent)` }} />
      {children}
    </AbsoluteFill>
  );
};

const ArabicTitle: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 58 }) => (
  <div style={{ color: BRAND.navy, fontSize: size, fontWeight: 900, lineHeight: 1.2 }}>{children}</div>
);

const KaabaIllustration: React.FC<{ progress?: number }> = ({ progress }) => {
  const frame = useCurrentFrame();
  const orbit = interpolate(frame % 180, [0, 180], [0, 360]);
  return (
    <div style={{ position: "relative", width: 680, height: 570, margin: "0 auto" }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: 50, height: 390, border: `3px solid rgba(212,175,55,0.55)`, borderRadius: "50%", transform: `rotateX(64deg) rotateZ(${orbit / 14}deg)` }} />
      <Img src={reelImage("kaaba-wikimedia.svg")} style={{ position: "absolute", left: "50%", top: 120, width: 300, height: 300, transform: "translateX(-50%)", objectFit: "contain", filter: "drop-shadow(0 24px 24px rgba(27,58,92,0.2))" }} />
      {[0, 1, 2, 3, 4, 5, 6].map((item) => {
        const angle = (item / 7) * Math.PI * 2 + (frame / 80);
        return <div key={item} style={{ position: "absolute", left: 318 + Math.cos(angle) * 260, top: 230 + Math.sin(angle) * 130, width: 28, height: 28, borderRadius: "50%", background: BRAND.teal, border: `3px solid ${BRAND.white}` }} />;
      })}
      {progress !== undefined && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", color: BRAND.gold, fontSize: 52, fontWeight: 900, direction: "ltr" }}>{progress} / 7</div>}
    </div>
  );
};

const Visual: React.FC<{ type: ReelStep["visual"] }> = ({ type }) => {
  const frame = useCurrentFrame();
  if (type === "tawaf") return <KaabaIllustration progress={Math.min(7, Math.floor(frame / 28) + 1)} />;
  if (type === "sai") return <SaiIllustration />;
  const visuals = {
    ihram: { asset: "ihram-pilgrim-original.svg", label: "Illustration ihram" },
    talbiyah: { asset: "pilgrim-walking-openmoji.svg", label: "Illustration marche" },
    maqam: { asset: ["meditation-openmoji.svg", "prayer-hands-openmoji.svg"], label: "Illustration prière" },
    zamzam: { asset: "water-openmoji.svg", label: "Illustration eau" },
    hair: { asset: "scissors-openmoji.svg", label: "Illustration coupe" },
  };
  const visual = visuals[type];
  const scale = interpolate(frame, [0, 24], [0.86, 1], { extrapolateRight: "clamp" });
  const assets = Array.isArray(visual.asset) ? visual.asset : [visual.asset];
  return <div style={{ height: 570, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, transform: `scale(${scale})` }}>{assets.map((asset) => <Img key={asset} src={reelImage(asset)} alt={visual.label} style={{ width: type === "ihram" ? 300 : 220, height: 320, objectFit: "contain" }} />)}</div>;
};

const SaiIllustration = () => {
  const frame = useCurrentFrame();
  const p = (Math.floor(frame / 30) % 7) + 1;
  return <div style={{ height: 570, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 35 }}><div style={{ display: "flex", alignItems: "center", gap: 30 }}><div style={{ width: 150, height: 180, borderRadius: "45% 45% 12% 12%", background: BRAND.navy, display: "flex", alignItems: "center", justifyContent: "center", color: BRAND.gold, fontSize: 30, fontWeight: 900 }}>الصفا</div><div style={{ width: 300, height: 8, background: BRAND.gold, position: "relative" }}><Img src={reelImage("pilgrim-walking-openmoji.svg")} style={{ position: "absolute", left: `${((p - 1) / 6) * 85}%`, top: -70, width: 92, height: 92, objectFit: "contain" }} /></div><div style={{ width: 150, height: 180, borderRadius: "45% 45% 12% 12%", background: BRAND.teal, display: "flex", alignItems: "center", justifyContent: "center", color: BRAND.white, fontSize: 30, fontWeight: 900 }}>المروة</div></div><div style={{ color: BRAND.gold, fontSize: 52, fontWeight: 900, direction: "ltr" }}>{p} / 7</div></div>;
};

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const p = spring({ frame, fps: 30, config: { damping: 12, mass: 0.7 } });
  return <SceneShell><AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}><FadeUp><ArabicTitle size={76}>{content.title}</ArabicTitle></FadeUp><FadeUp delay={14} style={{ marginTop: 28, color: BRAND.gold, fontSize: 38, fontWeight: 700 }}>{content.subtitle}</FadeUp><div style={{ marginTop: 42, opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})` }}><Img src={reelImage("kaaba-wikimedia.svg")} style={{ width: 180, height: 180, objectFit: "contain" }} /></div></AbsoluteFill></SceneShell>;
};

const StepScene: React.FC<{ step: ReelStep }> = ({ step }) => (
  <SceneShell><AbsoluteFill style={{ padding: "100px 78px 90px" }}><FadeUp style={{ textAlign: "right" }}><div style={{ color: BRAND.gold, fontSize: 26, fontWeight: 800 }}>المرحلة {step.key === "tawaf" ? "3" : step.key === "sai" ? "6" : ""}</div><ArabicTitle size={56}>{step.title}</ArabicTitle><div style={{ marginTop: 20, fontSize: 32, color: BRAND.charcoal, fontWeight: 600 }}>{step.shortText}</div></FadeUp><div style={{ marginTop: 70 }}><Visual type={step.visual} /></div></AbsoluteFill></SceneShell>
);

const CtaScene: React.FC = () => <SceneShell><AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "100px 80px" }}><FadeUp style={{ textAlign: "center" }}><ArabicTitle size={58}>{content.cta.title}</ArabicTitle><div style={{ marginTop: 22, color: BRAND.gold, fontSize: 34, fontWeight: 700 }}>{content.cta.subtitle}</div><Img src={reelImage("kaaba-wikimedia.svg")} style={{ width: 150, height: 150, margin: "28px auto 0", objectFit: "contain" }} /><div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start", direction: "ltr", textAlign: "left", color: BRAND.navy, fontSize: 31, fontWeight: 800 }}><div style={{ display: "flex", alignItems: "center", gap: 16 }}><IconPhone size={40} color={BRAND.gold} /><span>{social.phoneNumbers.join("  |  ")}</span></div><div style={{ display: "flex", alignItems: "center", gap: 16 }}><IconBook size={40} color={BRAND.gold} /><span>{social.instagram}</span></div><div style={{ display: "flex", alignItems: "center", gap: 16 }}><IconLantern size={40} color={BRAND.gold} /><span>{social.facebook}</span></div></div></FadeUp></AbsoluteFill></SceneShell>;

export const EDUCATIONAL_REEL_SCENES = [
  { key: "intro", duration: s(content.introDurationSeconds), Component: IntroScene },
  ...content.steps.map((step) => ({ key: step.key, duration: s(step.durationSeconds), Component: () => <StepScene step={step} /> })),
  { key: "cta", duration: s(10), Component: CtaScene },
] as const;

export const EDUCATIONAL_REEL_TOTAL_DURATION_IN_FRAMES = EDUCATIONAL_REEL_SCENES.reduce(
  (sum, scene) => sum + scene.duration,
  0,
);

export const EducationalUmrahReel: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading Arabic font"));
  useEffect(() => { waitForFonts().then(() => continueRender(handle)); }, [handle]);
  let from = 0;
  return <>{EDUCATIONAL_REEL_SCENES.map(({ key, duration, Component }) => { const seqFrom = from; from += duration; return <Sequence key={key} from={seqFrom} durationInFrames={duration}><Component /></Sequence>; })}</>;
};
