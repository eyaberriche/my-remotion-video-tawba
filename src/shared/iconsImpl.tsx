import React from "react";

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

const base = (
  { size = 32, color = "currentColor", strokeWidth = 1.5 }: IconProps,
  children: React.ReactNode,
) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const IconGuide = (props: IconProps) =>
  base(
    props,
    <>
      <circle cx="8" cy="7" r="2.6" />
      <path d="M3.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5" />
      <path d="M15 5.5c1 .3 1.7 1.3 1.7 2.5s-.7 2.2-1.7 2.5" />
      <path d="M16.5 14.3c2 .5 3.5 2.3 3.5 4.7" />
    </>,
  );

export const IconDome = (props: IconProps) =>
  base(
    props,
    <>
      <path d="M12 2.5v2" />
      <circle cx="12" cy="3.6" r="0.6" fill={props.color ?? "currentColor"} />
      <path d="M5 13.5c0-4.2 2.8-7.3 7-7.3s7 3.1 7 7.3" />
      <path d="M3.5 13.5h17" />
      <path d="M3.5 19.5h17" />
      <path d="M6 19.5v-4M9.3 19.5v-6M12 19.5v-6.5M14.7 19.5v-6M18 19.5v-4" />
    </>,
  );

export const IconPlane = (props: IconProps) =>
  base(
    props,
    <path d="M3 13.2l7.2-2.1L15.8 3l1.9 1-3.2 8.3 5-1 1.5 1.6-7 3.4-2.1 4.7-1.7-.6.6-4.4-4.2 1.4-1.6-1.4 3-2.3-4.8-1z" />,
  );

export const IconStar = (props: IconProps) =>
  base(
    props,
    <path d="M12 3.5l2.4 5 5.5.6-4.1 3.8 1.1 5.4L12 15.6l-4.9 2.7 1.1-5.4-4.1-3.8 5.5-.6z" />,
  );

export const IconWalk = (props: IconProps) =>
  base(
    props,
    <>
      <circle cx="14.5" cy="4" r="1.5" />
      <path d="M12.5 8l2 2.2 2.8 1" />
      <path d="M14.5 10.2l-2 3.3.6 5.5" />
      <path d="M12.5 13.5l-3 1.5-1.3 4" />
      <path d="M14.6 14.3l2.6 1.2 1.3 3.5" />
    </>,
  );

export const IconPhone = (props: IconProps) =>
  base(
    props,
    <path d="M7.2 4.2l2.1 3.9-1.6 1.7c1 2.1 2.6 3.7 4.7 4.7l1.7-1.6 3.9 2.1-.7 3.1c-.2.8-1 1.3-1.8 1.2C9.1 18.6 5.4 14.9 4.7 8.5c-.1-.8.4-1.6 1.2-1.8z" />,
  );

export const IconFacebook = (props: IconProps) =>
  base(
    props,
    <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.7-1.6h1.7V3.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.4V10H8v3h2.5v8" />,
  );

export const IconInstagram = (props: IconProps) =>
  base(
    props,
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.7" r="0.8" fill={props.color ?? "currentColor"} stroke="none" />
    </>,
  );

export const IconTikTok = (props: IconProps) =>
  base(
    props,
    <>
      <path d="M14 4v10.2a3.8 3.8 0 11-3-3.7" />
      <path d="M14 4c.5 2.1 1.8 3.4 4 3.8" />
    </>,
  );

export const IconBook = (props: IconProps) =>
  base(
    props,
    <>
      <path d="M12 6.2c-1.6-1.3-3.7-1.9-6.3-1.9v13.4c2.6 0 4.7.6 6.3 1.9" />
      <path d="M12 6.2c1.6-1.3 3.7-1.9 6.3-1.9v13.4c-2.6 0-4.7.6-6.3 1.9" />
      <path d="M12 6.2v13.4" />
    </>,
  );

export const IconLantern = (props: IconProps) =>
  base(
    props,
    <>
      <path d="M12 2.5v2.2" />
      <path d="M9 4.7h6l1 2.6H8z" />
      <path d="M8.6 7.3h6.8l-.8 9.4a3 3 0 01-2.98 2.75h-.04A3 3 0 018.5 16.7z" />
      <path d="M10.6 10.2v5.4M13.4 10.2v5.4" />
      <path d="M9.6 20.5h4.8" />
    </>,
  );

export const IconCrescentMosque = (props: IconProps) =>
  base(
    props,
    <>
      <path d="M4 19.5h16" />
      <path d="M6.5 19.5v-6.2a2.5 2.5 0 015 0v6.2" />
      <path d="M12.5 19.5v-9.2a2.5 2.5 0 015 0v9.2" />
      <path d="M16.6 5.4a2 2 0 102.4 2.4 2.6 2.6 0 01-2.4-2.4z" />
    </>,
  );
