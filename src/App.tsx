import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CompanyIntro } from "./components/CompanyIntro";
import { Statistics } from "./components/Statistics";
import { AboutUs } from "./components/AboutUs";
import { Services } from "./components/Services";
import { ServiceDetail } from "./components/ServiceDetail";
import { WhyUs } from "./components/WhyUs";
import { Safety } from "./components/Safety";
import { Projects } from "./components/Projects";
import { Industries } from "./components/Industries";
import { Process } from "./components/Process";
import { Clients } from "./components/Clients";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CompanyIntro />
        <Statistics />
        <AboutUs />
        <Services />
        <ServiceDetail />
        <WhyUs />
        <Safety />
        <Projects />
        <Industries />
        <Process />
        <Clients />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
