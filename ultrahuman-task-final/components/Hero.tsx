 "use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max);

export default function Hero() {
  const [telemetry, setTelemetry] = useState({
    heartRate: 72,
    hrv: 62,
    skinTemp: 98.4,
    load: 76,
  });
  const [tourOpen, setTourOpen] = useState(true);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTelemetry((t) => ({
        heartRate: clamp(t.heartRate + Math.floor(Math.random() * 5) - 2, 60, 88),
        hrv: clamp(t.hrv + Math.floor(Math.random() * 7) - 3, 48, 86),
        skinTemp: Number((t.skinTemp + Math.random() * 0.3 - 0.15).toFixed(1)),
        load: clamp(t.load + Math.floor(Math.random() * 7) - 3, 54, 88),
      }));
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true" />

      <div className="hero-shade" />

      <header className="site-header">
        <div className="announcement">
          FUTURE OF HUMAN PERFORMANCE. &nbsp; LIVE NOW. &nbsp;
          <span>LEARN MORE</span>
        </div>

        <nav className="nav">
          <div className="brand">↟</div>
          <div className="nav-links">
            <span>Ring AIR</span>
            <span>Ring PRO</span>
            <span>Blood Vision</span>
            <span>Performance Lab<sup>NEW</sup></span>
            <span>Home Health</span>
            <span>M1 CGM</span>
            <span>Ovulation Tracking</span>
            <span>UltrahumanX</span>
            <span>Shop</span>
          </div>
          <div className="nav-actions">
            <span className="bag">♧</span>
            <button onClick={() => document.getElementById("diagnostics")?.scrollIntoView({behavior:"smooth"})}>
              EXPLORE PLANS
            </button>
          </div>
        </nav>
      </header>

      <div className="hero-copy">
        <p>performance lab</p>
        <h1>Experience the Future Of Human Performance</h1>
        <div className="hero-buttons">
          <button onClick={() => document.getElementById("diagnostics")?.scrollIntoView({behavior:"smooth"})}>
            EXPLORE PLANS <span>↗</span>
          </button>
          <button className="play-btn" onClick={() => document.getElementById("vision")?.scrollIntoView({behavior:"smooth"})}>
            <b>▶</b> PLAY VIDEO
          </button>
        </div>
      </div>

      <div className="hero-location">
        ◉ &nbsp; BENGALURU &nbsp;•&nbsp; 12.963° N &nbsp; 77.641° E
      </div>

      <div className="hero-person">
        <Image
          src="/images/body-anatomy.png"
          alt="Human performance"
          fill
          priority
          sizes="(max-width: 700px) 90vw, 62vw"
        />
      </div>

      <div className="telemetry">
        <small>LIVE TELEMETRY</small>
        <div><span>HR</span><strong>{telemetry.heartRate}</strong></div>
        <div><span>HRV</span><strong>{telemetry.hrv}</strong></div>
        <div><span>TEMP</span><strong>{telemetry.skinTemp}°</strong></div>
        <div><span>LOAD</span><strong>{telemetry.load}%</strong></div>
      </div>

      {tourOpen && (
        <button className="tour-card" onClick={() => setTourOpen(false)}>
          <span className="tour-thumb">
            <Image src="/images/recovery-massage.png" alt="" fill sizes="60px" />
          </span>
          <span>BOOK A TOUR</span>
          <b>×</b>
        </button>
      )}

      <div className="chat-dot">●</div>
    </section>
  );
}
