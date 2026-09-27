# JK Vidyapeeth School — Official Website

A modern Next.js school website for **JK Vidyapeeth School**, Jaderua Gate, Pinto Park, Gwalior.

## 🏫 School Details

| Field | Value |
|-------|-------|
| **Name** | JK Vidyapeeth School |
| **Address** | Jaderua Gate, Pinto Park, Gwalior |
| **Phone** | +918962678915 |
| **WhatsApp** | +918962678915 |
| **Email** | jkvidyapeeth@gmail.com |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Neon PostgreSQL database
- Cloudinary account

### Local Development

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

3. Run database migrations:
   ```bash
   npm run db:push
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Admin Panel

- **URL:** `/admin/login`
- **Username:** `admin`
- **Password:** `udba@123`

> ⚠️ Change the password after first login via the Settings panel.

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Database:** Neon PostgreSQL + Drizzle ORM
- **Image Storage:** Cloudinary
- **Auth:** JWT (HTTP-only cookies)
- **Deployment:** Vercel

## 📦 Deploy on Vercel

1. Push to a new GitHub repository
2. Import in Vercel
3. Add all environment variables from `.env.example`
4. Deploy!

> **Note:** Set all env variables in Vercel dashboard, especially `DATABASE_URL` (new Neon DB) and Cloudinary credentials.
