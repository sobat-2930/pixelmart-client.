<div align="center">

<br />

# Pixel**Mart**

### The marketplace where creators sell pixels and buyers ship faster.

A multi-vendor digital marketplace for website templates, UI kits, source code, graphics, illustrations and e-books.

<br />

[![Live Site](https://img.shields.io/badge/LIVE-SITE-7c5cff?style=for-the-badge&logo=vercel&logoColor=white)](YOUR_LIVE_URL)
[![Server Repo](https://img.shields.io/badge/SERVER-REPOSITORY-c8f535?style=for-the-badge&logo=github&logoColor=black)](YOUR_SERVER_REPO_URL)

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47a248?style=flat-square&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635bff?style=flat-square&logo=stripe&logoColor=white)

<br />

**Live URL:** [YOUR_LIVE_URL](YOUR_LIVE_URL)

</div>

---

## Purpose

Independent creators struggle to find a fair, simple place to sell digital work, and buyers struggle to trust what
they download. **PixelMart** connects both sides: creators publish products that are reviewed by an admin before they
go live, and buyers discover, purchase and securely download them with verified reviews and transparent product
details.

This repository is the **client** application. The Express API lives in a separate repository.

---

## Key Features

### For everyone

| | Feature |
|---|---|
| **Discovery** | Hero search, featured and trending products, featured creators, verified customer reviews |
| **Explore** | Server-side search, category, price, rating and file type filters, four sorting options and pagination that all work together through URL parameters |
| **AI Product Finder** | Describe a project in plain words and get recommendations from real marketplace products |
| **Product Details** | Image gallery, file type and size, tags, seller profile, verified reviews |
| **Experience** | Custom dark design system, Motion animations, fully responsive, loading, error and 404 pages |

### Three roles, three dashboards

| Role | What they can do |
|---|---|
| **Buyer** | Purchases and order details, downloads, one review per purchased product, wishlist, profile |
| **Seller** | Sales and earnings charts, submit products for approval, manage and archive own products, 90% earnings after 10% commission, reviews |
| **Admin** | Platform analytics, user management (role, block, unblock), seller applications, product moderation, orders, payments, review moderation, coupons |

### Security and trust

- Better Auth with MongoDB adapter, email and password plus Google login
- New users are always Buyers, roles can never be changed from registration or profile updates
- JWT verified role-based access on the Express API, with ownership checks
- Stripe payments created and verified by the backend
- Blocked users lose access to every protected feature

### Extra features

- **Wishlist** with duplicate prevention
- **Product comparison** for up to three products, with best value highlighted
- **Coupon system** with expiry dates, usage limits and server-side validation
- **Seller applications** with Pending, Approved and Rejected status

---

## npm Packages

| Package | Purpose |
|---|---|
| `next`, `react`, `react-dom` | Framework and UI |
| `typescript` | Type safety |
| `tailwindcss`, `@tailwindcss/postcss`, `tw-animate-css` | Styling |
| `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge` | shadcn/ui component foundation |
| `better-auth` | Authentication, MongoDB adapter and JWT plugin |
| `mongodb` | Database driver for the auth adapter |
| `motion` | Animations |
| `recharts` | Dashboard charts |
| `lucide-react`, `react-icons` | Icons |
| `react-hot-toast`, `sweetalert2` | Notifications and confirmations |
| `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk` | Self-hosted fonts |

---

<div align="center">

Built with care by **YOUR_NAME**

</div>