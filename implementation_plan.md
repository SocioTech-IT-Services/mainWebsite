# Sociotech Web App Implementation Plan

We will build a high-performance, visually stunning, dark-themed platform for "Sociotech." The architecture will be divided into a `frontend` and `backend` component, maintaining clean separation of concerns and robust performance. 

## User Review Required

> [!IMPORTANT]  
> Please review the chosen backend architecture (Node.js + Express) and the database ORM (Prisma). Let me know if you prefer Django instead, or have a specific PostgreSQL provider in mind (e.g., local, Supabase, Neon).

## Proposed Architecture

### Overall Structure
The project will be located in the `sociotech/` directory with two main subdirectories:
- `frontend/`: Next.js application
- `backend/`: Node.js Express API

### Frontend Stack (Next.js - App Router)
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (for layout/enter-exit animations) and GSAP (for scroll-triggered, timeline-based complex animations)
- **State & Data Fetching**: React Server Components (where possible), React Context for global state, Axios/Fetch for client-side API requests.
- **UI/UX Strategy**: Deep dark themed (nearly pure black / charcoal `#0a0a0a`), neon purple (`#9333ea`) and electric blue (`#3b82f6`) accents. We will heavily employ glassmorphism (translucency + backdrop blur), soft neon glow shadows, and minimal typography (Inter or modern sans-serif).

### Backend Stack (Node.js Express)
- **Framework**: Node.js + Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma (for clean, type-safe database queries)
- **Auth**: JWT (JSON Web Tokens) with `bcrypt` for secure password hashing.
- **API Structure**: RESTful architectural style.

---

## Proposed Changes

### Database Design (Prisma schema)
```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  name      String
  role      String   @default("USER")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model ContactMessage {
  id        String   @id @default(uuid())
  name      String
  email     String
  message   String
  createdAt DateTime @default(now())
}
```

### Folder Structure Overview
```text
sociotech/
├── frontend/
│   ├── src/
│   │   ├── app/                 # Next.js App Router Pages (page.tsx, layout.tsx)
│   │   ├── components/          # Reusable UI components (Navbar, Footer, Hero, Cards)
│   │   ├── lib/                 # Utility functions, GSAP setups
│   │   └── styles/              # Global CSS, Tailwind config
│   ├── public/                  # Assets (images, fonts)
│   └── package.json
└── backend/
    ├── src/
    │   ├── controllers/         # Request handlers
    │   ├── routes/              # Express routers
    │   ├── middlewares/         # Auth, validation, error handling
    │   ├── prisma/              # Schema and migrations
    │   └── server.js            # Entry point
    ├── .env
    └── package.json
```

## Work Breakdown Structure

1. **Phase 1: Project Initialization & Setup**
   - Initialize `frontend` with Next.js, Tailwind, set up fonts.
   - Initialize `backend` with Node, Express, Prisma, configuration.
2. **Phase 2: Backend Development**
   - Setup PostgreSQL DB connection with Prisma.
   - Implement Auth endpoints (Register, Login, JWT assignment).
   - Implement Contact endpoint to store inquiries.
3. **Phase 3: Frontend Foundation & Design System**
   - Configure Tailwind with specific brand colors (deep dark, neon accents) and glassmorphism utilities.
   - Build layout wrappers (Custom cursor, Navbar, Footer, page transition wrappers).
4. **Phase 4: Page Implementations (Frontend)**
   - **Landing Page**: Immersive hero section with background effects, feature cards with hover interactions.
   - **Services & About Pages**: Scroll-triggered GSAP animations highlighting tech offerings.
   - **Auth Pages**: Login/Signup forms with soft neon styling and validation.
   - **Dashboard**: Simple authenticated state page testing the JWT functionality.
5. **Phase 5: Polish & Integration**
   - Connect frontend and backend.
   - Testing JWT login flows.
   - Optimize and enhance GSAP scroll animations.
   - Final visual pass to ensure CRED-level aesthetic quality.

## Open Questions

> [!WARNING]  
> 1. Do you need a PostgreSQL database hosted for this immediately (e.g. Supabase, Neon), or will you setup a local instance yourself that the app connects to?
> 2. I have proposed Node.js/Express over Django. Let me know if you would prefer Django.
> 3. How would you prefer email forwarding for the Contact Page? Should I integrate a third-party like Resend / SendGrid, or just store the messages in the database and provide a mock success response?

## Verification Plan

### Automated/Code Verification
- Frontend will compile successfully using `npm run build`.
- Backend server will run without crashes.
- Prisma will successfully generate and sync schema to DB.

### Manual Verification
- We will verify smooth running of the developer servers (`npm run dev`).
- Test user registration and login functionality against the local backend manually.
- Perform visual QA on the frontend UI to assure animations and dark mode theme feel premium and responsive.
