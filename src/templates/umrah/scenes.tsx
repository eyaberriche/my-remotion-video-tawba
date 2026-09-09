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
  IconBook,
  IconCrescentMosque,
  IconDome,
  IconGuide,
  IconLantern,
  IconPlane,
  IconStar,
  IconWalk,
} from "../../shared/icons";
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
  showLogo?: boolean;
}> = ({ children, showLogo = true }) => {
  const content = useUmrahContent();
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 260], [1, 1.045], {
    extrapolateRight: "clamp",
  });
  const logoP = spring({ frame, fps: 30, config: { damping: 200 }, durationInFrames: 16 });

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

      {showLogo && (
        <div
          style={{
            position: "absolute",
            top: 56,
            left: "50%",
            transform: `translateX(-50%) scale(${interpolate(logoP, [0, 1], [0.85, 1])})`,
            opacity: logoP,
          }}
        >
          <Img
            src={projectMedia("umrah", "images", content.media.logo)}
            style={{ width: 108 }}
          />
        </div>
      )}

      {children}
    </AbsoluteFill>
  );
};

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
  const beats = content.hook;
  const beatLen = 46;

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        {beats.map((text, i) => {
          const start = i * beatLen;
          const local = frame - start;
          const opacity = interpolate(
            local,
            [0, 10, beatLen - 12, beatLen],
            [0, 1, 1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const translateY = interpolate(local, [0, 10], [18, 0], {
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                opacity,
                transform: `translateY(${translateY}px)`,
                textAlign: "center",
                padding: "0 90px",
              }}
            >
              <div
                style={{
                  fontSize: 62,
                  fontWeight: 800,
                  color: BRAND.navy,
                  lineHeight: 1.35,
                }}
              >
                {text}
              </div>
              <div style={{ marginTop: 22 }}>
                <GoldDivider width={140} delay={start + 6} />
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 2: brand reveal ----------

export const SceneReveal: React.FC = () => {
  const content = useUmrahContent();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoP = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });

  return (
    <SceneBackground showLogo={false}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `scale(${interpolate(logoP, [0, 1], [0.7, 1])})`,
            opacity: logoP,
          }}
        >
          <Img src={projectMedia("umrah", "images", content.media.logo)} style={{ width: 300 }} />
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
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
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

// ---------- Scene 6: Makkah / Infinity hotel ----------

const KaabaMark: React.FC<{ size?: number }> = ({ size = 190 }) => (
  <div style={{ position: "relative", width: size, height: size * 1.02 }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(160deg, ${BRAND.navy}, ${BRAND.navyDeep})`,
        borderRadius: 12,
        boxShadow: "0 22px 50px rgba(27,58,92,0.3)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 10,
        right: 10,
        top: size * 0.17,
        height: size * 0.1,
        background: `linear-gradient(90deg, ${BRAND.gold}, ${BRAND.goldLight}, ${BRAND.gold})`,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 8,
        border: "1px solid rgba(212,175,55,0.4)",
        borderRadius: 8,
      }}
    />
  </div>
);

export const SceneMakkah: React.FC = () => {
  const content = useUmrahContent();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)` }}>
          <KaabaMark />
        </div>

        <FadeUp delay={12} style={{ marginTop: 30, textAlign: "center" }}>
          <div style={{ fontSize: 46, fontWeight: 800, color: BRAND.navy }}>
            {content.makkah.city}
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.gold, marginTop: 8 }}>
            {content.makkah.hotel}
          </div>
        </FadeUp>

        <div style={{ display: "flex", gap: 16, marginTop: 30 }}>
          <Chip icon={<IconStar size={26} />} label={content.makkah.rating} delay={26} />
          <Chip icon={<IconWalk size={26} />} label={content.makkah.walkingDistance} delay={32} />
        </div>

        <FadeUp delay={40} style={{ marginTop: 20 }}>
          <div style={{ fontSize: 24, color: BRAND.charcoal, fontWeight: 600 }}>
            {content.makkah.address}
          </div>
        </FadeUp>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 7: Madinah / Qasr Al Ansar ----------

const DomeMark: React.FC<{ size?: number }> = ({ size = 190 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 6c17 10 25 27 25 45H25c0-18 8-35 25-45z" fill={BRAND.navy} />
    <circle cx="50" cy="8" r="3" fill={BRAND.gold} />
    <rect x="25" y="51" width="50" height="8" fill={BRAND.gold} opacity={0.9} />
    <rect x="29" y="59" width="42" height="33" fill={BRAND.navyDeep} />
    <path
      d="M29 59h42"
      stroke={BRAND.gold}
      strokeWidth={1}
      opacity={0.5}
    />
    <path
      d="M44 92V74a6 6 0 0112 0v18"
      stroke={BRAND.gold}
      strokeWidth={1.4}
      opacity={0.7}
    />
  </svg>
);

export const SceneMadinah: React.FC = () => {
  const content = useUmrahContent();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const p = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)` }}>
          <DomeMark />
        </div>

        <FadeUp delay={12} style={{ marginTop: 30, textAlign: "center" }}>
          <div style={{ fontSize: 46, fontWeight: 800, color: BRAND.navy }}>
            {content.madinah.city}
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: BRAND.gold, marginTop: 8 }}>
            {content.madinah.hotel}
          </div>
          <div style={{ fontSize: 26, fontWeight: 600, color: BRAND.charcoal, marginTop: 4 }}>
            {content.madinah.brand}
          </div>
        </FadeUp>

        <div style={{ marginTop: 30 }}>
          <Chip icon={<IconWalk size={26} />} label={content.madinah.walkingDistance} delay={30} />
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 8: landmarks ----------

export const SceneLandmarks: React.FC = () => {
  const content = useUmrahContent();
  const icons = [
    <IconLantern size={26} />,
    <IconCrescentMosque size={26} />,
    <IconCrescentMosque size={26} />,
    <IconBook size={26} />,
  ];

  return (
    <SceneBackground>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <FadeUp delay={0} style={{ marginBottom: 34, textAlign: "center" }}>
          <div style={{ fontSize: 42, fontWeight: 800, color: BRAND.navy }}>
            {content.landmarks.title}
          </div>
          <div style={{ marginTop: 14 }}>
            <GoldDivider width={130} delay={4} />
          </div>
        </FadeUp>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
            width: 880,
          }}
        >
          {content.landmarks.items.map((label, i) => (
            <Chip key={label} icon={icons[i]} label={label} delay={14 + i * 8} />
          ))}
        </div>
      </AbsoluteFill>
    </SceneBackground>
  );
};

// ---------- Scene 9: guidance / reassurance ----------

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
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const p = spring({ frame, fps, config: { damping: 14, mass: 0.8 } });

  return (
    <SceneBackground showLogo={false}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `scale(${interpolate(p, [0, 1], [0.75, 1])})`,
            opacity: p,
            textAlign: "center",
          }}
        >
          <Img src={projectMedia("umrah", "images", content.media.logo)} style={{ width: 280 }} />
        </div>
        <FadeUp delay={16} style={{ marginTop: 26, textAlign: "center" }}>
          <div style={{ marginBottom: 16 }}>
            <GoldDivider width={110} delay={16} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.navy }}>
            {content.closing}
          </div>
        </FadeUp>
      </AbsoluteFill>
    </SceneBackground>
  );
};
