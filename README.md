# MockMates

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white&style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=for-the-badge)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white&style=for-the-badge)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white&style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge)

## About

**MockMates** is a full-stack web application built with **Next.js**, **TypeScript**, and **PostgreSQL** that helps developers find mock interview partners through a Tinder-style matching system. Users swipe through profiles, match with people who swipe back, and then chat to schedule sessions.

## Features

- Email and password authentication with bcrypt password hashing via NextAuth.js
- Detailed profile creation with skills, experience level, industry, and timezone
- Swipe-based discovery interface to like or pass on potential interview partners
- Mutual matching system — conversations only unlock after both users like each other
- Real-time chat between matched partners for scheduling mock interviews
- LinkedIn and GitHub profile linking on user profiles
- Full Prisma ORM integration with PostgreSQL for type-safe database access

## Technology Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL, Prisma ORM
- **Authentication**: NextAuth.js

## Getting Started / Local Development

### Prerequisites

- Node.js 18+ and npm
- A running PostgreSQL instance

### Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/mockmates"
NEXTAUTH_SECRET="your-generated-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### Setup

```bash
npm install
npx prisma migrate dev
npx prisma db seed   # optional: loads sample users, profiles, a match and a message
npm run dev
```

### Database & API Overview

- **Prisma models**: `User`, `Profile`, `Swipe`, `Match`, `Message`
- **API routes** live under `src/app/api/...` (e.g. `auth`, `profile`, `swipe`, `matches`, `messages`)

### Seeding Mock Data

The repo ships a seed script (`prisma/seed.js`) that creates three demo accounts — `ada@example.com`, `grace@example.com` and `alan@example.com` — each with a filled-in interview profile. All three use the password `password123`. It also creates one mutual match (Ada ↔ Grace) and a starter message so the swipe, match and chat flows work immediately.

Run it with:

```bash
npx prisma db seed
```

The script is idempotent: users and profiles are upserted by email, so re-running it refreshes the sample data without creating duplicates.
