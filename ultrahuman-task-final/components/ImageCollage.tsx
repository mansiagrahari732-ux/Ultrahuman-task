import Image from "next/image";

const cards = [
  ["biological-texture.png", "01"],
  ["movement.png", "02"],
  ["cold-plunge.png", "03"],
  ["health-monitoring.png", "04"],
  ["recovery-massage.png", "05"],
  ["vo2-max.png", "06"],
];

export default function ImageCollage() {
  return (
    <section className="collage">
      <div className="collage-center">
        <Image src="/images/hero-blue.png" alt="" fill sizes="420px" />
      </div>
      {cards.map(([img, n], i) => (
        <div className={`collage-card c${i + 1}`} key={img}>
          <Image src={`/images/${img}`} alt="" fill sizes="180px" />
          <span>{n}</span>
        </div>
      ))}
      <div className="collage-caption">EVERY SIGNAL CONNECTED.</div>
    </section>
  );
}
