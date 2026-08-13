import Hero from "@/components/Hero";
import Roadmap from "@/components/Roadmap";
import ImageCollage from "@/components/ImageCollage";
import InsightAction from "@/components/InsightAction";
import Diagnostics from "@/components/Diagnostics";
import Vision from "@/components/Vision";
import Recovery from "@/components/Recovery";
import HealthFlow from "@/components/HealthFlow";
import Location from "@/components/Location";

export default function Home() {
  return (
    <main>
      <Hero />
      <Roadmap />
      <ImageCollage />
      <InsightAction />
      <Diagnostics />
      <Vision />
      <Recovery />
      <HealthFlow />
      <Location />
    </main>
  );
}
