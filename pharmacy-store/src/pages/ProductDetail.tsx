import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Heart, Share2, Shield, Truck, Clock, ChevronLeft, Star, Plus, Minus, Package } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const isRTL = i18n.language === 'ar';
  
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isFavorite, setIsFavorite] = useState(false);

  const product = products.find(p => p.id === id);
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            {isRTL ? 'المنتج غير موجود' : 'Product not found'}
          </h2>
          <Link
            to="/products"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            {t('continueShopping')}
          </Link>
        </div>
      </div>
    );
  }

  const displayName = isRTL ? product.nameAr : product.name;
  const displayDescription = isRTL ? product.descriptionAr : product.description;
  
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Related products
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: displayName,
        text: displayDescription,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success(isRTL ? 'تم نسخ الرابط' : 'Link copied to clipboard');
    }
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 
      (isRTL ? 'تم الإزالة من المفضلة' : 'Removed from favorites') : 
      (isRTL ? 'تم الإضافة إلى المفضلة' : 'Added to favorites')
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-primary-600">
              {t('home')}
            </Link>
            <span className="text-gray-400">/</span>
            <Link to="/products" className="text-gray-500 hover:text-primary-600">
              {t('products')}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-800 font-medium">{displayName}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6"
        >
          <ChevronLeft className={isRTL ? 'rotate-180' : ''} size={20} />
          {t('back')}
        </button>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <div className="relative h-96 lg:h-full">
              <img
                src={product.image}
                alt={displayName}
                className="w-full h-full object-cover"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {discountPercentage > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    -{discountPercentage}%
                  </span>
                )}
                {product.prescription && (
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    Rx {isRTL ? 'يتطلب وصفة' : 'Prescription Required'}
                  </span>
                )}
              </div>
              
              {/* Share and Favorite Buttons */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button
                  onClick={handleShare}
                  className="bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                >
                  <Share2 size={20} />
                </button>
                <button
                  onClick={toggleFavorite}
                  className="bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                >
                  <Heart size={20} className={isFavorite ? 'fill-red-500 text-red-500' : ''} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            {/* Category & Manufacturer */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <span>{product.manufacturer}</span>
              <span>•</span>
              <span>{isRTL ? 
                categories.find(c => c.id === product.category)?.nameAr :
                categories.find(c => c.id === product.category)?.nameEn
              }</span>
            </div>

            {/* Product Name */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              {displayName}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className={index < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-600">({product.rating})</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">{product.reviews} {isRTL ? 'تقييم' : 'reviews'}</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-6">
              {displayDescription}
            </p>

            {/* Product Info */}
            {(product.activeIngredient || product.dosage) && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                {product.activeIngredient && (
                  <div className="mb-2">
                    <span className="font-semibold text-gray-700">
                      {isRTL ? 'المادة الفعالة: ' : 'Active Ingredient: '}
                    </span>
                    <span className="text-gray-600">{product.activeIngredient}</span>
                  </div>
                )}
                {product.dosage && (
                  <div>
                    <span className="font-semibold text-gray-700">
                      {isRTL ? 'الجرعة: ' : 'Dosage: '}
                    </span>
                    <span className="text-gray-600">{product.dosage}</span>
                  </div>
                )}
              </div>
            )}

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary-600">
                  {product.price.toFixed(2)} {t('sar')}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    {product.originalPrice.toFixed(2)} {t('sar')}
                  </span>
                )}
              </div>
              {discountPercentage > 0 && (
                <p className="text-sm text-green-600 mt-1">
                  {isRTL ? `وفر ${(product.originalPrice! - product.price).toFixed(2)} ريال` :
                    `Save ${(product.originalPrice! - product.price).toFixed(2)} SAR`
                  }
                </p>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
              <Package size={20} className={product.inStock ? 'text-green-500' : 'text-red-500'} />
              <span className={`font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                {product.inStock ? 
                  `${t('inStock')} (${product.quantity} ${isRTL ? 'متوفر' : 'available'})` : 
                  t('outOfStock')
                }
              </span>
            </div>

            {/* Quantity Selector */}
            {product.inStock && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('quantity')}
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus size={20} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(product.quantity, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="w-20 text-center px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    min="1"
                    max={product.quantity}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                    disabled={quantity >= product.quantity}
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold transition-colors mb-6 ${
                product.inStock
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ShoppingCart size={20} />
              {product.inStock ? t('addToCart') : t('outOfStock')}
            </button>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 border-t pt-6">
              <div className="text-center">
                <Truck className="mx-auto text-primary-600 mb-2" size={24} />
                <p className="text-xs text-gray-600">{isRTL ? 'توصيل سريع' : 'Fast Delivery'}</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto text-primary-600 mb-2" size={24} />
                <p className="text-xs text-gray-600">{isRTL ? 'منتج أصلي' : 'Original Product'}</p>
              </div>
              <div className="text-center">
                <Clock className="mx-auto text-primary-600 mb-2" size={24} />
                <p className="text-xs text-gray-600">{isRTL ? 'متاح 24/7' : 'Available 24/7'}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-12">
          <div className="border-b">
            <div className="flex">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'description' 
                    ? 'text-primary-600 border-b-2 border-primary-600' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {isRTL ? 'الوصف' : 'Description'}
              </button>
              <button
                onClick={() => setActiveTab('usage')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'usage' 
                    ? 'text-primary-600 border-b-2 border-primary-600' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {isRTL ? 'طريقة الاستخدام' : 'How to Use'}
              </button>
              <button
                onClick={() => setActiveTab('warnings')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'warnings' 
                    ? 'text-primary-600 border-b-2 border-primary-600' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {isRTL ? 'التحذيرات' : 'Warnings'}
              </button>
            </div>
          </div>
          
          <div className="p-6">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-600">{displayDescription}</p>
                {product.activeIngredient && (
                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-800 mb-2">
                      {isRTL ? 'المكونات' : 'Ingredients'}
                    </h3>
                    <p className="text-gray-600">{product.activeIngredient}</p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'usage' && (
              <div className="prose max-w-none">
                <p className="text-gray-600">
                  {product.dosage || (isRTL ? 
                    'يرجى اتباع تعليمات الطبيب أو الصيدلي للاستخدام الصحيح لهذا المنتج.' :
                    'Please follow your doctor or pharmacist instructions for proper use of this product.'
                  )}
                </p>
              </div>
            )}
            
            {activeTab === 'warnings' && (
              <div className="prose max-w-none">
                <ul className="text-gray-600 space-y-2">
                  <li>{isRTL ? 'يحفظ بعيداً عن متناول الأطفال' : 'Keep out of reach of children'}</li>
                  <li>{isRTL ? 'يحفظ في مكان بارد وجاف' : 'Store in a cool, dry place'}</li>
                  <li>{isRTL ? 'لا تتجاوز الجرعة الموصى بها' : 'Do not exceed recommended dosage'}</li>
                  {product.prescription && (
                    <li className="text-yellow-600 font-medium">
                      {isRTL ? 'يتطلب وصفة طبية' : 'Prescription required'}
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {isRTL ? 'منتجات ذات صلة' : 'Related Products'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper to find categories
const categories = [
  { id: 'medicines', nameAr: 'الأدوية', nameEn: 'Medicines' },
  { id: 'vitamins', nameAr: 'الفيتامينات', nameEn: 'Vitamins' },
  { id: 'personalCare', nameAr: 'العناية الشخصية', nameEn: 'Personal Care' },
  { id: 'babyProducts', nameAr: 'منتجات الأطفال', nameEn: 'Baby Products' },
  { id: 'medicalDevices', nameAr: 'الأجهزة الطبية', nameEn: 'Medical Devices' },
  { id: 'skinCare', nameAr: 'العناية بالبشرة', nameEn: 'Skin Care' },
];

export default ProductDetail;