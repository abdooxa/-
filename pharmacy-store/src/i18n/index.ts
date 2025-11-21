import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      // Navigation
      home: 'الرئيسية',
      products: 'المنتجات',
      categories: 'الفئات',
      cart: 'سلة الشراء',
      search: 'البحث',
      searchPlaceholder: 'ابحث عن الأدوية أو المنتجات...',
      
      // Product
      addToCart: 'أضف إلى السلة',
      inStock: 'متوفر',
      outOfStock: 'غير متوفر',
      price: 'السعر',
      sar: 'ريال',
      viewDetails: 'عرض التفاصيل',
      
      // Categories
      allCategories: 'جميع الفئات',
      medicines: 'الأدوية',
      vitamins: 'الفيتامينات',
      personalCare: 'العناية الشخصية',
      babyProducts: 'منتجات الأطفال',
      medicalDevices: 'الأجهزة الطبية',
      skinCare: 'العناية بالبشرة',
      
      // Cart
      cartEmpty: 'سلة الشراء فارغة',
      continueShopping: 'متابعة التسوق',
      checkout: 'إتمام الطلب',
      subtotal: 'المجموع الفرعي',
      tax: 'الضريبة',
      shipping: 'الشحن',
      total: 'المجموع الكلي',
      quantity: 'الكمية',
      remove: 'إزالة',
      
      // Checkout
      orderSummary: 'ملخص الطلب',
      deliveryAddress: 'عنوان التوصيل',
      paymentMethod: 'طريقة الدفع',
      placeOrder: 'تأكيد الطلب',
      name: 'الاسم',
      phone: 'رقم الجوال',
      address: 'العنوان',
      city: 'المدينة',
      
      // Footer
      aboutUs: 'من نحن',
      contactUs: 'اتصل بنا',
      privacyPolicy: 'سياسة الخصوصية',
      termsConditions: 'الشروط والأحكام',
      followUs: 'تابعنا',
      newsletter: 'النشرة الإخبارية',
      subscribeNewsletter: 'اشترك في نشرتنا الإخبارية',
      email: 'البريد الإلكتروني',
      subscribe: 'اشترك',
      
      // Messages
      addedToCart: 'تم إضافة المنتج إلى سلة الشراء',
      removedFromCart: 'تم إزالة المنتج من سلة الشراء',
      orderPlaced: 'تم تقديم طلبك بنجاح',
      requiredField: 'هذا الحقل مطلوب',
      invalidEmail: 'البريد الإلكتروني غير صحيح',
      invalidPhone: 'رقم الجوال غير صحيح',
      
      // Common
      loading: 'جاري التحميل...',
      error: 'حدث خطأ',
      success: 'نجح',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      back: 'رجوع',
      next: 'التالي',
      previous: 'السابق',
      close: 'إغلاق',
      
      // Header
      pharmacyName: 'صيدلية الصحة',
      deliveryInfo: 'توصيل سريع خلال 60 دقيقة',
      workingHours: 'نعمل 24/7',
      freeShipping: 'شحن مجاني للطلبات فوق 100 ريال',
    }
  },
  en: {
    translation: {
      // Navigation
      home: 'Home',
      products: 'Products',
      categories: 'Categories',
      cart: 'Cart',
      search: 'Search',
      searchPlaceholder: 'Search for medicines or products...',
      
      // Product
      addToCart: 'Add to Cart',
      inStock: 'In Stock',
      outOfStock: 'Out of Stock',
      price: 'Price',
      sar: 'SAR',
      viewDetails: 'View Details',
      
      // Categories
      allCategories: 'All Categories',
      medicines: 'Medicines',
      vitamins: 'Vitamins',
      personalCare: 'Personal Care',
      babyProducts: 'Baby Products',
      medicalDevices: 'Medical Devices',
      skinCare: 'Skin Care',
      
      // Cart
      cartEmpty: 'Your cart is empty',
      continueShopping: 'Continue Shopping',
      checkout: 'Checkout',
      subtotal: 'Subtotal',
      tax: 'Tax',
      shipping: 'Shipping',
      total: 'Total',
      quantity: 'Quantity',
      remove: 'Remove',
      
      // Checkout
      orderSummary: 'Order Summary',
      deliveryAddress: 'Delivery Address',
      paymentMethod: 'Payment Method',
      placeOrder: 'Place Order',
      name: 'Name',
      phone: 'Phone',
      address: 'Address',
      city: 'City',
      
      // Footer
      aboutUs: 'About Us',
      contactUs: 'Contact Us',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms & Conditions',
      followUs: 'Follow Us',
      newsletter: 'Newsletter',
      subscribeNewsletter: 'Subscribe to our newsletter',
      email: 'Email',
      subscribe: 'Subscribe',
      
      // Messages
      addedToCart: 'Product added to cart',
      removedFromCart: 'Product removed from cart',
      orderPlaced: 'Your order has been placed successfully',
      requiredField: 'This field is required',
      invalidEmail: 'Invalid email address',
      invalidPhone: 'Invalid phone number',
      
      // Common
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success',
      cancel: 'Cancel',
      confirm: 'Confirm',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      close: 'Close',
      
      // Header
      pharmacyName: 'Health Pharmacy',
      deliveryInfo: 'Fast delivery within 60 minutes',
      workingHours: 'Open 24/7',
      freeShipping: 'Free shipping on orders over 100 SAR',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;