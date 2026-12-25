import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TintSimulator from "@/components/TintSimulator";
import Realisations from "@/components/Realisations";
import VideoShowcase from "@/components/VideoShowcase";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import PartsRequest from "@/components/PartsRequest";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Realisations />
      <VideoShowcase />
      <Services />
      <TintSimulator />
      <Process />
      <Pricing />
      <PartsRequest />
      <CtaBand />
    </>
  );
}
