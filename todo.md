# MCT Cosmo Platform TODO

## Phase 1: Foundation & Architecture
- [x] Upgrade to full-stack (web-db-user)
- [x] Resolve Home.tsx merge conflict from upgrade
- [x] Create database schema for multi-channel platform
- [ ] Set up authentication and user roles (B2B, B2C, Partner, Admin, Pharmacist)
- [ ] Design platform architecture and routing structure

## Phase 2: B2B Portal Features
- [ ] User registration and onboarding flow
- [ ] Business account approval workflow
- [ ] Formulation builder with ingredient library
- [ ] Real-time compatibility validation
- [ ] pH calculator and concentration validator
- [ ] Label designer with 17-country regulatory compliance
- [ ] 3D label preview with rotation
- [ ] Barcode/QR code generation
- [ ] Multi-language support (Arabic, English, Turkish, Bahasa, etc.)
- [ ] Ordering system with MOQ enforcement
- [ ] Volume pricing tiers
- [ ] Pharmacist approval workflow
- [ ] Digital signature implementation
- [ ] Document management system
- [ ] Compliance tracker per country
- [ ] B2B Dashboard with analytics
- [ ] Multi-user team accounts with role-based permissions
- [ ] Order tracking with real-time status updates

## Phase 3: B2C E-Commerce Features
- [ ] Product catalog for MCT Cosmo branded products
- [ ] Product categories (Shampoo, Conditioner, Shower Gel, Soap, Detergent)
- [ ] Product variants and SKUs
- [ ] High-quality product photography integration
- [ ] Shopping cart with persistent state
- [ ] Promo code system
- [ ] Wishlist functionality
- [ ] Multi-step checkout process
- [ ] Guest checkout option
- [ ] Shipping method selection
- [ ] Address book management
- [ ] Order review and confirmation
- [ ] Customer reviews and ratings
- [ ] Product Q&A section
- [ ] Search with autocomplete
- [ ] Filter and sort functionality

## Phase 4: Contract Manufacturing Portal
- [ ] Dedicated partner portals
- [ ] Partner-specific dashboards
- [ ] Volume pricing and priority queue
- [ ] Custom pricing per partner
- [ ] Enterprise-level features
- [ ] Co-branding opportunities
- [ ] Partner analytics and reporting

## Phase 5: Admin Dashboard
- [ ] User management (approve/reject accounts)
- [ ] Order management and production queue
- [ ] Inventory management
- [ ] Analytics and business intelligence
- [ ] Pharmacist review queue
- [ ] Document verification system
- [ ] System-wide settings and configuration
- [ ] Multi-country regulatory templates management

## Phase 6: Payment Integration
- [ ] Stripe integration for credit/debit cards
- [ ] PayPal integration
- [ ] Cash on Delivery (COD) for local markets
- [ ] Buy Now Pay Later (Tabby, Tamara for GCC)
- [ ] NET-30/60 terms for corporate clients
- [ ] Payment reconciliation system

## Phase 7: Premium UX/UI Enhancements
- [ ] Stunning micro-interactions and animations
- [ ] Smooth page transitions
- [ ] Parallax effects
- [ ] Loading skeletons and states
- [ ] Empty states with illustrations
- [ ] Success/error animations
- [ ] Hover effects and elevation
- [ ] Staggered entrance animations
- [ ] Interactive product previews

## Phase 8: Mobile Optimization
- [ ] Mobile-first responsive design
- [ ] Touch gestures and swipe interactions
- [ ] Mobile navigation patterns
- [ ] Optimized forms for mobile
- [ ] Mobile-friendly tables and data views
- [ ] Progressive Web App (PWA) capabilities
- [ ] Mobile performance optimization

## Phase 9: Advanced Features
- [ ] Real-time notifications (email, SMS, in-app)
- [ ] Multi-language internationalization (i18n)
- [ ] Currency conversion for international markets
- [ ] Shipping cost calculator by destination
- [ ] Inventory tracking and alerts
- [ ] Production scheduling system
- [ ] Quality control workflow
- [ ] Shipment tracking integration
- [ ] Customer support chat system
- [ ] Knowledge base and FAQs

## Phase 10: Testing & Deployment
- [ ] Unit tests for critical features
- [ ] Integration tests for workflows
- [ ] End-to-end testing
- [ ] Performance optimization
- [ ] Security audit
- [ ] Accessibility compliance (WCAG)
- [ ] Cross-browser testing
- [ ] Load testing
- [ ] Deployment preparation
- [ ] Production monitoring setup

## Current Sprint
- [x] Create About Us page with company information and vision (bilingual)
- [x] Add navigation bar component with Home and About links
- [x] Replace homepage content completely with Innovation Space Industry branding
- [x] Fix nested anchor tag error in Navigation component
- [x] Fix B2B registration page to work properly
- [x] Fix formulation builder page to work properly
- [x] Add "Other" option to all ingredient categories for custom ingredients
- [x] Expand vitamin library (A, D, K, B3, B12, etc.)
- [x] Add pharmaceutical-grade ingredients category
- [x] Add international fragrances with Omani preference highlighting
- [x] Add special specifications tab (Baby-safe, Sulfate-free, Paraben-free, Phosphate-free, Hypoallergenic)
- [x] Add confidentiality and NDA assurance section to homepage
- [x] Add confidentiality policy to About page
- [x] Add confidentiality notice to Formulation Builder page

## Business Model Enhancement
- [x] Add comprehensive business services section (White Label, OEM, B2C Brand Development)
- [x] Add detailed B2C Brand Development service explanation with all sub-services
- [x] Add "Other" custom input option to all ingredient categories in Formulation Builder
- [x] Add "Other" custom input option to fragrance selection
- [x] Add "Other" custom input option to specifications

## Product Expansion & Customization
- [x] Add exfoliating beads category with 7 natural options (jojoba, rice, oatmeal, sugar/salt, coffee, walnut, apricot)
- [x] Expand product categories to include Shampoo, Conditioner, and Detergent
- [ ] Add product type selector in Formulation Builder
- [ ] Implement product-specific ingredient filtering (different ingredients for shampoo vs soap vs detergent)
- [ ] Add environmental safety note (avoid plastic microbeads)
- [x] Add charcoal and natural clay ingredients category (activated charcoal, bamboo charcoal, bentonite, kaolin, French green, Dead Sea mud, Rhassoul, red clay)
- [ ] Add facilities and capabilities section to homepage (R&D lab, production capacity, pharmaceutical machinery, material handling, supply chain, expert team)
- [ ] Add detailed facilities section to About page

## Website Restructuring
- [x] Create Services page (/services) with White Label, OEM, and B2C Brand Development details
- [x] Create Facilities page (/facilities) with R&D lab, production capacity, machinery, material handling, supply chain, expert team
- [x] Create Products page (/products) with product gallery for all 7 categories
- [x] Create Contact page (/contact) with contact form and information
- [x] Simplify homepage to be concise with links to new pages
- [x] Update Navigation component with new pages

## Formulation Builder Enhancements (Phase 2)
- [x] Filter ingredients based on selected product type (e.g., Detergent shows only cleaning-related ingredients)
- [x] Create ready-made formula templates for each product type as starting points
- [x] Add product images to formulation builder product type selector
- [x] Add product images to Products page for each category

## Image Replacement & Enhancement (Phase 3)
- [x] Remove all product images with brand logos/company names
- [x] Replace with brand-neutral professional cosmetic images
- [x] Add background/hero images to Home page
- [x] Add facility/manufacturing images to Facilities page
- [x] Add service/process images to Services page
- [x] Add professional images to About Us page
- [x] Add contact/location images to Contact page
- [x] Ensure all images are professional and brand-neutral

## Product Specifications & Microbeads (Phase 4)
- [x] Add microbeads (polyethylene beads) as exfoliating ingredient option
- [x] Add product specifications section to formulation builder (Paraben-free, Sulfate-free, pH-balanced, etc.)
- [x] Add specification badges to Products page (Dermatologically tested, Vegan, Cruelty-free, etc.)
- [x] Remove specific machinery names from Facilities page (replace with general terms)
- [x] Keep only quality/compliance statements instead of equipment lists

## Company Name Change (Phase 5)
- [x] Change company name from "Innovation Space Industry" to "MUSCAT INNOVATION CITY" in all pages
- [x] Update Navigation component with new company name
- [x] Update all page headers and footers
- [x] Update environment variable VITE_APP_TITLE (user can update via Settings → Secrets)
