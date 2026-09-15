import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../../shared/brand";
import { arabicFontFamily } from "../../shared/fonts";
import {
  IconCrescentMosque,
  IconDome,
  IconGuide,
  IconFacebook,
  IconInstagram,
  IconLantern,
  IconPlane,
  IconPhone,
  IconStar,
  IconTikTok,
  IconWalk,
} from "../../shared/icons";
import social from "../../assets/social.json";
import { projectMedia } from "../../shared/utils/projectMedia";
import { useUmrahContent } from "./content";

// ---------- shared building blocks ----------

export const FadeUp: React.FC<{
  delay?: number;
  distance?: number;
  durationInFrames?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, distance = 26, durationInFrames = 18, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, mass: 0.6 },
    durationInFrames,
  });
  const opacity = interpolate(p, [0, 1], [0, 1]);
  const translateY = interpolate(p, [0, 1], [distance, 0]);
  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)`, ...style }}>
      {children}
    </div>
  );
};

export const SceneBackground: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 260], [1, 1.045], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(160deg, #FFFFFF 0%, #FBF7EE 55%, #F3E8CE 100%)",
        fontFamily: arabicFontFamily,
        direction: "rtl",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ transform: `scale(${drift})` }}>
        <div
          style={{
            position: "absolute",
            top: -130,
            left: -130,
            width: 440,
            height: 440,
            borderRadius: "50%",
            background: "rgba(27,58,92,0.055)",
            filter: "blur(6px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -150,
            right: -150,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "rgba(212,175,55,0.12)",
            filter: "blur(6px)",
          }}
        />
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, transparent, ${BRAND.gold}, transparent)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, transparent, ${BRAND.gold}, transparent)`,
        }}
      />

      {children}
    </AbsoluteFill>
  );
};

const CampaignHeader: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div style={{ position: "absolute", top: 74, left: 72, right: 72, textAlign: "right", zIndex: 2 }}>
    <div style={{ color: BRAND.gold, fontSize: 24, fontWeight: 700 }}>{title}</div>
    {subtitle && <div style={{ color: BRAND.navy, fontSize: 42, fontWeight: 800, marginTop: 4 }}>{subtitle}</div>}
    <GoldDivider width={110} delay={4} />
  </div>
);

const MediaPhoto: React.FC<{ src: string; style?: React.CSSProperties }> = ({ src, style }) => (
  <Img
    src={projectMedia("umrah", "images", src)}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      ...style,
    }}
  />
);

export const GoldDivider: React.FC<{ width?: number; delay?: number }> = ({
  width = 120,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const p = spring({
    frame: frame - delay,
    fps: 30,
    config: { damping: 200 },
    durationInFrames: 20,
  });
  return (
    <div
      style={{
        height: 3,
        width: width * p,
        margin: "0 auto",
        background: `linear-gradient(90deg, transparent, ${BRAND.gold}, transparent)`,
      }}
    />
  );
};

const Chip: React.FC<{
  icon: React.ReactNode;
  label: string;
  delay: number;
}> = ({ icon, label, delay }) => (
  <FadeUp delay={delay} distance={16}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "rgba(255,255,255,0.7)",
        border: `1px solid rgba(212,175,55,0.55)`,
        borderRadius: 999,
        padding: "14px 26px",
        boxShadow: "0 8px 24px rgba(27,58,92,0.08)",
      }}
    >
      <span style={{ color: BRAND.gold, display: "flex" }}>{icon}</span>
      <span
        style={{
          color: BRAND.navy,
          fontSize: 28,
          fontWeight: 600,
        }}
      >
        {label}
      </span>
    </div>
  </FadeUp>
);

// ---------- Scene 1: the hook ----------

export const SceneHook: React.FC = () => {
  const content = useUmrahContent();
  const frame = useCurrentFrame();
  const imageScale = interpolate(frame, [0, 180], [1, 1.08], { extrapolateRight: "clamp" });
  const headlineP = spring({ frame, fps: 30, config: { damping: 9, mass: 0.55 }, durationInFrames: 24 });
  const offerP = spring({ frame: frame - 12, fps: 30, config: { damping: 200 }, durationInFrames: 20 });
  const imageIndex = Math.min(Math.floor(frame / 90), content.media.images.length - 1);
  const nextImageIndex = Math.min(imageIndex + 1, content.media.images.length - 1);
  const imageFade = imageIndex === nextImageIndex
    ? 0
    : interpolate(frame % 90, [66, 89], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const headlineGlow = interpolate(frame, [0, 8, 24], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneBackground>
      <AbsoluteFill>
        <AbsoluteFill style={{ transform: `scale(${imageScale})`, opacity: 0.72 * (1 - imageFade) }}>
          <MediaPhoto src={content.media.images[imageIndex]} />
        </AbsoluteFill>
        {imageIndex !== nextImageIndex && (
          <AbsoluteFill style={{ transform: `scale(${imageScale})`, opacity: 0.72 * imageFade }}>
            <MediaPhoto src={content.media.images[nextImageIndex]} />
          </AbsoluteFill>
        )}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.5) 44%, rgba(27,58,92,0.7) 100%)" }} />
        <CampaignHeader title={content.campaign.title} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 180 }}>
          <div
            style={{
              opacity: headlineP,
              transform: `translateY(${interpolate(headlineP, [0, 1], [70, 0])}px) scale(${interpolate(headlineP, [0, 1], [0.45, 1])}) rotate(${interpolate(headlineP, [0, 1], [-7, 0])}deg)`,
              textAlign: "left",
              direction: "rtl",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 520,
                height: 260,
                transform: "translate(-50%, -50%)",
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(212,175,55,${0.32 * headlineGlow}) 0%, transparent 70%)`,
                pointerEvents: "none",
                zIndex: 0,
              }}
            />
            <div style={{ position: "relative", zIndex: 1, color: BRAND.navy, fontSize: 88, fontWeight: 900, lineHeight: 1.15 }}>
              {content.hookMarketing.headline}
            </div>
            <div
              style={{
                marginTop: 18,
                color: "#9A7200",
                fontSize: 58,
                fontWeight: 800,
                opacity: offerP,
                transform: `translateY(${interpolate(offerP, [0, 1], [16, 0])}px)`,
              }}
            >
              {content.hookMarketing.subheadline}
            </div>
            <GoldDivider width={180} delay={16} />
          </div>

          <div style={{ display: "flex", gap: 18, marginTop: 110, direction: "rtl" }}>
            {[
              <IconPlane key="plane" size={34} color={BRAND.gold} />,
              <IconDome key="dome" size={34} color={BRAND.gold} />,
              <IconGuide key="guide" size={34} color={BRAND.gold} />,
            ].map((icon, index) => (
              <FadeUp key={index} delay={34 + index * 8} distance={16}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "14px 22px",
                    background: "rgba(255,255,255,0.82)",
                    border: "1px solid rgba(212,175,55,0.55)",
                    color: BRAND.navy,
                    fontSize: 26,
                    fontWeight: 700,
                  }}
                >
                  {icon}
                  {content.hookMarketing.supportingLabels[index]}
                </div>
              </FadeUp>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 2: brand reveal ----------

export const SceneReveal: React.FC = () => {
  const content = useUmrahContent();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`,
            opacity: p,
          }}
        >
          <IconCrescentMosque size={180} color={BRAND.navy} strokeWidth={1.2} />
        </div>
        <FadeUp delay={16} style={{ marginTop: 34, textAlign: "center" }}>
          <div style={{ fontSize: 46, fontWeight: 800, color: BRAND.navy }}>
            {content.reveal}
          </div>
          <div style={{ marginTop: 16 }}>
            <GoldDivider width={100} delay={20} />
          </div>
        </FadeUp>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 3: 15 days ----------

export const SceneDays: React.FC = () => {
  const content = useUmrahContent();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const numP = spring({ frame, fps, config: { damping: 12, mass: 0.8 } });

  const icons = [
    <IconLantern size={30} />,
    <IconDome size={30} />,
    <IconGuide size={30} />,
  ];

  return (
    <SceneBackground>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 60,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 18,
            transform: `scale(${interpolate(numP, [0, 1], [0.75, 1])})`,
            opacity: numP,
          }}
        >
          <span
            style={{
              fontSize: 260,
              fontWeight: 900,
              color: BRAND.gold,
              lineHeight: 1,
              textShadow: "0 10px 30px rgba(212,175,55,0.25)",
            }}
          >
            {content.days.number}
          </span>
          <span style={{ fontSize: 54, fontWeight: 700, color: BRAND.navy }}>
            {content.days.label}
          </span>
        </div>

        <FadeUp delay={14}>
          <div style={{ margin: "16px 0 36px" }}>
            <GoldDivider width={160} delay={14} />
          </div>
        </FadeUp>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {content.days.benefits.map((label, i) => (
            <Chip key={label} icon={icons[i]} label={label} delay={20 + i * 8} />
          ))}
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 4: direct flight ----------

const quadraticPoint = (
  t: number,
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
) => {
  const x = (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * p1.x + t ** 2 * p2.x;
  const y = (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * p1.y + t ** 2 * p2.y;
  const dx = 2 * (1 - t) * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
  const dy = 2 * (1 - t) * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
};

export const SceneFlight: React.FC = () => {
  const content = useUmrahContent();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const P0 = { x: 190, y: 210 };
  const P1 = { x: 540, y: 40 };
  const P2 = { x: 890, y: 210 };

  const t = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const { x, y, angle } = quadraticPoint(t, P0, P1, P2);
  const dashOffset = interpolate(frame, [20, 120], [700, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelP = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 16 });

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <FadeUp delay={0} style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: BRAND.navy }}>
            {content.flight.title}
          </div>
        </FadeUp>

        <svg width={1080} height={300} viewBox="0 0 1080 300">
          <path
            d={`M${P0.x},${P0.y} Q${P1.x},${P1.y} ${P2.x},${P2.y}`}
            fill="none"
            stroke={BRAND.gold}
            strokeWidth={3}
            strokeDasharray="10 10"
            strokeDashoffset={dashOffset}
            opacity={0.75}
          />
          <circle cx={P0.x} cy={P0.y} r={7} fill={BRAND.navy} />
          <circle cx={P2.x} cy={P2.y} r={7} fill={BRAND.navy} />
          <text
            x={P0.x}
            y={P0.y + 46}
            textAnchor="middle"
            fontFamily={arabicFontFamily}
            fontSize={34}
            fontWeight={700}
            fill={BRAND.navy}
          >
            {content.flight.from}
          </text>
          <text
            x={P2.x}
            y={P2.y + 46}
            textAnchor="middle"
            fontFamily={arabicFontFamily}
            fontSize={34}
            fontWeight={700}
            fill={BRAND.navy}
          >
            {content.flight.to}
          </text>
          <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            <g transform="scale(1.6)" color={BRAND.gold}>
              <IconPlane size={28} color={BRAND.gold} />
            </g>
          </g>
        </svg>

        <div
          style={{
            marginTop: 8,
            opacity: labelP,
            transform: `translateY(${interpolate(labelP, [0, 1], [14, 0])}px)`,
          }}
        >
          <div
            style={{
              border: `1px solid ${BRAND.gold}`,
              borderRadius: 999,
              padding: "12px 30px",
              color: BRAND.navy,
              fontSize: 28,
              fontWeight: 700,
              background: "rgba(255,255,255,0.7)",
            }}
          >
            {content.flight.details}
          </div>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 5: price ----------

export const ScenePrice: React.FC = () => {
  const content = useUmrahContent();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const p = spring({ frame, fps, config: { damping: 11, mass: 0.9 } });

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 160 }}>
        <FadeUp delay={0} style={{ marginBottom: 26 }}>
          <div style={{ fontSize: 38, fontWeight: 700, color: BRAND.navy }}>
            {content.price.title}
          </div>
        </FadeUp>

        <div
          style={{
            transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`,
            opacity: p,
            border: `2px solid ${BRAND.gold}`,
            borderRadius: 28,
            padding: "36px 64px",
            background: "rgba(255,255,255,0.75)",
            boxShadow: "0 20px 50px rgba(27,58,92,0.12)",
            display: "flex",
            alignItems: "baseline",
            gap: 20,
          }}
        >
          <span style={{ fontSize: 190, fontWeight: 900, color: BRAND.gold, lineHeight: 1 }}>
            {content.price.amount}
          </span>
          <span style={{ fontSize: 46, fontWeight: 700, color: BRAND.navy }}>
            {content.price.currency}
          </span>
        </div>

        <FadeUp delay={18} style={{ marginTop: 26 }}>
          <div style={{ fontSize: 26, fontWeight: 600, color: BRAND.charcoal }}>
            {content.price.suffix}
          </div>
        </FadeUp>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 6: available departure dates ----------

export const SceneDates: React.FC = () => {
  const content = useUmrahContent();

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "flex-end", padding: "180px 86px 120px" }}>
        <FadeUp delay={0} style={{ textAlign: "right", direction: "rtl", width: "100%" }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: BRAND.navy }}>
            {content.dates.title}
          </div>
          <div style={{ marginTop: 14, fontSize: 32, fontWeight: 700, color: BRAND.gold }}>
            {content.dates.airline}
          </div>
          <div style={{ marginTop: 22 }}>
            <GoldDivider width={150} delay={6} />
          </div>
        </FadeUp>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-end", marginTop: 34, direction: "rtl" }}>
          {content.dates.departures.map(({ date, price }, index) => (
            <FadeUp key={date} delay={14 + index * 8} distance={18}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <div
                  style={{
                    minWidth: 360,
                    padding: "18px 28px",
                    borderRight: `5px solid ${BRAND.gold}`,
                    background: "rgba(255,255,255,0.72)",
                    boxShadow: "0 10px 28px rgba(27,58,92,0.08)",
                    color: BRAND.navy,
                    fontSize: 34,
                    fontWeight: 700,
                    textAlign: "right",
                    direction: "rtl",
                  }}
                >
                  <span style={{ direction: "rtl", unicodeBidi: "plaintext" }}>{date}</span>
                </div>
                {price && (
                  <div style={{ color: "#9A7200", fontSize: 28, fontWeight: 800, paddingRight: 28 }}>
                    {price}
                  </div>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 7: Makkah / Infinity hotel ----------

export const SceneMakkah: React.FC = () => {
  const content = useUmrahContent();

  return (
    <SceneBackground>
      <CampaignHeader title={content.makkah.city} subtitle={content.makkah.hotel} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={{ position: "absolute", top: 270, display: "flex", alignItems: "center", gap: 16 }}>
          <Chip icon={<IconStar size={26} />} label={content.makkah.rating} delay={10} />
          <Chip icon={<IconWalk size={26} />} label={content.makkah.walkingDistance} delay={16} />
          <FadeUp delay={24}>
            <div style={{ fontSize: 24, color: BRAND.charcoal, fontWeight: 600 }}>
              {content.makkah.address}
            </div>
          </FadeUp>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 7: Madinah / Qasr Al Ansar ----------

export const SceneMadinah: React.FC = () => {
  const content = useUmrahContent();

  return (
    <SceneBackground>
      <CampaignHeader title={content.madinah.city} subtitle={content.madinah.hotel} />
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div style={{ position: "absolute", top: 270, display: "flex", alignItems: "center", gap: 20 }}>
          <FadeUp delay={10}>
            <div style={{ fontSize: 30, fontWeight: 700, color: BRAND.gold }}>
              {content.madinah.brand}
            </div>
          </FadeUp>
          <Chip icon={<IconWalk size={26} />} label={content.madinah.walkingDistance} delay={16} />
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 8: landmarks ----------

export const SceneLandmarks: React.FC = () => {
  const content = useUmrahContent();

  return (
    <SceneBackground>
      <AbsoluteFill style={{ alignItems: "center", padding: "150px 72px 100px" }}>
        <FadeUp delay={0} style={{ textAlign: "right", direction: "rtl", width: "100%" }}>
          <div style={{ fontSize: 42, fontWeight: 800, color: BRAND.navy }}>
            {content.landmarks.title}
          </div>
          <div style={{ marginTop: 14 }}>
            <GoldDivider width={130} delay={4} />
          </div>
        </FadeUp>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", marginTop: 26, direction: "rtl" }}>
          {content.landmarks.items.map((label, i) => (
            <FadeUp key={label} delay={10 + i * 7} distance={14}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "12px 22px",
                  borderRight: `4px solid ${BRAND.gold}`,
                  color: BRAND.navy,
                  fontSize: 30,
                  fontWeight: 700,
                  textAlign: "right",
                }}
              >
                <span style={{ color: BRAND.gold, fontSize: 22 }}>{String(i + 1).padStart(2, "0")}</span>
                <span>{label}</span>
              </div>
            </FadeUp>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, width: "100%", marginTop: 70, transform: "translateY(40px)" }}>
          {content.media.images.map((image, i) => (
            <FadeUp key={image} delay={38 + i * 7} distance={18}>
              <div
                style={{
                  height: 430,
                  overflow: "hidden",
                  boxShadow: "0 14px 30px rgba(27,58,92,0.14)",
                }}
              >
                <MediaPhoto src={image} />
              </div>
            </FadeUp>
          ))}
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 9: traveller reviews ----------

export const SceneReviewsIntro: React.FC = () => {
  const content = useUmrahContent();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", direction: "rtl" }}>
        <div style={{ opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.82, 1])})`, textAlign: "center" }}>
          <div style={{ fontSize: 56, fontWeight: 800, color: BRAND.navy }}>
            {content.reviews.title}
          </div>
          <div style={{ marginTop: 24 }}>
            <GoldDivider width={170} delay={8} />
          </div>
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

export const SceneReviews: React.FC = () => {
  const content = useUmrahContent();

  return (
    <SceneBackground>
      <div style={{ position: "absolute", top: 76, right: 72, textAlign: "right", direction: "rtl" }}>
        <div style={{ color: BRAND.navy, fontSize: 38, fontWeight: 800 }}>
          {content.reviews.title}
        </div>
        <GoldDivider width={130} delay={4} />
      </div>
    </SceneBackground>
  );
};

// ---------- Scene 11: guidance / reassurance ----------

export const SceneGuidance: React.FC = () => {
  const content = useUmrahContent();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const glow = interpolate(frame % 60, [0, 30, 60], [0.5, 1, 0.5]);

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(212,175,55,${0.28 * glow}) 0%, transparent 70%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: p,
            transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})`,
          }}
        >
          <IconGuide size={78} color={BRAND.navy} strokeWidth={1.3} />
        </div>

        <FadeUp delay={14} style={{ marginTop: 30, textAlign: "center" }}>
          <div style={{ fontSize: 42, fontWeight: 800, color: BRAND.navy }}>
            {content.guidance.title}
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.navy, marginTop: 6 }}>
            {content.guidance.subtitle}
          </div>
        </FadeUp>

        <FadeUp delay={26} style={{ marginTop: 20 }}>
          <div style={{ fontSize: 28, fontWeight: 600, color: BRAND.gold, letterSpacing: 1 }}>
            {content.guidance.details}
          </div>
        </FadeUp>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 10: closing ----------

export const SceneClosing: React.FC = () => {
  const content = useUmrahContent();

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "220px 100px 120px" }}>
        <FadeUp delay={0} style={{ textAlign: "center" }}>
          <div style={{ marginBottom: 16 }}>
            <GoldDivider width={110} delay={16} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.navy }}>
            {content.closing}
          </div>
        </FadeUp>
        <FadeUp delay={28} style={{ marginTop: 34, width: "100%", transform: "translateY(70px)" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              alignItems: "flex-start",
              direction: "ltr",
              textAlign: "center",
              color: BRAND.navy,
              fontSize: 46,
              fontWeight: 800,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18, direction: "ltr" }}>
              <IconPhone size={44} color={BRAND.gold} />
              <span style={{ direction: "ltr", unicodeBidi: "plaintext" }}>{social.phoneNumbers.join("  |  ")}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, direction: "ltr" }}>
              <IconFacebook size={44} color={BRAND.gold} />
              <span style={{ direction: "ltr", unicodeBidi: "plaintext" }}>{social.facebook}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, direction: "ltr" }}>
              <IconInstagram size={44} color={BRAND.gold} />
              <span style={{ direction: "ltr", unicodeBidi: "plaintext" }}>{social.instagram}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, direction: "ltr" }}>
              <IconTikTok size={44} color={BRAND.gold} />
              <span style={{ direction: "ltr", unicodeBidi: "plaintext" }}>{social.tiktok}</span>
            </div>
          </div>
        </FadeUp>
      </AbsoluteFill>
    </SceneBackground>
  );
};
