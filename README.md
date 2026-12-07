# TripNest - React Frontend

A modern, responsive Single Page Application (SPA) frontend for an Airbnb clone built with **React**, **Vite**, **React Router v6**, and modern CSS.

---

## Features

- **Explore Stays**: Browse listings in a responsive grid layout with high-resolution image zoom effects, dynamic prices in INR (₹), and star ratings.
- **Category Filter**: Category pill bar with intuitive icons (Trending, Beachfront, Cabins, Cities, Mountains, Countryside, Lakefront).
- **Search**: Destination and keyword search directly from the global navbar.
- **Listing Details**:
  - Hero image showcase
  - Host info & badges (Superhost, Self check-in, Free cancellation)
  - Interactive pricing breakdown card with total estimation
  - Map preview (Mapbox GL integration or fallback interactive coordinates view)
  - Review rating breakdown & reviews grid
- **Interactive Reviews**:
  - Interactive 5-star rating selector with real-time hover effects
  - Review deletion authorization for review author or listing host
- **Listing Management (CRUD)**:
  - Create listing with image upload preview or direct image URL
  - Edit existing listing with pre-populated values
  - Delete listing with cascade review cleanup
  - Protected routes guarding listing creation and editing
- **Authentication**:
  - JWT-based authentication context (`AuthContext`)
  - Login & Registration pages with validation
  - Fast demo account filler for Superhost and Traveler

---

## Directory Structure

```
tripNest-frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx          # TripNest navbar with search & profile menu
│   │   │   ├── Footer.jsx          # Professional footer
│   │   │   ├── ProtectedRoute.jsx  # Route guard for authenticated users
│   │   │   ├── Spinner.jsx         # Loading spinner
│   │   │   └── Alert.jsx           # Notification & error alerts
│   │   ├── listings/
│   │   │   ├── ListingCard.jsx     # Card component with image and price
│   │   │   ├── ListingFilter.jsx   # Category filter pills
│   │   │   └── MapView.jsx         # Mapbox & location viewer
│   │   └── reviews/
│   │       ├── ReviewForm.jsx      # Interactive 5-star rating & comment form
│   │       └── ReviewList.jsx      # Review list with delete permissions
│   ├── context/
│   │   └── AuthContext.jsx         # Global user & token state management
│   ├── pages/
│   │   ├── HomePage.jsx            # Explorer grid & category filters
│   │   ├── ListingDetailPage.jsx   # Rich details, host info, map, reviews
│   │   ├── CreateListingPage.jsx   # Create listing with image preview
│   │   ├── EditListingPage.jsx     # Edit listing form
│   │   ├── LoginPage.jsx           # Sign in page
│   │   ├── RegisterPage.jsx        # Sign up page
│   │   └── NotFoundPage.jsx        # 404 page
│   ├── services/
│   │   ├── api.js                  # Axios instance with auth interceptor
│   │   ├── authService.js          # Authentication API calls
│   │   ├── listingService.js       # Listing CRUD API calls
│   │   └── reviewService.js        # Review API calls
│   ├── App.jsx                     # Layout & routing
│   ├── index.css                   # Airbnb modern design system
│   └── main.jsx                    # React entry point
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v24)
- **TripNest-Backend** running on port 5000 (or your chosen backend port)

### 2. Installation
```bash
cd tripNest-frontend
npm install
```

### 3. Environment Setup
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Default configuration:
```env
VITE_API_URL=http://localhost:5000/api
VITE_MAPBOX_TOKEN=your_mapbox_public_token
```

### 4. Run the Development Server
```bash
npm run dev
```
The React application will open at `http://localhost:5173`.

### 5. Build for Production
```bash
npm run build
npm run preview
```
