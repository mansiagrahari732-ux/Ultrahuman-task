import Image from "next/image";

export default function InsightAction() {
  return (
    <section className="insight-action">
      <div className="side-copy insight-copy">
        <span>LOOK BEYOND THE PRESENT</span>
        <h2>Look beyond the <em>present</em></h2>
        <p>
          Advanced diagnostics across XX+ markers — metabolism, cardiovascular
          fitness, body composition, biomechanics, sleep, and genetics — all
          connected. Each signal informs the next, giving you one unified
          system of clarity and context.
        </p>
        <button>EXPLORE PLANS ↗</button>
      </div>

      <div className="stacked-images">
        <div className="feature-image orange">
          <Image src="/images/recovery-massage.png" alt="" fill sizes="55vw" />
          <strong>INSIGHT</strong>
        </div>
        <div className="feature-image blue">
          <Image src="/images/performance-grid.png" alt="" fill sizes="55vw" />
          <strong>ACTION</strong>
        </div>
      </div>

      <div className="side-copy action-copy">
        <span>DRIVE YOUR FUTURE</span>
        <h2>Drive your <em>future</em></h2>
        <p>
          Sleep optimization, breathwork, cold exposure, nutrition, and movement
          therapies — unified into one cohesive recovery system. Every signal
          works in sync, helping your body restore, adapt, and perform at its best.
        </p>
        <button>EXPLORE PLANS ↗</button>
      </div>
    </section>
  );
}
