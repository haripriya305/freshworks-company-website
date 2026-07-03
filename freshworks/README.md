# FreshWorks — Full-Stack Support Platform

A complete demo SaaS website: marketing site + customer auth + agent dashboard +
admin panel + REST API + MySQL, built as separate, clearly organized files.

## Structure

```
freshworks/
├── frontend/                 # Static site — open directly or serve with any static server
│   ├── index.html            # Home / landing page
│   ├── features.html
│   ├── pricing.html
│   ├── about.html
│   ├── contact.html          # Contact form (posts to backend /api/contact)
│   ├── blog.html             # Blog / docs listing
│   ├── post.html             # Single blog post (?slug=...)
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html        # Agent dashboard (charts, tickets) — requires login
│   ├── admin.html            # Admin panel (users, roles, messages) — requires admin login
│   ├── css/styles.css        # Single shared stylesheet, light + dark theme via CSS vars
│   ├── js/main.js            # Navbar/footer rendering, dark/light toggle
│   ├── js/api.js             # Fetch wrapper for the backend REST API
│   └── data/content.js       # ⭐ ALL site copy lives here (one file to edit)
│
├── backend/                  # Node.js + Express + MySQL REST API
│   ├── server.js             # App entry point
│   ├── config/db.js          # MySQL connection pool (mysql2)
│   ├── models/               # User, ContactMessage, BlogPost, Ticket (raw SQL query modules)
│   ├── routes/                routes/auth.js, contact.js, blog.js, analytics.js, tickets.js, admin.js
│   ├── controllers/          # Route logic
│   ├── middleware/auth.js    # JWT verification + admin guard
│   ├── utils/email.js        # Nodemailer notifications (welcome, contact alerts)
│   ├── data/schema.sql       # ⭐ Table definitions — run this first to create the database schema
│   ├── data/seed.js          # ⭐ Demo data — run `npm run seed` to populate the DB
│   └── .env.example          # Copy to .env and fill in your own values
```

## Running it

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env        # then edit DB_HOST/DB_USER/DB_PASSWORD/DB_NAME, JWT_SECRET, SMTP settings

mysql -u root -p -e "CREATE DATABASE freshworks;"
mysql -u root -p freshworks < data/schema.sql   # creates the tables

npm run seed                 # creates demo admin/agent users + sample blog posts/tickets
npm run dev                  # starts API on http://localhost:5000
```

Requires a MySQL server running locally (or update `DB_HOST`/`DB_PORT` to point at a remote one).

Demo logins after seeding:
- Admin: `admin@freshworks-demo.com` / `Admin@123`
- Agent: `dev@freshworks-demo.com` / `Agent@123`

### 2. Frontend
The frontend is plain HTML/CSS/JS — no build step. Easiest options:
- Open `frontend/index.html` directly in a browser, **or**
- Serve it so relative API calls work cleanly:
  ```bash
  cd frontend
  npx serve .
  ```
The frontend automatically falls back to demo data if the backend isn't running, so every page still renders standalone.

## Notable features
- **Auth**: JWT-based register/login, password hashing with bcrypt
- **Dashboard**: SVG-rendered weekly chart + live stat cards, pulled from `/api/analytics/summary`
- **Admin panel**: list/promote/delete users, view contact submissions
- **Contact form**: stores message in MySQL + sends confirmation & admin alert emails (Nodemailer)
- **Blog/docs**: list + detail pages backed by `BlogPost` model
- **Dark/light mode**: CSS variables + `localStorage`, toggle in navbar
- **Responsive**: mobile nav, fluid grids, breakpoints in `styles.css`
- **Central data files**: `frontend/data/content.js` for site copy, `backend/data/seed.js` for DB demo data — edit one place instead of hunting through pages
