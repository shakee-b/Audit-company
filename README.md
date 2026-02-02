# Audit Solutions Website

A website for an audit company built with React and Node.js.

## Tech Stack

- Frontend: React, Tailwind CSS
- Backend: Node.js, Express
- Database: MySQL

## How to Run

### 1. Setup Database

Run the seed.sql file in MySQL:

```
mysql -u root -p < seed.sql
```

### 2. Start Backend

```
cd server
npm install
npm run dev
```

Server runs on http://localhost:5005

### 3. Start Frontend

```
cd client
npm install
npm run dev
```

Website runs on http://localhost:3000

## Admin Login

- URL: http://localhost:3000/admin/login
- Username: admin
- Password: admin123

## Features

- Home page with services and testimonials
- Services page
- Clients page
- About page
- Blog section
- Contact form
- Admin panel to manage blogs and services
