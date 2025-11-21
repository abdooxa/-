import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState('');
  const isRTL = i18n.language === 'ar';

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success(t('success'), {
        position: 'bottom-center',
      });
      setEmail('');
    }
  };

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      {/* Newsletter Section */}
      <div className="bg-primary-600 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-2">{t('newsletter')}</h3>
              <p className="text-primary-100">{t('subscribeNewsletter')}</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('email')}
                required
                className="px-4 py-2 rounded-lg text-gray-900 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="bg-white text-primary-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                <Send size={18} />
                {t('subscribe')}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white text-primary-600 rounded-lg p-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 8V6C9 4.34315 10.3431 3 12 3C13.6569 3 15 4.34315 15 6V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M5 8H19V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 12V16M10 14H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold">{t('pharmacyName')}</h2>
                <p className="text-gray-400 text-sm">{t('freeShipping')}</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              {isRTL ? 
                'نحن صيدلية رائدة نقدم أفضل المنتجات الصحية والأدوية بأسعار منافسة مع خدمة توصيل سريعة وآمنة.' :
                'We are a leading pharmacy offering the best health products and medicines at competitive prices with fast and safe delivery service.'
              }
            </p>
            <div className="space-y-2">
              <p className="flex items-center gap-2 text-gray-400">
                <MapPin size={18} />
                {isRTL ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
              </p>
              <p className="flex items-center gap-2 text-gray-400">
                <Phone size={18} />
                920000000
              </p>
              <p className="flex items-center gap-2 text-gray-400">
                <Mail size={18} />
                info@healthpharmacy.sa
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('products')}</h3>
            <ul className="space-y-2">
              <li><a href="/products?category=medicines" className="text-gray-400 hover:text-white transition-colors">{t('medicines')}</a></li>
              <li><a href="/products?category=vitamins" className="text-gray-400 hover:text-white transition-colors">{t('vitamins')}</a></li>
              <li><a href="/products?category=personalCare" className="text-gray-400 hover:text-white transition-colors">{t('personalCare')}</a></li>
              <li><a href="/products?category=babyProducts" className="text-gray-400 hover:text-white transition-colors">{t('babyProducts')}</a></li>
              <li><a href="/products?category=medicalDevices" className="text-gray-400 hover:text-white transition-colors">{t('medicalDevices')}</a></li>
              <li><a href="/products?category=skinCare" className="text-gray-400 hover:text-white transition-colors">{t('skinCare')}</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{isRTL ? 'خدمة العملاء' : 'Customer Service'}</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">{t('aboutUs')}</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">{t('contactUs')}</a></li>
              <li><a href="/privacy" className="text-gray-400 hover:text-white transition-colors">{t('privacyPolicy')}</a></li>
              <li><a href="/terms" className="text-gray-400 hover:text-white transition-colors">{t('termsConditions')}</a></li>
              <li><a href="/faq" className="text-gray-400 hover:text-white transition-colors">{isRTL ? 'الأسئلة الشائعة' : 'FAQ'}</a></li>
              <li><a href="/returns" className="text-gray-400 hover:text-white transition-colors">{isRTL ? 'سياسة الإرجاع' : 'Return Policy'}</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('followUs')}</h3>
            <div className="flex gap-3 mb-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
            
            {/* Payment Methods */}
            <h4 className="text-sm font-semibold mb-3">{isRTL ? 'طرق الدفع المقبولة' : 'Accepted Payment Methods'}</h4>
            <div className="flex gap-2 flex-wrap">
              <div className="bg-gray-800 px-3 py-1 rounded text-xs">Visa</div>
              <div className="bg-gray-800 px-3 py-1 rounded text-xs">Mastercard</div>
              <div className="bg-gray-800 px-3 py-1 rounded text-xs">Mada</div>
              <div className="bg-gray-800 px-3 py-1 rounded text-xs">Apple Pay</div>
              <div className="bg-gray-800 px-3 py-1 rounded text-xs">STC Pay</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-400 text-sm">
            © 2024 {t('pharmacyName')}. {isRTL ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;