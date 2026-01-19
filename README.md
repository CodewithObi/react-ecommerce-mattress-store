<div align="center">

# 🛏️ React E-Commerce Mattress Store

### A Modern, Production-Ready E-Commerce Template

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)]()

[Live Demo](#-live-demo) • [Features](#-features) • [Installation](#-quick-start) • [Documentation](#-documentation) • [License](#-license)

<img src="screenshots/hero-preview.png" alt="DreamWell Mattress Store Preview" width="800"/>

</div>

---

## 🎯 Overview

**React E-Commerce Mattress Store** is a fully-featured, production-ready e-commerce template built for mattress retailers, furniture stores, and DTC (Direct-to-Consumer) brands. 

Built with **clean OOP architecture** that makes it easy to customize, extend, and maintain. Perfect for developers who want a professional starting point without building from scratch.

---

## ✨ Features

### 🛒 Shopping Experience
- ✅ Product catalog with grid/list views
- ✅ Advanced filtering (price, size, firmness, brand)
- ✅ Real-time search and sorting
- ✅ Product quick view modal
- ✅ Detailed product pages with tabs
- ✅ Size selection with dynamic pricing

### ⚖️ Product Comparison
- ✅ Compare up to 4 products side-by-side
- ✅ Sticky comparison bar
- ✅ Feature-by-feature comparison table

### 🛍️ Shopping Cart
- ✅ Slide-out cart drawer
- ✅ Quantity controls
- ✅ Size-based pricing
- ✅ Cart persistence ready

### ⭐ Reviews & Ratings
- ✅ Star rating display
- ✅ Review count
- ✅ Verified purchase badges
- ✅ Review listing in product details

### 💳 Financing Calculator
- ✅ 0% APR financing display
- ✅ Monthly payment calculator
- ✅ Dynamic financing based on cart total

### 🎨 Design & UX
- ✅ Modern, clean UI design
- ✅ Fully responsive (mobile-first)
- ✅ Smooth animations & transitions
- ✅ Professional typography
- ✅ Trust badges & social proof

---

## 📸 Screenshots

<div align="center">

| Home Page | Product Grid |
|:---------:|:------------:|
| <img src="screenshots/home.png" width="400"/> | <img src="screenshots/products.png" width="400"/> |

| Product Detail | Shopping Cart |
|:--------------:|:-------------:|
| <img src="screenshots/product-detail.png" width="400"/> | <img src="screenshots/cart.png" width="400"/> |

| Comparison Tool | Filters |
|:---------------:|:-------:|
| <img src="screenshots/compare.png" width="400"/> | <img src="screenshots/filters.png" width="400"/> |

</div>

---

## 🏗️ Architecture

This template follows **OOP (Object-Oriented Programming)** principles with a clean, modular structure:

```
react-ecommerce-mattress-store/
│
├── 📁 models/                 # OOP Data Models
│   ├── Product.js            # Base product class
│   ├── Mattress.js           # Extends Product (inheritance)
│   ├── CartItem.js           # Cart item model
│   ├── Review.js             # Review model
│   └── User.js               # User model
│
├── 📁 services/               # Business Logic (Singleton)
│   ├── CartService.js        # Cart operations
│   └── ProductService.js     # Product operations
│
├── 📁 context/                # State Management
│   ├── CartContext.jsx       # Global cart state
│   └── ProductContext.jsx    # Global product state
│
├── 📁 components/
│   ├── 📁 base/              # Base Components (inherited)
│   │   ├── BaseButton.jsx
│   │   ├── BaseModal.jsx
│   │   ├── BaseCard.jsx
│   │   └── BaseInput.jsx
│   │
│   ├── 📁 ui/                # Reusable UI Components
│   ├── 📁 layout/            # Layout Components
│   ├── 📁 product/           # Product Components
│   ├── 📁 cart/              # Cart Components
│   ├── 📁 filter/            # Filter Components
│   └── 📁 compare/           # Comparison Components
│
└── 📁 data/                   # Static Data
    ├── products.js
    └── reviews.js
```

### Why OOP Architecture?

| Benefit | Description |
|---------|-------------|
| **🔄 Reusability** | Base components can be extended for new features |
| **📦 Modularity** | Each component/service has single responsibility |
| **🛠️ Maintainability** | Easy to update and debug |
| **📈 Scalability** | Add new product types by extending base classes |
| **🧪 Testability** | Services and models can be unit tested |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/react-ecommerce-mattress-store.git

# Navigate to project
cd react-ecommerce-mattress-store

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework |
| **Vite** | Build Tool & Dev Server |
| **Tailwind CSS** | Styling |
| **Context API** | State Management |
| **ES6 Classes** | OOP Models & Services |

---

## 📖 Documentation

### Adding New Products

1. Add product data to `data/products.js`
2. Products automatically appear in the catalog

### Creating New Product Types

```javascript
// models/Furniture.js
import Product from './Product';

class Furniture extends Product {
  constructor(data) {
    super(data);
    this.dimensions = data.dimensions;
    this.material = data.material;
  }
}
```

### Customizing Theme

Edit `tailwind.config.js` to customize colors, fonts, and spacing:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#4F46E5',  // Change brand color
    }
  }
}
```

### Connecting to Backend

Replace static data in `services/ProductService.js` with API calls:

```javascript
async getAll() {
  const response = await fetch('/api/products');
  return response.json();
}
```

---

## 📦 What's Included

- ✅ 40+ React components
- ✅ 5 OOP model classes
- ✅ 2 service classes
- ✅ 2 context providers
- ✅ Sample product data (6 mattresses)
- ✅ Sample reviews data
- ✅ Full responsive design
- ✅ Production-ready code
- ✅ Detailed documentation

---

## 🎯 Perfect For

- 🛏️ Mattress & bedding stores
- 🛋️ Furniture retailers
- 🏠 Home goods e-commerce
- 📦 DTC (Direct-to-Consumer) brands
- 🛒 Any product-based online store
- 📚 Learning OOP in React

---

## 🔮 Roadmap

- [ ] User authentication
- [ ] Wishlist functionality
- [ ] Product search
- [ ] Checkout flow
- [ ] Order management
- [ ] Admin dashboard
- [ ] Backend integration examples

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Support

Need help? Have questions?

- 📧 Email: your-email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/react-ecommerce-mattress-store/issues)

---

## ⭐ Show Your Support

If this project helped you, please give it a ⭐ on GitHub!

---

<div align="center">

**Built with ❤️ for developers who value clean code**

[⬆ Back to Top](#️-react-e-commerce-mattress-store)

</div>
