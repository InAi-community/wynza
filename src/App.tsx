import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProblemFilter from '@/components/ProblemFilter';
import BragProof from '@/components/BragProof';
import SocialProof from '@/components/SocialProof';
import FomoBlock from '@/components/FomoBlock';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black min-h-screen font-raleway">
      <Navbar />
      <main>
        <Hero />
        <ProblemFilter />
        <BragProof />
        <SocialProof />
        <FomoBlock />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
