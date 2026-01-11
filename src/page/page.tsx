import Hero from "@/component/Hero";
import Services from "@/component/Services";
import PaintingServices from "@/component/PaintingServices";
import PaintingBenefits from "@/component/PaintingBenefits";
import Process from "@/component/Process";
import WhyChooseUs from "@/component/WhyChooseUs";

import Promises from "@/component/Promises";
import QuickQuote from "@/component/QuickQuote";
import OurServices from "@/component/OurServices";
import SiteFooter from "@/component/SiteFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      
      <Hero />
      <Services />
      <PaintingServices />
      <PaintingBenefits />
      <OurServices />
      <Process />
      <WhyChooseUs />
       
      <Promises />
      <QuickQuote />
      <SiteFooter />
    </main>
  );
}
