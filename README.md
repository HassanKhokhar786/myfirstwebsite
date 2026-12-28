# ShopEase — React E-Commerce Store

A responsive, interactive E-Commerce web application developed with **React**, **Vite**, **React Router**, and **Context API** for **Assignment No. 3: React-Based Web Application**.

## Student Information

- **Student Name:** _[Enter your name]_
- **Roll No / ID:** _[Enter your roll number]_
- **Course / Section:** _[Enter your course & section]_
- **Live Demo URL:** _[Add your Vercel or Netlify URL after deployment]_
- **GitHub Repository:** _[Add your GitHub repository link]_

## Key Features

- **Live Product Catalog:** Fetches real-time product data from the public [Fake Store API](https://fakestoreapi.com/).
- **Search, Filter & Sort:** Filter products by keyword, category (dropdown or category pills), maximum price slider, and sort order (Featured, Price Low/High, Highest Rated, Name A–Z).
- **Product Details Page:** Displays high-resolution product images, ratings, descriptions, quantity picker, "Buy Now" shortcut, and related items from the same category.
- **Persistent Shopping Cart:** Shared across all pages using React Context API and automatically saved to `localStorage`. Supports adding items, updating quantities, removing individual items, clearing the cart, and automatic free-shipping/tax/total calculations.
- **Controlled Checkout & Contact Forms:** Includes client-side validation, inline error feedback, and an order confirmation summary.
- **Loading & Error Handling:** Dedicated loading spinner and retryable error states for API requests.
- **Responsive Design:** Custom CSS Grid and Flexbox layouts with a mobile-friendly navigation menu.

## Public API Used

- **Fake Store API:** `https://fakestoreapi.com/`
  - `GET https://fakestoreapi.com/products` — Loads the full product catalog and derives categories.
  - `GET https://fakestoreapi.com/products/:id` — Loads details for an individual product.

## Assignment Concepts Implemented

| Requirement | Implementation Details | Primary Files |
| --- | --- | --- |
| **JavaScript** (functions, arrow functions, arrays, objects, `map()`, `filter()`, `find()`, destructuring, spread operator) | Product filtering/sorting, category extraction, cart lookup/update/removal, currency & label formatting | `src/pages/Home.jsx`, `src/context/CartContext.jsx`, `src/utils/formatCurrency.js` |
| **React** (JSX, reusable components, props, `useState`, lists, keys, conditional rendering) | Modular UI components, dynamic state, keyed product/cart/star lists, loading/error/empty/confirmation states | `src/components/*`, `src/pages/*` |
| **User Interaction** (forms, controlled inputs, event handling) | Search/filter controls, quantity steppers, checkout form, contact form, newsletter form | `src/components/SearchFilterBar.jsx`, `src/pages/Cart.jsx`, `src/pages/About.jsx`, `src/components/Footer.jsx` |
| **API Integration** (`useEffect`, loading & error states) | Live REST fetch with `AbortController` cleanup, spinner loader, retryable error messages | `src/pages/Home.jsx`, `src/pages/ProductDetails.jsx` |
| **Navigation & Shared Data** (React Router & Context API) | Multi-page routing (`/`, `/product/:id`, `/cart`, `/about`, `*`) and global `CartContext` via `useCart()` | `src/App.jsx`, `src/main.jsx`, `src/context/CartContext.jsx` |
| **Responsive Design** | Custom CSS variables, Grid/Flexbox cards, sticky navbar, mobile drawer menu | `src/index.css` |

## Project Structure

```text
project/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
├── README.md
├── public/
│   └── _redirects
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── CartContext.jsx
    ├── utils/
    │   └── formatCurrency.js
    ├── components/
    │   ├── CartItem.jsx
    │   ├── ErrorMessage.jsx
    │   ├── Footer.jsx
    │   ├── Loader.jsx
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   ├── RatingStars.jsx
    │   ├── SearchFilterBar.jsx
    │   └── Toast.jsx
    └── pages/
        ├── About.jsx
        ├── Cart.jsx
        ├── Home.jsx
        ├── NotFound.jsx
        └── ProductDetails.jsx
```

## How to Run Locally

### Prerequisites

- Install [Node.js](https://nodejs.org/) (LTS version recommended, which includes `npm`).

### Steps

1. Open a terminal inside this project folder (`Desktop\project`).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Deployment Instructions

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: ShopEase React E-Commerce app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 2. Deploy to Vercel (or Netlify)

- **Vercel:** Import your GitHub repository in [Vercel](https://vercel.com/). Vite is auto-detected (`npm run build`, output directory `dist`). `vercel.json` is already included so client-side routes work on refresh.
- **Netlify:** Import your GitHub repository in [Netlify](https://www.netlify.com/) with build command `npm run build` and publish directory `dist`. `public/_redirects` is already included for React Router SPA routing.
