
import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

const IMAGES = [
  {
    src: "/kegiatan/A1.jpeg",
    title: "I",
  },
  {
    src: "/kegiatan/A2.jpeg",
    title: "II",
  },
  {
    src: "/kegiatan/A3.jpg",
    title: "III",
  },
  {
    src: "/kegiatan/A4.jpeg",
    title: "IV",
  },
  {
    src: "/kegiatan/A5.jpeg",
    title: "V",
  },
  {
    src: "/kegiatan/A6.jpeg",
    title: "VI",
  },
  {
    src: "/kegiatan/A7.jpeg",
    title: "VII",
  },
  {
    src: "/kegiatan/A8.jpeg",
    title: "VIII",
  },
  {
    src: "/kegiatan/A9.jpeg",
    title: "IX",
  },
];

const TUNNEL_CARDS = IMAGES.map((item, i) => {
  const goldenAngle = i * 137.5 * (Math.PI / 180);

  return {
    item,
    angleCos: Math.cos(goldenAngle),
    angleSin: Math.sin(goldenAngle),
    radiusFactorX: 0.28 + (i % 3) * 0.08,
    radiusFactorY: 0.26 + (i % 2) * 0.09,
    rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
    index: i,
  };
});

const SPRING_CONFIG = {
  stiffness: 60,
  damping: 25,
  mass: 0.5,
};

function useCameraParallax(enabled) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };

    window.addEventListener("pointermove", onMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", onMove);
    };
  }, [enabled, rawX, rawY]);

  return { x, y };
}

function TunnelCard({ card, progress, pointer, total, stage }) {
  const staggerSpan = 0.55;
  const start = (card.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1200 : -1700;
  const nearZ = stage.isMobile ? 350 : 500;

  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(
    localProgress,
    [0, 0.18, 0.82, 0.98],
    [0, 1, 1, 0]
  );

  const cardWidth = stage.isMobile
    ? Math.max(130, Math.min(180, stage.width * 0.38))
    : Math.max(180, Math.min(270, stage.width * 0.18));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);

  const panStrength = stage.isMobile ? 20 : 45;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;

      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 1,
      }}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/3] cursor-pointer select-none will-change-transform"
    >
      <div className="group relative h-full w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-2xl shadow-violet-950/20 ring-1 ring-black/10 transition-all duration-500 hover:ring-sc-purple/70 hover:shadow-violet-500/25">
        <img
          src={card.item.src}
          alt={card.item.title}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4 sm:p-5">
          <span className="font-mono text-xs uppercase tracking-widest text-white/95 drop-shadow-md sm:text-sm">
            {card.item.title}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const containerRef = useRef(null);
  const reduce = useReducedMotion();

  const [stage, setStage] = useState({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();

    window.addEventListener("resize", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  const rawProgress = useMotionValue(0);

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.0001,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      const current = rawProgress.get();

      // Beri kesempatan halaman scroll ketika animasi sudah mencapai batas.
      if (
        (current >= 1 && e.deltaY > 0) ||
        (current <= 0 && e.deltaY < 0)
      ) {
        return;
      }

      e.preventDefault();

      const delta = e.deltaY * 0.0008;
      const next = Math.min(1, Math.max(0, current + delta));

      rawProgress.set(next);
    };

    el.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, [rawProgress]);

  const pointer = useCameraParallax(!reduce);

  const titleScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [0.7, 1, 1.35]
  );

  const titleOpacity = useTransform(
    smoothProgress,
    [0, 0.12, 0.85, 1],
    [0.25, 1, 1, 0]
  );

  const promptOpacity = useTransform(
    smoothProgress,
    [0, 0.12],
    [1, 0]
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex h-[100svh] w-screen select-none items-center justify-center overflow-hidden bg-sc-background text-sc-violet"
      style={{
        perspective: stage.isMobile ? "900px" : "1200px",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#C8B6E8_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)] opacity-70" />

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(118,82,166,0.18)_0%,transparent_70%)]" />

      {/* Depth Rings */}
      <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-sc-purple/20" />

      <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-sc-lavender/60" />

      {/* Central Typography */}
      <motion.div
        style={{
          scale: titleScale,
          opacity: titleOpacity,
        }}
        className="pointer-events-none z-0 flex max-w-xl flex-col items-center px-6 text-center"
      >
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-sc-purple">
          Welcome to
        </p>

        <h1 className="bg-gradient-to-b from-sc-violet via-sc-purple to-sc-lavender bg-clip-text text-5xl font-bold leading-[0.9] tracking-tighter text-transparent sm:text-7xl md:text-8xl">
          SCIENTIFIC
          <br />
          CLUB
        </h1>

        <p className="mt-5 max-w-[36ch] text-sm font-light text-sc-violet/70 sm:text-base">
          ILMUWAN MUDA, BISA!
        </p>
      </motion.div>

      {/* Scroll Prompt */}
      <motion.div
        style={{ opacity: promptOpacity }}
        className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-sc-purple/70"
      >
        <span>Scroll to Explore</span>

        <div className="h-6 w-px bg-gradient-to-b from-sc-purple to-transparent" />
      </motion.div>

      {/* 3D Tunnel Cards */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        {TUNNEL_CARDS.map((card) => (
          <TunnelCard
            key={card.index}
            card={card}
            progress={smoothProgress}
            pointer={pointer}
            total={TUNNEL_CARDS.length}
            stage={stage}
          />
        ))}
      </div>
    </section>
  );
}
