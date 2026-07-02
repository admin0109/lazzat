import { useState } from 'react';
import { AnimatePresence } from 'motion/react';

// Components
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDishes from './components/FeaturedDishes';
import About from './components/About';
import Chefs from './components/Chefs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ReservationForm from './components/ReservationForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-[#F8F8F8] font-sans antialiased selection:bg-[#d4af37]/30 selection:text-[#d4af37]">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <div key="content" className="relative">
            {/* Global floating decoration: beautiful gold star or line accents */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none" />

            <Navbar />
            
            <main>
              <Hero />
              <FeaturedDishes />
              <About />
              <Chefs />
              <Gallery />
              <Reviews />
              <ReservationForm />
              <Contact />
            </main>

            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
