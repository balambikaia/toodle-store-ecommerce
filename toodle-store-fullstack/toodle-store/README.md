# TOODLE STORE — Full-stack E-Commerce Starter

A beginner-friendly e-commerce application built with React, Express, MongoDB and JWT authentication.

## Features
- Product catalogue with search and category filtering
- Register/login with JWT authentication
- Customer cart and simulated checkout
- Customer order history and order-status tracking
- Admin-only product creation, editing and deletion
- Admin order management and status updates
- MongoDB persistence

> Checkout is simulated: this project does not collect card details or process real payments.

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas connection string

## 1. Backend setup
```bash
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```
Edit `server/.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
The seed command creates a demo admin account:
- Email: `admin@toodlestore.dev`
- Password: `Admin123!`

Change this password before using the app beyond a local demo.

Backend runs at `http://localhost:5000`.

## 2. Frontend setup
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Demo flow
1. Register a normal customer account.
2. Add products to cart and place a test order.
3. Sign in as the demo admin to manage products and update order statuses.
4. Sign back in as the customer to see the updated tracking status.

## API overview
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Sign in |
| GET | `/api/products` | Public | List/search products |
| GET | `/api/products/:id` | Public | Product details |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/orders` | User | Checkout |
| GET | `/api/orders/my` | User | Customer order history |
| GET | `/api/orders` | Admin | All orders |
| PATCH | `/api/orders/:id/status` | Admin | Update tracking status |

## Project structure
```text
toodle-store/
  client/
    src/
      components/
      pages/
      context/
      api.js
      App.jsx
      main.jsx
      styles.css
  server/
    middleware/
    models/
    routes/
    scripts/
    index.js
    .env.example
```

## Important notes
- This is a learning/demo application, not a production commerce system.
- Use HTTPS, stronger validation, rate limiting, secure cookie-based auth, audit logs and a real payment provider before production.
- Never commit `.env` or real credentials.
