
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, Heart, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useShop } from '../../context/ShopContext';
import { Language } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { cartCount, user } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white text-black shadow-md py-2' : 'bg-transparent text-white py-6'
      } ${isMenuOpen ? 'bg-black text-white' : ''}`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-serif font-bold tracking-widest z-50">
          EZCENTIALS
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide uppercase">
          <Link to="/category/men" className="hover:text-accent transition-colors">{t.nav.men}</Link>
          <Link to="/category/women" className="hover:text-accent transition-colors">{t.nav.women}</Link>
          <Link to="/category/accessories" className="hover:text-accent transition-colors">{t.nav.accessories}</Link>
          <Link to="/brands" className="hover:text-accent transition-colors">{t.nav.brands}</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <div className="relative">
            <button onClick={() => setShowLangMenu(!showLangMenu)} className="flex items-center hover:text-accent">
              <Globe size={20} />
              <span className="ml-1 text-xs uppercase">{language}</span>
            </button>
            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-white text-black shadow-lg rounded border border-gray-100 overflow-hidden">
                {Object.values(Language).map((lang) => (
                  <button 
                    key={lang}
                    onClick={() => { setLanguage(lang); setShowLangMenu(false); }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 uppercase"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <Link to={user ? "/profile" : "/login"} className="hover:text-accent">
            <User size={20} />
          </Link>
          <Link to="/wishlist" className="hover:text-accent hidden md:block">
            <Heart size={20} />
          </Link>
          <Link to="/cart" className="relative hover:text-accent">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-black text-white py-8 px-4 shadow-xl"
          >
            <div className="flex flex-col space-y-6 text-center font-serif text-xl">
              <Link to="/category/men">{t.nav.men}</Link>
              <Link to="/category/women">{t.nav.women}</Link>
              <Link to="/category/accessories">{t.nav.accessories}</Link>
              <Link to="/category/winter">{t.nav.winter}</Link>
              <Link to="/category/christmas">{t.nav.christmas}</Link>
              <Link to={user ? "/profile" : "/login"} className="text-accent">{user ? t.auth.accountDetails : t.auth.loginTitle}</Link>
              <div className="border-t border-gray-800 pt-6 flex justify-center space-x-4">
                 {/* Mobile Language Switcher */}
                 {Object.values(Language).map((lang) => (
                  <button 
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`text-sm uppercase ${language === lang ? 'text-accent' : 'text-gray-500'}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
