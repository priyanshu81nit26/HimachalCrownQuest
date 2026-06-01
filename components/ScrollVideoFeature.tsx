"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function ScrollVideoFeature() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    function update() {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const travel = Math.max(rect.height - viewport, 1);
      const raw = Math.min(Math.max(-rect.top / travel, 0), 1);
      setProgress(raw);
    }

    function tick() {
      update();
      frame = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  const wave = Math.sin(progress * Math.PI);
  const scale = 0.72 + wave * 0.28;
  const radius = 24 - wave * 14;

  return (
    <section className="video-scroll-section" ref={sectionRef}>
      <div className="video-sticky">
        <div className="video-intro-line">
          <strong>The Finale Film</strong>
          <p>
            Add your real promotional video here later. For now this section shows the
            scroll behavior: the video grows as you enter, then returns to its place.
          </p>
        </div>

        <div
          className="video-frame"
          style={
            {
              "--video-scale": scale.toFixed(3),
              "--video-radius": `${radius.toFixed(1)}px`,
            } as React.CSSProperties
          }
        >
          <Image src="/media/himachal-mountain.jpg" alt="Event video placeholder" fill sizes="100vw" />
          <div className="video-placeholder-copy">
            <h3>Qualifier motion reel</h3>
            <span>Replace this poster with marathon, debate, and modelling video footage.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
