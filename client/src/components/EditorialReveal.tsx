import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE, EDITORIAL_VIEWPORT } from "@/lib/animations";

interface HeadingRevealProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  wrapperClassName?: string;
  delay?: number;
  duration?: number;
  animateOnMount?: boolean;
}

/**
 * Wraps display headings in an overflow-hidden mask so lines glide upward
 * smoothly with the shared editorial easing curve.
 */
export function HeadingReveal({
  children,
  as = "h2",
  className = "",
  wrapperClassName = "",
  delay = 0,
  duration = 0.95,
  animateOnMount = false,
}: HeadingRevealProps) {
  const MotionTag = motion[as];

  return (
    <div className={`overflow-hidden py-1 -my-1 ${wrapperClassName}`}>
      <MotionTag
        className={className}
        initial={{ y: "100%", opacity: 0 }}
        {...(animateOnMount
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: EDITORIAL_VIEWPORT,
            })}
        transition={{ duration, ease: EDITORIAL_EASE, delay }}
      >
        {children}
      </MotionTag>
    </div>
  );
}
