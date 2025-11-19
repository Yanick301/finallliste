
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { BRANDS, getFeaturedProducts } from '../services/mockData';
import { ProductCard } from '../components/Product/ProductCard';
import { Button } from '../components/UI/Button';
import { ArrowRight, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { translations } from '../i18n/translations';

// Helper to get extended translations safely
const useExtendedTranslation = () => {
  const { language } = useLanguage();
  return translations[language] as any;
};

export const Home: React.FC = () => {
  const t = useExtendedTranslation();
  const featuredProducts = getFeaturedProducts();

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      
      {/* HERO SECTION - Updated for Boutique Feel */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {/* Using a more fashion-editorial image */}
          <img 
            src="https://picsum.photos/id/338/1920/1080" 
            alt="EZCENTIALS Boutique" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="absolute inset-0 flex flex-col items-start justify-center container mx-auto px-8 md:px-16 text-white">
          <motion.div 
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
            className="max-w-2xl"
          >
            <motion.span variants={fadeIn} className="inline-block bg-white text-black px-3 py-1 text-xs font-bold uppercase tracking-widest mb-6">
              Multi-Brand Boutique
            </motion.span>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-[1.1]">
              {t.hero.title}
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-200 mb-10 font-light max-w-lg leading-relaxed">
              {t.hero.subtitle}
            </motion.p>
            <motion.div variants={fadeIn}>
              <Link to="/category/winter">
                <Button variant="secondary" className="min-w-[220px]">{t.hero.cta}</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* USP / SERVICE BAR */}
      <section className="bg-gray-100 border-b border-gray-200 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-center md:justify-between items-center space-y-2 md:space-y-0 text-xs md:text-sm text-gray-600 uppercase tracking-wide font-medium">
            <div className="flex items-center gap-2">
              <Truck size={16} /> <span>{t.home.usp_shipping}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} /> <span>{t.home.usp_authentic}</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw size={16} /> <span>{t.home.usp_return}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED BRANDS MARQUEE */}
      <section className="py-12 bg-white overflow-hidden">
        <h3 className="text-center text-sm uppercase tracking-widest text-gray-400 mb-8">{t.home.brands_title}</h3>
        <div className="flex whitespace-nowrap animate-marquee">
          {[...BRANDS, ...BRANDS].map((brand, idx) => (
            <span key={idx} className="mx-12 text-2xl md:text-3xl font-serif text-black uppercase tracking-widest hover:text-accent transition-colors cursor-pointer">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* SHOP BY CATEGORY TILES */}
      <section className="py-16 px-4 container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif mb-2">{t.home.section_categories}</h2>
          <div className="h-1 w-20 bg-black mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
          <Link to="/category/women" className="relative group h-full overflow-hidden block">
            <img src="https://picsum.photos/id/64/800/1200" alt="Women" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-4xl font-serif italic">{t.nav.women}</h3>
              <span className="text-xs uppercase tracking-widest border-b border-white pb-1 opacity-0 group-hover:opacity-100 transition-opacity delay-100">Shop Now</span>
            </div>
          </Link>

          <Link to="/category/men" className="relative group h-full overflow-hidden block">
            <img src="https://picsum.photos/id/91/800/1200" alt="Men" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-4xl font-serif italic">{t.nav.men}</h3>
              <span className="text-xs uppercase tracking-widest border-b border-white pb-1 opacity-0 group-hover:opacity-100 transition-opacity delay-100">Shop Now</span>
            </div>
          </Link>

          <div className="grid grid-rows-2 gap-4">
            <Link to="/category/accessories" className="relative group h-full overflow-hidden block">
              <img src="https://picsum.photos/id/250/800/600" alt="Accessories" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-serif italic">{t.nav.accessories}</h3>
              </div>
            </Link>
             <Link to="/category/winter" className="relative group h-full overflow-hidden block">
              <img src="https://picsum.photos/id/319/800/600" alt="Winter" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-serif italic">{t.nav.winter}</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-2">{t.home.section_new}</h2>
              <p className="text-gray-500 text-sm">Fresh styles from Paris, Milan & London.</p>
            </div>
            <Link to="/category/women" className="hidden md:flex items-center text-sm font-bold uppercase tracking-widest hover:text-accent mt-4 md:mt-0">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/category/women">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img src="https://picsum.photos/id/325/800/1000" alt="Editorial" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-8 shadow-xl hidden lg:block max-w-xs">
                <p className="font-serif italic text-2xl mb-2">"Elegance is the only beauty that never fades."</p>
                <p className="text-xs uppercase tracking-widest text-gray-400">— Audrey Hepburn</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-accent text-sm font-bold uppercase tracking-widest mb-4 block">{t.home.section_editorial}</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">{t.home.editorial_title}</h2>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                {t.home.editorial_subtitle} From oversized coats to delicate cashmere, 
                explore the textures that will define your winter wardrobe. 
                EZCENTIALS brings you the finest selection from top European houses.
              </p>
              <Link to="/category/winter">
                <Button className="px-10">{t.home.editorial_btn}</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER / FOOTER PROMO */}
      <section className="py-24 bg-black text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Join the EZCENTIALS Club</h2>
          <p className="text-gray-400 mb-8">Sign up for early access to new arrivals, exclusive sales, and style advice.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-transparent border border-white/30 py-3 px-4 text-white placeholder-gray-500 outline-none focus:border-white transition-colors"
            />
            <Button variant="secondary">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
};
