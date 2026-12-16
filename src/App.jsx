import React, { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import Treatments from "./components/Treatments";
import Journey from "./components/Journey";
import Stories from "./components/Stories";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhatsApp from "./components/WhatsApp";
import Preloader from "./components/Preloader";

export default function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  return (
    <>
      <div inert={loading}>
        <a className="skip-link" href="#home">Skip to content</a>
        <Navbar />
        <main>
          <Hero />
          <Treatments />
          <WhyChoose />
          <Journey />
          <Stories />
          <FAQ />
        </main>
        <Footer />
        <WhatsApp />
      </div>
      {loading && <Preloader onComplete={finishLoading} />}
    </>
  );
}
