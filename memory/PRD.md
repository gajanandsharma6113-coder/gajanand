# Garima Travels - Taxi Service Website

## Original Problem Statement
Build a website for Garima Travels taxi business offering:
- One-way trips: Jaipur to Delhi and Delhi to Jaipur
- Rajasthan tour packages (Jaipur city, Khatu Shyam, Salasar, Udaipur)
- Fleet showcase (Innova Crysta, Hycross, Ertiga, Dzire)
- Pricing display and booking functionality
- Nice and attractive design

## Business Information
- **Business Name**: Garima Travels
- **Phone**: 9351787878
- **Services**: Delhi-Jaipur one-way taxis, Rajasthan tour packages
- **Fleet**: Toyota Innova Crysta, Toyota Hycross, Maruti Ertiga, Maruti Dzire

## User Personas
1. **Travelers** - People needing Delhi-Jaipur transportation
2. **Tourists** - Visitors looking for Rajasthan tour packages
3. **Pilgrims** - Seeking temple tour services (Khatu Shyam, Salasar)
4. **Families** - Requiring comfortable multi-seater vehicles

## Core Requirements
- Professional landing page design
- Service listings (one-way trips + tours)
- Fleet showcase with vehicle details and pricing
- Tour packages with destination info
- Contact/booking form
- Mobile responsive design
- Attractive orange/red color scheme

## What's Been Implemented (December 28, 2025)

### Frontend (React) - COMPLETED ✅
1. **Header Component**
   - Fixed navigation with business branding
   - Smooth scroll navigation
   - Mobile-responsive menu
   - Prominent phone CTA button

2. **Hero Section**
   - Luxury car background image
   - Compelling headline with gradient text
   - Two CTAs (Book Now, View Fleet)
   - Key statistics (280+ Routes, 100% Safe, 24/7 Available)

3. **Services Section**
   - Three main service cards
   - Jaipur to Delhi (₹3,500)
   - Delhi to Jaipur (₹3,500)
   - Rajasthan Tours (₹5,000+)
   - Icons and pricing display

4. **Fleet Section**
   - 4 vehicle cards with images
   - Vehicle specifications (capacity, price per km)
   - Feature lists with checkmarks
   - Book Now CTAs
   - Vehicles: Innova Crysta (₹14/km), Hycross (₹16/km), Ertiga (₹12/km), Dzire (₹10/km)

5. **Tour Packages Section**
   - 4 tour packages with destination images
   - Jaipur City Tour (₹2,500)
   - Khatu Shyam Darshan (₹4,000)
   - Salasar Balaji Tour (₹4,500)
   - Udaipur Tour (₹12,000)
   - Duration and places covered info

6. **Contact/Booking Section**
   - Comprehensive booking form
   - Contact information display
   - "Why Choose Us" section
   - Form fields: name, phone, email, service type, vehicle, date, message
   - Toast notifications for form submission

7. **Footer Component**
   - Business info and branding
   - Quick links navigation
   - Services list
   - Contact details
   - Social media links
   - Copyright and legal links

### Design Implementation
- Orange to red gradient theme (attractive colors as requested)
- Lucide React icons (no emoji icons)
- Shadcn UI components (toast/sonner)
- Smooth animations and hover effects
- Glass-morphism effects
- Professional typography
- Mobile-responsive layout

### Mock Data Structure
- Business information
- Services array
- Fleet vehicles array (4 vehicles)
- Tour packages array (4 tours)
- Testimonials
- Routes information

## Architecture
- **Frontend**: React with functional components
- **Styling**: Tailwind CSS with custom theme
- **Components**: Modular component structure
- **Data**: Mock data in separate file for easy backend integration
- **State Management**: React hooks (useState)

## Next Tasks / Backlog

### P0 - High Priority (Backend Development)
1. **Backend API Development**
   - Set up FastAPI routes with /api prefix
   - Create MongoDB models for bookings
   - Implement booking submission endpoint
   - Create inquiry/contact form endpoint
   - Add vehicle availability checking

2. **Database Schema**
   - Bookings collection (name, phone, email, service, vehicle, date, message, status, timestamp)
   - Inquiries collection
   - Vehicle fleet collection
   - Tour packages collection

3. **Frontend-Backend Integration**
   - Replace mock data with API calls
   - Implement real form submission
   - Add loading states
   - Error handling and validation

### P1 - Medium Priority (Enhancements)
1. **Booking Features**
   - Real-time pricing calculator
   - Date availability checking
   - Email/SMS confirmation
   - Admin dashboard for managing bookings

2. **Content Enhancements**
   - Customer testimonials section
   - Photo gallery
   - Driver profiles
   - Travel blog/tips

3. **User Experience**
   - WhatsApp integration for quick booking
   - Live chat support
   - Multi-language support (Hindi/English)
   - Tour package detailed pages

### P2 - Low Priority (Future)
1. **Advanced Features**
   - Online payment integration
   - GPS tracking for rides
   - Customer reviews and ratings
   - Loyalty program
   - Referral system

2. **Marketing**
   - SEO optimization
   - Google Analytics integration
   - Meta tags and Open Graph
   - Schema markup for local business

3. **Admin Panel**
   - Booking management
   - Fleet management
   - Pricing updates
   - Analytics dashboard

## API Contracts (To Be Implemented)

### POST /api/bookings
Request:
```json
{
  "name": "string",
  "phone": "string",
  "email": "string",
  "service": "jaipur-delhi | delhi-jaipur | tour",
  "vehicle": "string",
  "date": "ISO date string",
  "message": "string"
}
```

Response:
```json
{
  "success": true,
  "booking_id": "string",
  "message": "Booking request received"
}
```

### GET /api/fleet
Response: Array of fleet vehicles with details

### GET /api/tours
Response: Array of tour packages

### POST /api/contact
Request: Contact form data
Response: Success/error message

## Notes
- Frontend uses mock data currently for quick preview
- All forms are client-side only (no backend integration yet)
- Images sourced from Unsplash/Pexels
- Design follows modern taxi service website standards
- Color scheme: Orange (#f97316) to Red (#ef4444) gradients
