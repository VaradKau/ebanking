import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Solutions from "./components/Solutions/Solutions";
import CoreBanking from "./components/CoreBanking/CoreBanking";
import DigitalBanking from "./components/DigitalBanking/DigitalBanking";
import CTA from "./components/CTA/CTA";
import Insights from "./components/Insights/Insights";
import CaseStudies from "./components/CaseStudies/CaseStudies";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Solutions />
      <CoreBanking />
      <DigitalBanking />
      <CTA />
      <Insights />
      <CaseStudies />
      <Footer />
    </>
  );
}

export default App;