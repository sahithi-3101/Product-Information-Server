# Simple E-commerce API (Node + Express) — Demo

## What is included
- Backend (Node + Express) that serves:
  - `GET /products` — returns products JSON
  - `POST /products` — add a product (JSON body: { name: string, price: number })
- Frontend served from `public/` (open http://localhost:4000)
- Uses `os` module to print platform and CPU cores at startup
- Uses the `http` server to log every request method and URL

## Run locally
1. Ensure Node.js (v14+) is installed.
2. Extract the zip and open a terminal in the project root.
3. Run:
   ```
   npm install
   npm start
   ```
4. Open your browser at: http://localhost:4000

## Notes
- This project uses an in-memory array for products (no database). Data resets when the server restarts.
- CORS is enabled so you can connect from other origins if needed.
