import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Collection } from './pages/Collection';
import { About } from './pages/About';
import { Admin } from './pages/Admin';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collection" element={<Collection />} />
              <Route path="/about" element={<About />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </AnimatePresence>
        </main>
        
        <footer className="bg-white border-t border-luxury-black/5 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2 space-y-6">
                <h2 className="font-serif text-3xl tracking-widest uppercase">
                  Zella <span className="text-gold">Place</span>
                </h2>
                <p className="text-luxury-black/60 text-sm max-w-sm leading-relaxed">
                  The ultimate destination for luxury timepieces and exquisite accessories. Elevating your style, one second at a time.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/40">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/" className="hover:text-gold transition-colors">Home</a></li>
                  <li><a href="/collection" className="hover:text-gold transition-colors">Collection</a></li>
                  <li><a href="/about" className="hover:text-gold transition-colors">Our Story</a></li>
                  <li><a href="/admin" className="hover:text-gold transition-colors">Admin Portal</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/40">Contact</h4>
                <ul className="space-y-2 text-sm text-luxury-black/60">
                  <li>info@zellaplace.com</li>
                  <li>+1 (555) 123-4567</li>
                  <li>123 Luxury Avenue, NY</li>
                </ul>
              </div>
            </div>
            <div className="mt-20 pt-8 border-t border-luxury-black/5 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-bold">
                © 2024 Zella Place Accessories. All Rights Reserved.
              </p>
              <div className="flex space-x-6 text-[10px] uppercase tracking-widest font-bold text-luxury-black/40">
                <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
