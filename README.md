# MiniShop - Demo E-commerce (React + Express + MySQL + Docker)

A small college demo project. Features: signup, login (JWT), product listing from MySQL,
cart (React state + localStorage), and checkout that saves an order in MySQL.

## Tech stack
- **Frontend:** React (Vite) + React Router
- **Backend:** Node.js + Express
- **Database:** MySQL 8 (`mysql2`, plain SQL, no ORM)
- **Auth:** bcrypt password hashing + JWT
- **Run with:** Docker + Docker Compose

## Project structure
```
.
├── docker-compose.yml     # mysql + server + client
├── .env.example           # copy to .env
├── db/schema.sql          # tables + 10 sample products
├── server/                # Express API
│   ├── config/db.js       # MySQL connection pool + retry
│   ├── routes/            # URL -> controller mapping
│   ├── controllers/       # auth, products, orders logic
│   ├── middleware/auth.js # reads JWT from header
│   └── index.js
└── client/                # React app
    └── src/
        ├── pages/         # Home, Products, Cart, Checkout, Login, Signup
        ├── components/    # Navbar, ProductCard
        └── context/       # AuthContext, CartContext
```

## Setup and run
1. **Install Docker Desktop** (https://www.docker.com/products/docker-desktop) and make sure it is running.
2. **Create your env file** from the example:
   ```bash
   cp .env.example .env
   ```
3. **Start everything:**
   ```bash
   docker compose up --build
   ```
   The first start takes a minute while MySQL initialises and runs `db/schema.sql`.
   Or use the helper script, which also creates `.env` if it is missing:
   ```bash
   ./start-dev.sh
   ```
4. **Open** http://localhost:5173

| Service | URL / Port |
|---------|-----------|
| Client (React) | http://localhost:5173 |
| Server (API)   | http://localhost:5000 |
| MySQL          | localhost:3306 |

## Stop
```bash
docker compose down        # stop containers (database data is kept)
docker compose down -v     # stop AND delete the database volume (full reset)
```
Use `down -v` if you edit `db/schema.sql`, because it only runs on the first start.

## API endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/signup` | Create user (bcrypt-hashed password), returns JWT |
| POST | `/api/auth/login` | Check credentials, returns JWT |
| GET  | `/api/products` | List products |
| POST | `/api/orders` | Save an order + its items (login optional) |

## Notes
- Cart is stored in the browser (localStorage), not in the database.
- Orders are saved in `orders` and `order_items`; if the user is logged in, `user_id` is stored.
- Product images are stored locally in `client/public/images/` (photos from Unsplash), so they work offline.
- This is a demo: no input sanitising beyond basics, no payment, no admin panel.
