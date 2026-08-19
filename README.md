# Nikah Yuk - SaaS Wedding Invitation Platform

Nikah Yuk is a premium full-stack SaaS platform for generating beautiful, responsive wedding invitations with built-in analytics, guest management, AI copywriting, and publishing capabilities.

## Features

* **Landing Page Builder:** Custom WYSIWYG builder with real-time preview and multiple elegant themes.
* **AI Copywriter:** Generate romantic and engaging wedding copy using Gemini AI.
* **Guest & RSVP Management:** Track attendance, diets, and plus-ones.
* **Gallery & Gifts:** Manage digital galleries and secure cash gift registries.
* **Custom Subdomains & Publishing:** Generate custom URLs (`nikahyuk.com/romeo-juliet`) with instant QR codes.
* **Analytics Dashboard:** Track page views, RSVP conversion rates, and visitor locations.
* **Admin Panel:** Global platform oversight, user management, and revenue tracking.
* **Performance Optimized:** Lazy loading, error boundaries, image compression, and efficient caching.

## Tech Stack

* **Frontend:** React 18, Vite, Tailwind CSS, Lucide React
* **Backend:** Node.js, Express (if full-stack enabled)
* **Authentication & Database:** Supabase (PostgreSQL, Auth, Storage)
* **AI Integration:** Google Gemini API
* **State Management:** React Context API & React Hook Form with Zod validation
* **Routing:** React Router v7 with Code Splitting

## Prerequisites

1. Node.js (v18 or higher)
2. Supabase project
3. Google Gemini API key

## Environment Setup

Create a `.env` file in the root directory based on `.env.example`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000` in your browser.

## Deployment Guide

### Building for Production

To create a production-ready build, run:

```bash
npm run build
```

This will generate optimized static assets in the `dist/` folder, utilizing code splitting, minification, and tree shaking.

### Vercel Deployment (Recommended for SPA)

1. Connect your GitHub repository to Vercel.
2. Set the Framework Preset to "Vite".
3. Add your Environment Variables in the Vercel dashboard.
4. Deploy. Vercel will automatically run `npm run build` and serve the `dist` folder.

### Docker Deployment

A `Dockerfile` can be used to containerize the application:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run the container:
```bash
docker build -t nikahyuk .
docker run -p 3000:80 nikahyuk
```

## Security & Performance

* **Code Splitting:** Routes are lazy-loaded using `React.lazy` to reduce the initial bundle size.
* **Error Boundaries:** Catches runtime errors to prevent full app crashes and displays fallback UI.
* **Supabase Auth:** Secure JWT-based authentication with OAuth providers (Google).
* **SEO:** Semantic HTML structure and customizable meta tags per generated invitation.
