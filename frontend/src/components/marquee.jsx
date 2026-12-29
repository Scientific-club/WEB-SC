import React from "react";

export function Marquee({
  className = "",
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ariaLabel,
  ariaLive = "off",
  ariaRole = "marquee",
  ...props
}) {
  return (
    <div
      {...props}
      data-slot="marquee"
      className={`group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)] ${
        vertical ? "flex-col" : "flex-row"
      } ${className}`}
      aria-label={ariaLabel}
      aria-live={ariaLive}
      role={ariaRole}
      tabIndex={0}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          className={`
            marquee-track
            flex shrink-0 justify-around
            ${vertical
              ? "flex-col [gap:var(--gap)] animate-marquee-vertical"
              : "flex-row [gap:var(--gap)] animate-marquee"
            }
            ${pauseOnHover ? "[&:hover]:[animation-play-state:paused]" : ""}
            ${reverse ? "[animation-direction:reverse]" : ""}
          `}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export default Marquee;
