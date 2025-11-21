# 💊 Pharmacy E-Commerce Store | متجر الصيدلية الإلكتروني

A modern, fully-featured e-commerce platform for pharmacies built with React, TypeScript, and Tailwind CSS. The application supports both Arabic and English languages with RTL/LTR layout switching.

## ✨ Features

### 🛒 Core E-Commerce Features
- **Product Catalog**: Browse medicines, vitamins, personal care items, and medical devices
- **Advanced Search & Filtering**: Search by name, filter by category, price, availability, and prescription requirements
- **Shopping Cart**: Add/remove products, adjust quantities, persistent cart storage
- **Checkout Process**: Complete order flow with delivery address and payment options
- **Product Details**: Comprehensive product information including dosage, ingredients, and usage instructions

### 🌐 Multi-Language Support
- **Arabic & English**: Full support for both languages
- **RTL/LTR Layout**: Automatic layout direction switching
- **Localized Content**: All UI elements and product information available in both languages

### 🎨 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Beautiful Animations**: Smooth transitions using Framer Motion
- **Intuitive Navigation**: Easy-to-use interface with clear category organization
- **Toast Notifications**: Real-time feedback for user actions

### 📦 Product Categories
- Medicines (الأدوية)
- Vitamins (الفيتامينات)
- Personal Care (العناية الشخصية)
- Baby Products (منتجات الأطفال)
- Medical Devices (الأجهزة الطبية)
- Skin Care (العناية بالبشرة)

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd /workspace/pharmacy-store
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Routing**: React Router v6
- **Internationalization**: react-i18next
- **Animations**: Framer Motion
- **Icons**: Lucide React, Heroicons
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
pharmacy-store/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Header.tsx     # Navigation header
│   │   ├── Footer.tsx     # Footer with links
│   │   └── ProductCard.tsx # Product display card
│   ├── pages/             # Page components
│   │   ├── Home.tsx       # Homepage
│   │   ├── Products.tsx   # Product listing
│   │   ├── ProductDetail.tsx # Single product view
│   │   ├── Cart.tsx       # Shopping cart
│   │   └── Checkout.tsx   # Checkout process
│   ├── context/           # React Context providers
│   │   └── CartContext.tsx # Cart state management
│   ├── data/              # Mock data
│   │   └── products.ts    # Product catalog
│   ├── i18n/              # Internationalization
│   │   └── index.ts       # Language translations
│   └── App.tsx            # Main app component
├── public/                # Static assets
├── tailwind.config.js     # Tailwind configuration
└── package.json           # Dependencies
```

## 🔧 Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (not recommended)
npm run eject
```

## 🌟 Key Features Implementation

### Shopping Cart
- Persistent storage using localStorage
- Real-time cart count updates
- Automatic tax calculation (15% VAT)
- Free shipping for orders over 100 SAR

### Product Management
- 15+ sample products with realistic data
- Stock management system
- Prescription requirement indicators
- Discount calculations and display

### Checkout Flow
1. Personal information collection
2. Delivery address input
3. Payment method selection (Credit Card, Cash on Delivery, STC Pay)
4. Order summary and confirmation

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔐 Security Features

- Input validation on all forms
- Sanitized user inputs
- Secure checkout process indication
- HTTPS-ready configuration

## 🎯 Future Enhancements

- [ ] User authentication system
- [ ] Order tracking functionality
- [ ] Real payment gateway integration
- [ ] Admin dashboard for inventory management
- [ ] Customer reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] SMS order confirmations

## 📄 License

This project is created for demonstration purposes. All product images are from Unsplash and are used for demo purposes only.

## 🤝 Support

For support or questions about this pharmacy e-commerce platform, please contact the development team.

---

**Built with ❤️ for modern pharmacy management**