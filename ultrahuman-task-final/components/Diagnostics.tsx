 "use client";

import Image from "next/image";
import { useState } from "react";

const tests = [
  "Blood Vision",
  "Body Composition Analysis",
  "Electrocardiogram",
  "Vision",
  "Hearing",
  "Oral Health",
  "Cognition",
  "Lung Health",
  "VO₂ Max",
  "Musculoskeletal Assessment (Basic)",
  "Musculoskeletal Assessment (Pro)",
  "Nutrition",
  "NutriDNA",
  "Genomic Health Insights",
  "Gut Microbiome Testing",
  "Sleep Study Polysomnography",
];

export default function Diagnostics() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="diagnostics" id="diagnostics">
      <div className="diagnostic-visual">
        <p>120+ MARKERS.<br />ONE COMPLETE PICTURE.</p>
        <div className="body-figure">
          <Image src="/images/body-anatomy.png" alt="" fill sizes="420px" />
        </div>
        <i className="marker top" />
        <i className="marker middle" />
        <i className="marker bottom" />
      </div>

      <div className="diagnostic-list">
        <span className="section-label">DEEP DIAGNOSTICS</span>
        <h2>Deep Diagnostics</h2>
        <p>
          A curated suite of evidence-backed recovery protocols designed to
          accelerate cellular repair, reduce inflammation, and optimize
          metabolic recovery.
        </p>
        <button>BOOK NOW ↗</button>

        <div className="test-list">
          {tests.map((test, i) => (
            <button
              className={open === i ? "test active" : "test"}
              key={test}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{test}</span><b>{open === i ? "−" : "+"}</b>
              {open === i && <small>Included in the complete Performance Lab assessment.</small>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
