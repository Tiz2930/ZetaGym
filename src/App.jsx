import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Specialties from "./components/Specialties/Specialties";
import InfoSection from "./components/InfoSection/InfoSection";
import FAQ from "./components/FAQ/FAQ";
import ContactBand from "./components/ContactBand/ContactBand";
import Footer from "./components/Footer/Footer";
import WhatsappFloat from "./components/WhatsappFloat/WhatsappFloat";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Specialties />
        <InfoSection />
        <FAQ />
        <ContactBand />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  );
}

export default App;