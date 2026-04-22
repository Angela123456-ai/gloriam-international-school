# Gloriam International School Website

A modern, responsive website for Gloriam International School built with React, TypeScript, and Tailwind CSS.

## About

Gloriam International School is located in Bukinanyana Cell, Cyuve Sector, Musanze District, Northern Province of Rwanda. We provide high-quality education for nursery, primary, and secondary students, focusing on academic excellence, creativity, and holistic development.

## Features

- **Responsive Design**: Optimized for all device sizes
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Fast Performance**: Built with Vite for optimal loading speeds
- **Accessibility**: Semantic HTML and proper contrast ratios
- **SEO Friendly**: Proper meta tags and structured content

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Custom SVG components

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

To start both frontend and backend together from the project root:

```bash
npm run dev:all
```

Or run each one separately:

```bash
npm run dev:frontend
npm run dev:backend
```

## Backend API

A backend server is available in `backend/` for:

- Admin login
- Contact message storage
- Admin credential updates
- User forgot-password and reset by email

### XAMPP Database Setup (phpMyAdmin)

1. Start `Apache` and `MySQL` in XAMPP.
2. Open phpMyAdmin (`http://localhost/phpmyadmin`).
3. Import `backend/Gloriam.sql`.
4. Create `backend/.env` from `backend/.env.example`:
   - keep `DB_HOST=127.0.0.1`
   - keep `DB_PORT=3306`
   - set `DB_USER`/`DB_PASSWORD` for your XAMPP MySQL user
   - keep `DB_NAME=gloriam_school`
   - set `ALLOWED_ORIGINS` to your frontend URL
   - set a strong `JWT_SECRET` before production

### Start backend

```bash
cd backend
npm install
npm start
```

From the project root you can also run:

```bash
npm run dev:backend
```

Default admin credentials:

- Username: `admin`
- Email: `gloriaminternationalschool@gmail.com`
- Password: `peter__++.`

## Build for Production

```bash
npm run build
```

## Netlify Deployment

This project now includes `netlify.toml` and a Netlify function wrapper so the React frontend and Express API can be deployed together on Netlify.

### Commands to use on Netlify

- Build command: `npm run netlify:build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

### Environment variables to add in Netlify

- `JWT_SECRET`
- `NODE_ENV=production`
- `ALLOWED_ORIGINS=https://your-netlify-site.netlify.app`
- `FORCE_HTTPS=true`
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DEFAULT_ADMIN_USERNAME`
- `DEFAULT_ADMIN_EMAIL`
- `DEFAULT_ADMIN_PASSWORD`
- `APP_URL` (example: `https://your-netlify-site.netlify.app`)
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`

### Important note

Netlify can host the frontend and API function, but your MySQL database must still be hosted somewhere reachable from Netlify, not only inside local XAMPP on your computer.

## Contact

Gloriam International School
Bukinanyana Cell, Cyuve Sector, Musanze District, Northern Province, Rwanda

Email: gloriaminternationalschool@gmail.com
Phone: 0781207001
