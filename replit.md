# Missy Nail & Spa - Luxury Website

## Overview

Missy Nail & Spa is a luxury nail salon and spa website built with a modern full-stack architecture. The application provides an elegant, conversion-optimized user experience inspired by premium hospitality brands (Amanresorts, Four Seasons) with features for browsing services, booking appointments, and viewing testimonials. The design emphasizes sophistication through typography (Cormorant Garamond serif for headlines, Montserrat sans-serif for body), luxury color schemes, and high-quality imagery.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui (Radix UI primitives) with Tailwind CSS
- **State Management**: TanStack Query (React Query) for server state
- **Form Handling**: React Hook Form with Zod validation

**Design System:**
The application uses a custom design system based on shadcn/ui's "new-york" style with luxury spa aesthetics. Key design decisions include:
- Typography hierarchy using CSS custom properties for serif (Cormorant Garamond) and sans-serif (Montserrat) fonts
- Color system using HSL values with CSS variables for theming
- Spacing based on Tailwind's 4-unit system (4, 8, 12, 16, 24)
- Custom elevation effects (hover-elevate, active-elevate-2) for interactive elements
- Responsive breakpoints following Tailwind conventions (md: 768px, lg: 1024px)

**Component Structure:**
- Page-level components in `client/src/pages/`
- Reusable UI components from shadcn/ui in `client/src/components/ui/`
- Section components for homepage in `client/src/components/sections/`
- Shared layout component (Navigation) for consistent site-wide navigation

**Key Architectural Decisions:**
- Single-page application with smooth scroll navigation between sections
- Images imported as static assets from `attached_assets/generated_images/`
- Form validation using Zod schemas shared between client and server
- TypeScript path aliases (@/, @shared/, @assets/) for clean imports

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: Configured for PostgreSQL (via @neondatabase/serverless)
- **Development**: tsx for TypeScript execution in development

**API Design:**
RESTful API following standard conventions:
- `/api/services` - GET all services, POST create service
- `/api/services/:id` - GET single service
- `/api/bookings` - GET all bookings, POST create booking
- `/api/bookings/:id` - GET single booking, PATCH update status
- `/api/bookings/date/:date` - GET bookings by date

**Data Validation:**
- Request validation using Zod schemas defined in shared schema
- Error handling with appropriate HTTP status codes (400 for validation, 404 for not found, 500 for server errors)
- Type-safe data contracts using Drizzle's inferred types

**Storage Layer:**
- Interface-based storage abstraction (IStorage) for flexibility
- In-memory implementation (MemStorage) with seed data for development
- Database-ready structure using Drizzle schema definitions
- UUID-based primary keys generated via PostgreSQL's gen_random_uuid()

**Key Architectural Decisions:**
- Separation of concerns: routes, storage, and schema logic isolated
- Development/production mode handling in Vite middleware setup
- Raw body capture for webhook support (future extensibility)
- Request logging middleware for API endpoints

### Database Schema

**Tables:**

1. **services** - Nail and spa service offerings
   - id (varchar, UUID primary key)
   - name, description (text)
   - duration (integer, minutes)
   - price (integer, cents for precision)
   - category (text: manicure, pedicure, nail-art, spa, signature)
   - image (text, asset reference)

2. **bookings** - Customer appointment bookings
   - id (varchar, UUID primary key)
   - serviceId (varchar, references services)
   - clientName, clientEmail, clientPhone (text)
   - appointmentDate (timestamp)
   - appointmentTime (text, formatted time)
   - notes (text, optional)
   - status (text: confirmed, cancelled, completed)
   - createdAt (timestamp, auto-generated)

**Schema Decisions:**
- Prices stored in cents to avoid floating-point precision issues
- Soft categorization using text fields rather than enums for flexibility
- Separate date and time fields for easier querying and display
- Client information denormalized in bookings (no separate customer table) for simplicity
- Zod schemas auto-generated from Drizzle definitions using drizzle-zod

### External Dependencies

**UI Component Libraries:**
- @radix-ui/* - Unstyled, accessible component primitives (20+ components)
- class-variance-authority - Type-safe variant styling
- tailwindcss - Utility-first CSS framework with PostCSS
- embla-carousel-react - Touch-friendly carousel component
- lucide-react - Icon library
- date-fns - Date formatting and manipulation

**State & Data Management:**
- @tanstack/react-query - Server state management with caching
- react-hook-form - Performant form handling
- zod & @hookform/resolvers - Runtime type validation

**Database & Backend:**
- drizzle-orm - TypeScript ORM with PostgreSQL support
- @neondatabase/serverless - Serverless Postgres driver
- drizzle-kit - Schema migrations and introspection
- connect-pg-simple - PostgreSQL session store (future authentication)

**Development Tools:**
- @replit/vite-plugin-* - Replit-specific development plugins
- tsx - TypeScript execution for development server
- esbuild - Fast bundling for production server code

**Build & Deployment:**
- Vite for frontend bundling
- esbuild for backend bundling
- Middleware mode Vite integration for SSR-ready architecture