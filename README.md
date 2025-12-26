# 🛒 E-Commerce Web App

A modern **E-Commerce Web Application** built with **Next.js** that simulates a real online shopping experience, including authentication, cart, wishlist, product details, and checkout system.

---

## ✨ Features

### 🔐 Authentication
- Register
- Login
- Forget Password Flow
  - Send reset code
  - Verify reset code
  - Reset password
- Protected routes using NextAuth

---

### 🛍️ Products
- Products listing page
- Product details page
- Reusable product card component
- Add to cart from:
  - Product card
  - Product details page
- Add to wishlist from:
  - Product card
  - Product details page

---

### 🛒 Cart
- Add products to cart
- Remove products from cart
- Update product quantity (without page reload)
- Clear cart
- Real-time cart updates using Context API

---

### ❤️ Wishlist
- Add products to wishlist
- Remove products from wishlist
- Shared wishlist state across the app
- Synced heart icon state

---

### 💳 Checkout & Orders
- Shipping address form
- Phone number validation (Egyptian numbers)
- Payment methods:
  - 💳 Visa (Stripe)
  - 💵 Cash on Delivery
- Redirect to Orders page after successful checkout
- Orders page with order details

---

### 📱 UI & UX
- Fully responsive design
- Mobile-friendly layouts
- Clean and modern UI using **shadcn/ui**
- Toast notifications for user feedback
- No unnecessary loaders (UX optimized)

---

## 🧰 Tech Stack

- ⚛️ Next.js (App Router)
- 🟦 TypeScript
- 🔐 NextAuth
- 📝 React Hook Form
- ✅ Zod Validation
- 🌐 Context API
- 🎨 Tailwind CSS
- 🧩 shadcn/ui
- 🔗 REST APIs
- 💳 Stripe Checkout
