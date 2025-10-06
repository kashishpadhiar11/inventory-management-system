# Quick Start Guide

## Installation

```bash
npm install
```

## Running the Server

### Development Mode
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### Production Mode
```bash
npm run build
npm start
```

## Running Tests

```bash
npm test
```

## Testing the API

### Get all products
```bash
curl http://localhost:3000/products
```

### Create a product
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Keyboard",
    "description": "Mechanical keyboard",
    "stock_quantity": 20,
    "low_stock_threshold": 5
  }'
```

### Get a single product
```bash
curl http://localhost:3000/products/{product_id}
```

### Update a product
```bash
curl -X PUT http://localhost:3000/products/{product_id} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Product Name",
    "stock_quantity": 30
  }'
```

### Delete a product
```bash
curl -X DELETE http://localhost:3000/products/{product_id}
```

### Increase stock
```bash
curl -X POST http://localhost:3000/products/{product_id}/increase \
  -H "Content-Type: application/json" \
  -d '{"amount": 10}'
```

### Decrease stock
```bash
curl -X POST http://localhost:3000/products/{product_id}/decrease \
  -H "Content-Type: application/json" \
  -d '{"amount": 5}'
```

### Get low stock products
```bash
curl http://localhost:3000/products/low-stock
```

### Health check
```bash
curl http://localhost:3000/health
```

## API Documentation

Visit `http://localhost:3000/` to see the full API documentation.

## Sample Data

The API comes pre-loaded with sample data:
- Laptop (stock: 10, threshold: 3)
- Mouse (stock: 2, threshold: 5)

## Error Handling

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "data": {...},
  "message": "Optional success message"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed errors if applicable"]
}
```

## Project Structure

```
src/
├── app.ts                  # Main Express application
├── server.ts               # Server startup
├── controllers/            # Request handlers
│   ├── productController.ts
│   └── inventoryController.ts
├── models/                 # Data models
│   ├── product.ts
│   └── productStore.ts     # Singleton data store
├── routes/                 # Express routes
│   ├── products.ts
│   └── inventory.ts
├── middleware/             # Custom middleware
│   └── validateRequest.ts
└── tests/                  # Test files
    ├── api.test.ts
    ├── products.test.ts
    └── inventory.test.ts
```