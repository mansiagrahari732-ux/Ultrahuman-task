 "use client";

import { useEffect, useRef, useState } from "react";

const WORDS = ["ASSESS", "DIAGNOSE", "UNDERSTAND", "OPTIMISE", "PERFORM"];

export default function Roadmap() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", onChange);
    setReady(true);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!ready || reducedMotion) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let raf = 0;
    let resizeRaf = 0;

    const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

    const layoutLines = () => {
      const svg = svgRef.current;
      if (!svg) return;

      const stageBox = stage.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${stageBox.width} ${stageBox.height}`);

      // Give every word its own anchor point. During a transition the
      // connector can therefore travel visibly from one word to the next.
      const anchors = [
        [23, 42],
        [73, 30],
        [27, 62],
        [73, 42],
        [50, 58],
      ];

      wordRefs.current.forEach((word, i) => {
        if (!word) return;
        word.style.setProperty("--word-x", `${anchors[i][0]}%`);
        word.style.setProperty("--word-y", `${anchors[i][1]}%`);
      });

      for (let i = 0; i < WORDS.length - 1; i++) {
        const a = wordRefs.current[i];
        const b = wordRefs.current[i + 1];
        const path = pathRefs.current[i];
        if (!a || !b || !path) continue;

        const aBox = a.getBoundingClientRect();
        const bBox = b.getBoundingClientRect();

        const x1 = aBox.left + aBox.width / 2 - stageBox.left;
        const y1 = aBox.top + aBox.height / 2 - stageBox.top;
        const x2 = bBox.left + bBox.width / 2 - stageBox.left;
        const y2 = bBox.top + bBox.height / 2 - stageBox.top;

        // Slightly curved connector for a more intentional roadmap feel.
        const cx = (x1 + x2) / 2;
        const cy = (y1 + y2) / 2 - 20;
        path.setAttribute("d", `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`);
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
        path.dataset.length = String(length);
      }
    };

    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp01((-rect.top) / total);

      const count = WORDS.length;
      // One full viewport of scroll is allocated to each word.
      const position = progress * (count - 1);
      const activeIndex = Math.min(count - 1, Math.floor(position));
      const local = position - activeIndex;

      wordRefs.current.forEach((word, i) => {
        if (!word) return;

        // The current word fades in during the first half of its page and
        // fades out during the second half, leaving only one word visible.
        const distance = Math.abs(i - position);
        const opacity = i === activeIndex
          ? 1 - Math.min(1, local * 2)
          : i === activeIndex + 1
            ? Math.min(1, local * 2)
            : i === activeIndex - 1
              ? 0
              : 0;

        const translate = i === activeIndex || i === activeIndex + 1
          ? (1 - opacity) * 18
          : 18;

        word.style.opacity = String(opacity);
        word.style.transform =
          `translate(calc(-50% + var(--fade-x, 0px)), calc(-50% + var(--fade-y, ${translate}px)))`;
        word.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
      });

      // Draw each connector exactly during the transition to the next word.
      pathRefs.current.forEach((path, i) => {
        if (!path) return;
        const length = Number(path.dataset.length || 0);
        if (!length) return;

        const lineProgress =
          position >= i && position <= i + 1
            ? clamp01(position - i)
            : position > i + 1
              ? 1
              : 0;

        path.style.strokeDashoffset = String(length * (1 - lineProgress));
        path.style.opacity =
          lineProgress > 0
            ? lineProgress < 1 ? "0.95" : "0.42"
            : "0";
      });

      stage.style.setProperty("--roadmap-progress", String(progress));
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        layoutLines();
        update();
      });
    };

    layoutLines();
    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const ro = new ResizeObserver(onResize);
    ro.observe(stage);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
    };
  }, [ready, reducedMotion]);

  if (ready && reducedMotion) {
    return (
      <section className="roadmap roadmap-static" ref={sectionRef as any}>
        <div className="roadmap-static-inner">
          {WORDS.map((word) => (
            <span className="roadmap-word roadmap-word-static" key={word}>
              {word}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="roadmap" ref={sectionRef}>
      <div className="roadmap-stage" ref={stageRef}>
        <div className="roadmap-bg" aria-hidden="true">
          <div className="roadmap-bg-blue" />
          <div className="roadmap-bg-orange" />
        </div>

        <svg className="roadmap-lines" ref={svgRef} aria-hidden="true">
          {WORDS.slice(0, -1).map((word, i) => (
            <path
              key={`${word}-line`}
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
              className="roadmap-line"
            />
          ))}
        </svg>

        <div className="roadmap-words">
          {WORDS.map((word, i) => (
            <span
              className="roadmap-word"
              key={word}
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
