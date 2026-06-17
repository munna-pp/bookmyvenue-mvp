# BookMyVenue

Production-ready full-stack venue booking MVP.

## Stack
- Frontend: Next.js 16 App Router, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js, MongoDB Atlas, Mongoose, Multer, REST APIs

## Run
```bash
cd backend && cp .env.example .env && npm install && npm run dev
cd frontend && cp .env.example .env.local && npm install && npm run dev
```

## Product and Inventory APIs
- `POST /api/categories`, `GET /api/categories`, `GET /api/categories/:id`, `PUT /api/categories/:id`, `DELETE /api/categories/:id`
- `POST /api/products`, `GET /api/products`, `GET /api/products/:id`, `PUT /api/products/:id`, `DELETE /api/products/:id`
- `GET /api/products?search=hall&category=<categoryId>&minPrice=1000&maxPrice=90000&sort=-price&page=1&limit=10`
- `PUT /api/products/:id/stock` with `{ "stock": 100 }` or `{ "stock": 5, "operation": "reduce" }`

Images are uploaded with Multer and served from `/uploads`.
