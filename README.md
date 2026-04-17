# Sociotech - Full-Stack Web Platform

A highly premium, dark-themed startup website inspired by CRED aesthetics. This project features a robust Next.js frontend (App Router) combined with a flexible Node.js (Express) backend.

## Tech Stack
- **Frontend**: Next.js 15, React, Tailwind CSS v4, Framer Motion, GSAP.
- **Backend**: Node.js, Express, Prisma ORM, PostgreSQL, JWT Auth.

## Project Structure
- `frontend/` - Contains the Next.js UI application.
- `backend/` - Contains the Node.js API and Prisma schemas.

## Requirements
- Node.js v18+ (tested on v24)
- PostgreSQL database (local or cloud)

## Getting Started

### 1. Setup Backend
```bash
cd backend
npm install

# Create a .env file and add your configuration
echo "DATABASE_URL=postgresql://user:password@localhost:5432/sociotech" > .env
echo "JWT_SECRET=super_secret_key" >> .env
echo "PORT=5000" >> .env

# Apply migrations
npx prisma migrate dev --name init

# Start the server
npm run start
```
*(Note: If a DB is not connected, the application will detect the missing DATABASE_URL and run in "Mock Mode" for authentication and form submission so the frontend does not crash.)*

### 2. Setup Frontend
```bash
cd frontend
npm install

# Start the Next.js development server
npm run dev
```

### 3. Usage
Navigate to `http://localhost:3000` to view the landing page! 
The Next.js app communicates with the backend running on `http://localhost:5000`.

## Architecture Details
- **Animations**: Uses GSAP `ScrollTrigger` for advanced on-scroll timeline rendering, and `Framer Motion` for localized component entrance animations.
- **Glassmorphism**: Tailwind v4 utilities defined in `frontend/src/app/globals.css` provide high-performance backdrop blurs and transparent gradients.
