import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import LatestPosts from "@/components/LatestPosts";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <WhyUs />
      <HowItWorks />
      <LatestPosts />
      <FAQ />
      <Contact />
    </main>
  );
}
