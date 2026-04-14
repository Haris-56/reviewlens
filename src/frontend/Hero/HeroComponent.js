import React, { useEffect } from 'react';
import Navbar from '../Navbar/navbar';

import Section1 from './Section1';
import Section3 from './Section3';
import Section4 from './Section4';
import Footer from './Footer';

export default function Hero() {
  useEffect(() => {
    document.title = "ReviewLens | AI-Powered Shopping Insights";
  }, []);

  return (
    <div className="bg-primary text-white selection:bg-sky-500/30">
      <Navbar />
      <main>
        <Section1 />
        <Section3 />
        <Section4 />
      </main>
      <Footer />
    </div>
  );
}

