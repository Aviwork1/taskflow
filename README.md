# TaskFlow - Project Management App

A Trello-like project management application built with Next.js, TypeScript, Prisma, and PostgreSQL.

## Features

- 🔐 Authentication (Google/GitHub)
- 📋 Board Management
- 📝 Task Management with Drag & Drop
- 🎨 Custom Columns
- 🎯 Responsive Design

## Tech Stack

- **Frontend:** React + TypeScript + Next.js 14
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** NextAuth.js

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (see `.env.example`)
4. Run database migration:
   ```bash
   npx prisma migrate dev
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Deploy on Vercel

Deploy easily on Vercel - just connect your GitHub repository.
