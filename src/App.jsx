import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import Gallery from './components/Gallery.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import Team from './components/Team.jsx';
import Pricing from './components/Pricing.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas font-body text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-ink focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        跳至主要內容
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <Services />
        <Gallery />
        <CtaBanner />
        <Team />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
