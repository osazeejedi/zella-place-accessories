import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Watch, Gem, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase, Product } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .limit(4)
        .order('created_at', { ascending: false });

      if (data) setFeaturedProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Watch"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-luxury-black/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <p className="text-xs uppercase tracking-[0.4em] mb-4 font-semibold text-gold">
              Timeless Elegance
            </p>
            <h1 className="text-6xl md:text-8xl font-serif leading-tight mb-8">
              Precision in <br />
              <span className="italic">Every Second</span>
            </h1>
            <p className="text-lg text-white/80 mb-10 font-light max-w-md">
              Discover our curated collection of luxury timepieces and exquisite accessories designed for the modern connoisseur.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/collection"
                className="bg-gold hover:bg-gold/90 text-white px-10 py-4 rounded-full text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center space-x-2"
              >
                <span>Explore Collection</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="border border-white/30 hover:border-white text-white px-10 py-4 rounded-full text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center"
              >
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Vertical Rail Text */}
        <div className="absolute right-8 bottom-24 hidden lg:block">
          <p className="writing-mode-vertical-rl transform rotate-180 text-[10px] uppercase tracking-[0.5em] text-white/40 font-bold">
            ESTABLISHED MMXXIV — ZELLA PLACE
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gold-light rounded-full flex items-center justify-center mx-auto mb-6">
                <Watch className="text-gold" size={28} />
              </div>
              <h3 className="font-serif text-2xl">Master Craftsmanship</h3>
              <p className="text-luxury-black/60 text-sm leading-relaxed">
                Each timepiece is meticulously assembled by master watchmakers with decades of experience.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gold-light rounded-full flex items-center justify-center mx-auto mb-6">
                <Gem className="text-gold" size={28} />
              </div>
              <h3 className="font-serif text-2xl">Premium Materials</h3>
              <p className="text-luxury-black/60 text-sm leading-relaxed">
                We use only the finest materials, from surgical-grade steel to ethically sourced gemstones.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gold-light rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="text-gold" size={28} />
              </div>
              <h3 className="font-serif text-2xl">Lifetime Warranty</h3>
              <p className="text-luxury-black/60 text-sm leading-relaxed">
                Our commitment to quality is backed by a comprehensive lifetime warranty on all movements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-gold font-bold">New Arrivals</p>
              <h2 className="text-4xl md:text-5xl font-serif">Featured Collection</h2>
            </div>
            <Link to="/collection" className="text-xs uppercase tracking-widest font-bold border-b border-luxury-black pb-1 hover:text-gold hover:border-gold transition-all">
              View All
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="aspect-[3/4] bg-luxury-black/5 rounded-2xl" />
                  <div className="h-4 bg-luxury-black/5 w-1/2 rounded" />
                  <div className="h-6 bg-luxury-black/5 w-3/4 rounded" />
                </div>
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-luxury-black/5">
              <p className="text-luxury-black/40 italic">No products available yet. Visit the CMS to add some.</p>
            </div>
          )}
        </div>
      </section>

      {/* Split CTA Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative h-[600px] overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1000"
            alt="Watches"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-luxury-black/30 flex flex-col items-center justify-center text-white p-12 text-center">
            <h3 className="text-4xl font-serif mb-6">The Watch Collection</h3>
            <Link to="/collection?category=watches" className="px-8 py-3 border border-white rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-luxury-black transition-all">
              Discover Watches
            </Link>
          </div>
        </div>
        <div className="relative h-[600px] overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1611085583191-a3b130944357?auto=format&fit=crop&q=80&w=1000"
            alt="Accessories"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-luxury-black/30 flex flex-col items-center justify-center text-white p-12 text-center">
            <h3 className="text-4xl font-serif mb-6">Exquisite Accessories</h3>
            <Link to="/collection?category=accessories" className="px-8 py-3 border border-white rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-luxury-black transition-all">
              Shop Accessories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
