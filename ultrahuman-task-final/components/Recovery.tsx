import Image from "next/image";

const recovery = [
  ["Hyperbaric Oxygen Therapy (HBOT)", "cold-plunge.png"],
  ["Infrared Sauna", "biological-texture.png"],
  ["Cold Plunge", "cold-plunge.png"],
  ["Whole Body Cryotherapy", "performance-grid.png"],
  ["Inversion Table", "movement.png"],
  ["Powerplate", "health-monitoring.png"],
  ["Compression", "recovery-massage.png"],
  ["IV Therapy", "sleep-study.png"],
  ["IM Injections", "diagnostics-cellular.png"],
  ["Sports Massages", "recovery-massage.png"],
];

export default function Recovery() {
  return (
    <section className="recovery">
      <div className="recovery-title">
        <span>RECOVER SMARTER</span>
        <h2>Recover <em>Smarter</em></h2>
        <p>10+ protocols.<br />designed to work.</p>
        <button>BOOK NOW ↗</button>
      </div>
      <div className="recovery-grid">
        {recovery.map(([name, img], i) => (
          <article key={name} className={`recovery-item r${i + 1}`}>
            <Image src={`/images/${img}`} alt="" fill sizes="30vw" />
            <div />
            <strong>{name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
