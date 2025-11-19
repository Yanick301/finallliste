import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Heart } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useLanguage();
  const { toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        {/* Hover Image Overlay (optional, assume 2nd image exists) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <img 
            src={product.images[1] || product.images[0]} 
            alt={product.name} 
            className="h-full w-full object-cover object-center"
          />
        </div>

        <button 
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-black transition-colors z-10"
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "text-red-500" : ""} />
        </button>

        {product.isNew && (
          <span className="absolute top-4 left-4 bg-black text-white text-xs px-2 py-1 uppercase tracking-widest">
            New
          </span>
        )}
      </div>

      <div className="text-center">
        <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-1">{product.brand}</h3>
        <Link to={`/product/${product.id}`}>
          <h2 className="text-base font-medium text-black hover:text-accent transition-colors line-clamp-1">{product.name}</h2>
        </Link>
        <p className="text-sm font-semibold mt-2">€{product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};