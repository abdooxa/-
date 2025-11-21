import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Truck, Shield, Clock, CreditCard, ArrowRight } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  // Featured products (first 8 products)
  const featuredProducts = products.slice(0, 8);
  
  // Best sellers (products with high ratings)
  const bestSellers = products.filter(p => p.rating >= 4.5).slice(0, 4);

  const features = [
    {
      icon: <Truck size={32} />,
      title: isRTL ? 'توصيل سريع' : 'Fast Delivery',
      description: isRTL ? 'خلال 60 دقيقة' : 'Within 60 minutes',
    },
    {
      icon: <Shield size={32} />,
      title: isRTL ? 'منتجات أصلية' : 'Original Products',
      description: isRTL ? '100% مضمونة' : '100% Guaranteed',
    },
    {
      icon: <Clock size={32} />,
      title: isRTL ? 'خدمة 24/7' : '24/7 Service',
      description: isRTL ? 'نعمل طوال الأسبوع' : 'Available all week',
    },
    {
      icon: <CreditCard size={32} />,
      title: isRTL ? 'دفع آمن' : 'Secure Payment',
      description: isRTL ? 'طرق دفع متعددة' : 'Multiple payment methods',
    },
  ];

  const bannerSlides = [
    {
      title: isRTL ? 'صيدليتك الموثوقة' : 'Your Trusted Pharmacy',
      subtitle: isRTL ? 'أدوية ومستلزمات طبية بأفضل الأسعار' : 'Medicines and medical supplies at the best prices',
      image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=1200',
      cta: isRTL ? 'تسوق الآن' : 'Shop Now',
    },
    {
      title: isRTL ? 'عروض خاصة على الفيتامينات' : 'Special Offers on Vitamins',
      subtitle: isRTL ? 'خصومات تصل إلى 30%' : 'Discounts up to 30%',
      image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=1200',
      cta: isRTL ? 'اكتشف العروض' : 'Discover Offers',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={bannerSlides[0].image}
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <motion.div 
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {bannerSlides[0].title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {bannerSlides[0].subtitle}
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-lg"
            >
              {bannerSlides[0].cta}
              <ArrowRight className={isRTL ? 'rotate-180' : ''} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="text-primary-600 mb-3 flex justify-center">{feature.icon}</div>
                  <h3 className="font-semibold text-gray-800 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              {t('categories')}
            </h2>
            <Link
              to="/categories"
              className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              {t('allCategories')}
              <ChevronRight className={isRTL ? 'rotate-180' : ''} />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  to={`/products?category=${category.id}`}
                  className="block bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow group"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="font-medium text-gray-800">
                    {isRTL ? category.nameAr : category.nameEn}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              {isRTL ? 'الأكثر مبيعاً' : 'Best Sellers'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              {isRTL ? 'منتجات مميزة' : 'Featured Products'}
            </h2>
            <Link
              to="/products"
              className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              {t('products')}
              <ChevronRight className={isRTL ? 'rotate-180' : ''} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {isRTL ? 'احصل على استشارة طبية مجانية' : 'Get Free Medical Consultation'}
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {isRTL 
                ? 'فريقنا من الصيادلة المختصين جاهز لمساعدتك على مدار الساعة'
                : 'Our team of specialized pharmacists is ready to help you 24/7'
              }
            </p>
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg">
              {isRTL ? 'تواصل معنا الآن' : 'Contact Us Now'}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;