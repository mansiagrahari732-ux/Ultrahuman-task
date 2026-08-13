import Image from "next/image";

const scoreRows = [
  ["VO₂ Max", "A+"],
  ["Body Composition", "A"],
  ["Musculoskeletal", "B"],
  ["Vitals & Anthropometry", "B"],
  ["Pulmonary Function", "A−"],
  ["Cognition", "B"],
];

export default function Vision() {
  return (
    <section className="vision" id="vision">
      <div className="vision-heading">
        <h2>Vision: the deepest read of you, ever.</h2>
        <p>
          Every insight is paired with an action plan, supplements, nutrition,
          exercise, and follow-up consultations, built around your biology and
          your goals. With up to 3500 markers, move from signals to systems to
          improve your health and performance.
        </p>
        <button>SEE SAMPLE DATA ↗</button>
      </div>

      <div className="data-grid">
        <article className="data-card score-card">
          <Image src="/images/vo2-max.png" alt="" fill sizes="50vw" />
          <div className="card-overlay" />
          <div className="score-content">
            <span>Performance Score</span>
            <strong>A-</strong>
            <small>HIGHLIGHTS</small>
            {scoreRows.map(([name, score]) => (
              <div className="score-row" key={name}><span>{name}</span><b>{score}</b></div>
            ))}
          </div>
          <h3>Performance Score</h3><i>+</i>
        </article>

        <article className="data-card">
          <Image src="/images/health-monitoring.png" alt="" fill sizes="50vw" />
          <div className="card-overlay" />
          <div className="phone-label one">Fibre<br /><b>38 G/DAY</b></div>
          <div className="phone-label two">Mobility Flow<br /><b>20–30 MIN</b></div>
          <h3>Personalised Roadmap</h3><i>+</i>
        </article>

        <article className="data-card">
          <Image src="/images/body-anatomy.png" alt="" fill sizes="50vw" />
          <div className="card-overlay" />
          <div className="lung-stat"><small>Lung Age</small><strong>27</strong><span>YEARS</span><em>4 YEARS YOUNGER</em></div>
          <h3>Know Your Real Biological Age</h3><i>+</i>
        </article>

        <article className="data-card graph-card">
          <div className="graph">
            <div className="graph-label">HEART RATE OVER TIME, WITH VT1 / VT2 / MAX OVERLAID</div>
            <div className="graph-line" />
            <span className="graph-number">MAX • 175 BPM / ML / BEAT</span>
          </div>
          <h3>See Your Performance Curve</h3><i>+</i>
        </article>
      </div>
    </section>
  );
}
