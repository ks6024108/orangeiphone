import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustBar from "../components/TrustBar";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import DeviceShowcase from "../components/DeviceShowcase";

import RepairProcess from "../components/RepairProcess";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyChooseUs />
      <DeviceShowcase />

      <RepairProcess />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
