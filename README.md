# NeighborPlate — Frontend

> React + Vite + Tailwind CSS frontend for the NeighborPlate Home Food Sharing Network.

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

> In development, API calls are proxied to `http://localhost:5000` via Vite's proxy. No extra config needed if the backend runs on port 5000.

### 3. Start Development Server

```bash
npm run dev
```

The app will be running at **http://localhost:5173**

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Auth | JWT login/register with role selection (Cook / Customer) |
| 🏠 Home | Animated hero, featured meals, categories, how-it-works |
| 🍱 Meals | Browse with search, filters, categories, sorting, pagination |
| 📄 Meal Details | Full info, cook profile, quantity picker, order button, reviews |
| 👨‍🍳 Post Meal | Cook form with dynamic ingredient/allergen chips |
| 📊 Dashboard | Cook stats, meal CRUD, toggle availability, recent orders |
| 📦 Orders | Status tabs, cook accept/reject/prepare, customer cancel/review |
| ⭐ Reviews | 5-star rating modal after delivery |
| 👤 Profile | View and edit user details |

---

## 🎨 Animations

- **GSAP** — Hero section entrance, scroll-triggered card reveals, floating particles, counters
- **Framer Motion** — Page transitions, card hover (lift + scale), stagger lists, modals, shimmer loading

---

## 📂 Folder Structure

```
frontend/
├── src/
│   ├── animations/
│   │   ├── gsapAnimations.js     # GSAP utilities
│   │   └── motionVariants.js     # Framer Motion variants
│   ├── components/
│   │   ├── Navbar.jsx            # Responsive navbar with dropdown
│   │   ├── Footer.jsx            # Footer with links
│   │   ├── MealCard.jsx          # Meal listing card
│   │   ├── LoadingSpinner.jsx    # Animated spinner
│   │   ├── PageTransition.jsx    # Route change animation
│   │   └── ProtectedRoute.jsx    # Auth + role guard
│   ├── context/
│   │   └── AuthContext.jsx       # JWT auth state
│   ├── pages/
│   │   ├── Home.jsx              # Landing page
│   │   ├── Meals.jsx             # Browse meals
│   │   ├── MealDetails.jsx       # Meal info + order
│   │   ├── Login.jsx             # Login form
│   │   ├── Register.jsx          # Registration + role
│   │   ├── Dashboard.jsx         # Cook dashboard
│   │   ├── PostMeal.jsx          # List a new meal
│   │   ├── Orders.jsx            # Order management
│   │   └── Profile.jsx           # User profile
│   ├── services/
│   │   ├── api.js                # Axios instance + interceptors
│   │   ├── authService.js        # Auth API calls
│   │   ├── mealService.js        # Meal API calls
│   │   └── orderService.js       # Order + Review API calls
│   ├── App.jsx                   # Routes + layout
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles + Tailwind
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .env.example
```

---

## 🔑 Role-Based Access

| Page | Cook | Customer | Guest |
|---|---|---|---|
| Home | ✅ | ✅ | ✅ |
| Browse Meals | ✅ | ✅ | ✅ |
| Meal Details | ✅ (view) | ✅ (order) | ✅ (view) |
| Dashboard | ✅ | ❌ | ❌ |
| Post Meal | ✅ | ❌ | ❌ |
| Orders | ✅ (incoming) | ✅ (own) | ❌ |
| Profile | ✅ | ✅ | ❌ |

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS v3 | Styling |
| Framer Motion | UI animations |
| GSAP | Scroll + entrance animations |
| TanStack Query | Data fetching + caching |
| React Hook Form | Form handling |
| Axios | HTTP client |
| React Router v6 | Client-side routing |
| React Hot Toast | Notifications |
| Lucide React | Icons |
