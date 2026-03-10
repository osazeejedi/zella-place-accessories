import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase, Product } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';
import { Loader2, SlidersHorizontal } from 'lucide-react';
import { cn } from '../lib/utils';

export const Collection = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [activeCategory, setActiveCategory] = React.useState(searchParams.get('category') || 'All');

  const categories = ['All', 'Watches', 'Accessories', 'Jewelry', 'Limited Edition'];

  React.useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      let query = supabase.from('products').select('*').order('created_at', { ascending: false });

      if (activeCategory !== 'All') {
        query = query.eq('category', activeCategory);
      }

      const { data, error } = await query;
      if (data) setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, [activeCategory]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-bold">The Archive</p>
            <h1 className="text-5xl md:text-6xl font-serif">Our Collection</h1>
          </div>
          
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
            <SlidersHorizontal size={16} className="text-luxury-black/40 mr-2 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all whitespace-nowrap",
                  activeCategory === cat 
                    ? "bg-luxury-black text-white" 
                    : "bg-white text-luxury-black/40 border border-luxury-black/5 hover:border-luxury-black/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="animate-spin text-gold" size={48} />
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-3xl border border-luxury-black/5">
            <p className="text-luxury-black/40 italic">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};
