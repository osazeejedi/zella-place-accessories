import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../lib/supabase';
import { formatPrice } from '../lib/utils';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-luxury-black/5 rounded-2xl">
        {product.media_type === 'video' ? (
          <video
            src={product.media_url}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            muted
            loop
            playsInline
            onMouseOver={(e) => e.currentTarget.play()}
            onMouseOut={(e) => e.currentTarget.pause()}
          />
        ) : (
          <img
            src={product.media_url}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="bg-white text-luxury-black px-6 py-3 rounded-full text-xs uppercase tracking-widest font-semibold flex items-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <span>View Details</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
      <div className="mt-6 space-y-1">
        <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-black/40 font-semibold">
          {product.category}
        </p>
        <div className="flex justify-between items-start">
          <h3 className="font-serif text-xl group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="font-medium text-sm">{formatPrice(product.price)}</p>
        </div>
      </div>
    </motion.div>
  );
};
