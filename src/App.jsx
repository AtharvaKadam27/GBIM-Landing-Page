import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import TrustedBy from "./components/TrustedBy";
import Testimonials from "./components/Testimonials";
import SeoChallenges from "./components/SeoChallenges";
import SeoServices from "./components/SeoServices";
import AiSearch from "./components/AiSearch";
import SuccessStories from "./components/SuccessStories";
import DmCockpit from "./components/DmCockpit";
import Team from "./components/Team";
import CtaBand from "./components/CtaBand";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <CaseStudies />
        <TrustedBy />
        <Testimonials />
        <SeoChallenges />
        <SeoServices />
        <AiSearch />
        <SuccessStories />
        <DmCockpit />
        <Team />
        <CtaBand />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
