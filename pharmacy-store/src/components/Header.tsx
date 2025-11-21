import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Search, Menu, X, Globe, Phone, Clock, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { getCartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const cartCount = getCartCount();
  const isRTL = i18n.language === 'ar';

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    document.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <Truck size={16} />
                {t('deliveryInfo')}
              </span>
              <span className="hidden sm:flex items-center gap-2">
                <Clock size={16} />
                {t('workingHours')}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:920000000" className="flex items-center gap-2 hover:text-primary-100">
                <Phone size={16} />
                920000000
              </a>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 hover:text-primary-100 transition-colors"
              >
                <Globe size={16} />
                {i18n.language === 'ar' ? 'English' : 'العربية'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary-500 text-white rounded-lg p-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 8V6C9 4.34315 10.3431 3 12 3C13.6569 3 15 4.34315 15 6V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M5 8H19V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 12V16M10 14H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{t('pharmacyName')}</h1>
                <p className="text-xs text-gray-500">{t('freeShipping')}</p>
              </div>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className={`w-full px-4 py-2 ${isRTL ? 'pr-10' : 'pl-10'} border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500`}
                />
                <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-gray-400`} size={20} />
              </div>
            </div>

            {/* Navigation - Desktop */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                {t('home')}
              </Link>
              <Link to="/products" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                {t('products')}
              </Link>
              <Link to="/categories" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                {t('categories')}
              </Link>
              <Link to="/cart" className="relative text-gray-700 hover:text-primary-600 transition-colors">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                    {cartCount}
                  </span>
                )}
              </Link>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Search Bar - Mobile */}
          <div className="md:hidden pb-3">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className={`w-full px-4 py-2 ${isRTL ? 'pr-10' : 'pl-10'} border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500`}
              />
              <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-gray-400`} size={20} />
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4">
              <Link
                to="/"
                className="block py-2 text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link
                to="/products"
                className="block py-2 text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('products')}
              </Link>
              <Link
                to="/categories"
                className="block py-2 text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('categories')}
              </Link>
              <Link
                to="/cart"
                className="block py-2 text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('cart')} {cartCount > 0 && `(${cartCount})`}
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;