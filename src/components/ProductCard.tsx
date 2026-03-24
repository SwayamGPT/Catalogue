import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { Package, Tag, Layers } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-square overflow-hidden bg-stone-100 relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-mono font-medium tracking-wider uppercase text-stone-500 border border-black/5">
            {product.sku}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-4">
          <h3 className="font-sans font-semibold text-stone-900 text-lg leading-tight mb-1">
            {product.name}
          </h3>
          <p className="text-stone-500 text-sm line-clamp-2 leading-relaxed mb-3">
            {product.description}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">Retail</span>
            <span className="text-sm font-mono text-stone-500 line-through decoration-stone-300">
              ₹{product.retailPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-black/5">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-stone-400" />
              <span className="text-xs font-medium text-stone-600">MOQ 10+</span>
            </div>
            <span className="font-mono font-semibold text-stone-900">
              ₹{product.priceMoq10.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-100">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-medium text-emerald-700">MOQ 20+</span>
            </div>
            <span className="font-mono font-semibold text-emerald-700">
              ₹{product.priceMoq20Plus.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-violet-50 border border-violet-100">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-violet-500" />
              <span className="text-xs font-medium text-violet-700">MOQ 50+</span>
            </div>
            <span className="font-mono font-semibold text-violet-700">
              ₹{product.priceMoq50Plus.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
