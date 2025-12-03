# TODO List for Product Management App

- [x] Create contexts/AppContext.js: React context with theme and selectedCategory, persistence in localStorage.
- [x] Create pages/products/index.js: Products list page with SSR, AntD Table, search, filters, modals for CRUD, refresh.
- [x] Create pages/products/[id].js: Product detail page with SSR, skeleton, back button.
- [x] Create pages/dashboard.js: Dashboard with SSR for total products, SSG for categories, client fetch for random product, AntD Cards.
- [x] Test SSR pages (products/index.js, dashboard.js for total products).
- [x] Test SSG pages (dashboard.js for categories).
- [x] Test dynamic routes (products/[id].js).
- [x] Ensure global context persists theme and selectedCategory.
- [x] Verify soft delete (stock:0) and visual differentiation.
