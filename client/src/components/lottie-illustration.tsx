"use client";

import Lottie from "lottie-react";
import { useReducedMotion } from "motion/react";

type LottieIllustrationProps = {
  animationData: object;
  className?: string;
  label: string;
};

/** Supply an approved, local animation JSON. Keep the frame static when reduced motion is preferred. */
export function LottieIllustration({ animationData, className, label }: LottieIllustrationProps) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={className} role="img" aria-label={label}>
      <Lottie animationData={animationData} loop={false} autoplay={!reduceMotion} aria-label={label} />
    </div>
  );
}
