import React from "react";
import Rive from "@rive-app/react-canvas";
import { staticFile } from "remotion";

export type RiveAnimationProps = {
  fileName: string;
  animations?: string | string[];
  stateMachine?: string;
  stateMachines?: string | string[];
  artboard?: string;
  className?: string;
  style?: React.CSSProperties;
};

/** Reusable Rive surface for animations stored in the reels category. */
export const RiveAnimation: React.FC<RiveAnimationProps> = ({
  fileName,
  animations,
  stateMachine,
  stateMachines,
  artboard,
  className,
  style,
}) => (
  <Rive
    src={staticFile(`reels/animations/${fileName}`)}
    animations={animations}
    stateMachine={stateMachine}
    stateMachines={stateMachines}
    artboard={artboard}
    className={className}
    style={{ width: "100%", height: "100%", ...style }}
  />
);
