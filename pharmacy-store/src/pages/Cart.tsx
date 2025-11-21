import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Cart: React.FC = () => {
  const { t, i18n } = useTranslation();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getTaxAmount,
    getShippingCost,
    getFinalTotal,
    clearCart
  } = useCart();
  const isRTL = i18n.language === 'ar';

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart size={100} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">{t('cartEmpty')}</h2>
          <p className="text-gray-500 mb-6">{isRTL ? 'ابدأ بإضافة منتجات إلى سلة الشراء' : 'Start adding products to your cart'}</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            <ShoppingBag size={20} />
            {t('continueShopping')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">{t('cart')}</h1>
          <p className="text-gray-600 mt-2">
            {cartItems.length} {isRTL ? 'منتج في سلة الشراء' : 'items in your cart'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">{isRTL ? 'المنتجات' : 'Products'}</h2>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-600 text-sm font-medium"
                >
                  {isRTL ? 'مسح السلة' : 'Clear Cart'}
                </button>
              </div>
              
              <AnimatePresence>
                {cartItems.map((item, index) => {
                  const displayName = isRTL ? item.nameAr : item.name;
                  const displayDescription = isRTL ? item.descriptionAr : item.description;
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="p-4 border-b last:border-b-0"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <img
                          src={item.image}
                          alt={displayName}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        
                        {/* Product Details */}
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 mb-1">{displayName}</h3>
                          <p className="text-sm text-gray-600 mb-2">{displayDescription}</p>
                          <p className="text-sm text-gray-500">{item.manufacturer}</p>
                        </div>
                        
                        {/* Quantity & Price */}
                        <div className="text-right">
                          <p className="font-semibold text-lg text-primary-600 mb-2">
                            {(item.price * item.cartQuantity).toFixed(2)} {t('sar')}
                          </p>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 justify-end mb-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                              className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                              disabled={item.cartQuantity <= 1}
                            >
                              <Minus size={16} />
                            </button>
                            <span className="px-3 py-1 bg-gray-50 rounded-md min-w-[40px] text-center">
                              {item.cartQuantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                              className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                              disabled={item.cartQuantity >= item.quantity}
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          
                          {/* Remove Button */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-600 text-sm flex items-center gap-1 ml-auto"
                          >
                            <Trash2 size={14} />
                            {t('remove')}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="font-semibold text-lg text-gray-800 mb-4">{t('orderSummary')}</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>{t('subtotal')}</span>
                  <span>{getCartTotal().toFixed(2)} {t('sar')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>{t('tax')} (15%)</span>
                  <span>{getTaxAmount().toFixed(2)} {t('sar')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>{t('shipping')}</span>
                  <span className={getShippingCost() === 0 ? 'text-green-600' : ''}>
                    {getShippingCost() === 0 ? (isRTL ? 'مجاني' : 'Free') : `${getShippingCost().toFixed(2)} ${t('sar')}`}
                  </span>
                </div>
                
                {getCartTotal() < 100 && (
                  <div className="bg-yellow-50 p-3 rounded-lg text-sm text-yellow-800">
                    {isRTL 
                      ? `أضف منتجات بقيمة ${(100 - getCartTotal()).toFixed(2)} ريال للحصول على شحن مجاني`
                      : `Add ${(100 - getCartTotal()).toFixed(2)} SAR more for free shipping`
                    }
                  </div>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>{t('total')}</span>
                    <span className="text-primary-600">{getFinalTotal().toFixed(2)} {t('sar')}</span>
                  </div>
                </div>
              </div>
              
              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isRTL ? 'كود الخصم' : 'Promo Code'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={isRTL ? 'أدخل كود الخصم' : 'Enter promo code'}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    {isRTL ? 'تطبيق' : 'Apply'}
                  </button>
                </div>
              </div>
              
              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                {t('checkout')}
                <ArrowRight className={isRTL ? 'rotate-180' : ''} size={20} />
              </Link>
              
              {/* Continue Shopping */}
              <Link
                to="/products"
                className="w-full flex items-center justify-center gap-2 mt-3 text-primary-600 hover:text-primary-700 font-medium"
              >
                {t('continueShopping')}
              </Link>
              
              {/* Security Notice */}
              <div className="mt-6 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 text-center">
                  🔒 {isRTL ? 'جميع المعاملات آمنة ومشفرة' : 'All transactions are secure and encrypted'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;