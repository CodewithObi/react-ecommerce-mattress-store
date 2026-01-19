# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-19

### Added
- 🎉 Initial release
- ✨ Product catalog with 6 sample mattresses
- 🔍 Advanced filtering (price, size, firmness, brand)
- 📊 Product sorting (featured, price, rating)
- ⚖️ Product comparison tool (up to 4 products)
- 🛒 Shopping cart with slide-out drawer
- 📦 Product detail modal with tabs
- ⭐ Star ratings and reviews display
- 💳 Financing calculator
- 📱 Fully responsive design
- 🏗️ OOP architecture with models and services
- 🎨 Modern UI with Tailwind CSS
- ⚡ Vite build system

### Architecture
- `Product` base class with `Mattress` inheritance
- `CartService` and `ProductService` singletons
- `CartContext` and `ProductContext` for state management
- Base components (`BaseButton`, `BaseModal`, `BaseCard`, `BaseInput`)
- Modular component structure

---

## [Unreleased]

### Planned
- User authentication
- Wishlist functionality
- Product search
- Checkout flow
- Order management
- Admin dashboard
