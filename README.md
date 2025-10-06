# Warehouse Product Management API

A comprehensive backend API for warehouse product management built with Node.js, Express, and TypeScript. This API provides full CRUD operations for products and inventory management with real-time stock tracking and low-stock alerts.

## Features

- **Product CRUD Operations**: Create, read, update, and delete products
- **Inventory Management**: Increase and decrease stock quantities with validation
- **Low Stock Alerts**: Get products with low stock levels
- **Data Validation**: Comprehensive input validation and error handling
- **TypeScript**: Full type safety and IntelliSense support
- **Testing**: Comprehensive test suite with Jest (27 tests)
- **In-Memory Storage**: No database required - data stored in memory
- **API Documentation**: Built-in documentation endpoint

## Product Model

Each product has the following fields:

- `id` (string, UUID, auto-generated)
- `name` (string, required)
- `description` (string, optional)
- `stock_quantity` (number, default = 0, cannot go below 0)
- `low_stock_threshold` (number, optional, default = 5)

## Setup and Installation

### Prerequisites
- Node.js (v14 or higher) & npm (v6 or higher)

### Installation Steps

1. **Clone the repository** (if not already done)
   ```bash
   git clone <repository-url>
   cd warehouse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the project** (optional, for production)
   ```bash
   npm run build
   ```

### Running the Application

#### Development Mode
```bash
npm run dev
```
The server will start on `http://localhost:3000` with hot reloading.

#### Production Mode
```bash
npm run build
npm start
```

#### Available Scripts
- `npm run dev` - Start development server with hot reloading
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode

## Running Test Cases

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Test Coverage
The project includes comprehensive tests covering:
- **API General Tests** (3 tests): Health checks, documentation, 404 handling
- **Product Tests** (18 tests): All CRUD operations, validation, error handling
- **Inventory Tests** (6 tests): Stock increase/decrease, validation, insufficient stock handling

**Total: 27 tests** - All passing ✅



## API Endpoints

### Products

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get single product by ID |
| POST | `/products` | Create new product |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |
| GET | `/products/low-stock` | Get products with low stock |

### Inventory Management

| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/products/:id/increase` | Increase stock by amount |
| POST | `/products/:id/decrease` | Decrease stock by amount |

### System

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/` | API documentation |
| GET | `/health` | Health check |

## 📝 API Examples

### Create a Product
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "stock_quantity": 10,
    "low_stock_threshold": 3
  }'
```

### Update Stock
```bash
# Increase stock
curl -X POST http://localhost:3000/products/{id}/increase \
  -H "Content-Type: application/json" \
  -d '{"amount": 5}'

# Decrease stock
curl -X POST http://localhost:3000/products/{id}/decrease \
  -H "Content-Type: application/json" \
  -d '{"amount": 2}'
```

### Get Low Stock Products
```bash
curl http://localhost:3000/products/low-stock
```

## Business Rules & Validation

1. **Stock Quantity**: Cannot go below 0
2. **Amount Validation**: Must be greater than 0 for inventory changes
3. **Insufficient Stock**: Returns 400 error when trying to decrease more than available stock
4. **UUID Validation**: Product IDs must be valid UUIDs
5. **Required Fields**: Product name is required for creation
6. **Input Validation**: All inputs are validated with detailed error messages



## Design Choices & Assumptions

### Architecture Decisions

1. **Singleton Pattern for Data Store**: 
   - Used a shared `ProductModel` instance across all controllers
   - Ensures data consistency between product and inventory operations
   - Prevents data isolation issues between different controller instances

2. **In-Memory Storage**:
   - Chosen for simplicity and no external dependencies
   - Data persists during server runtime
   - Easy to reset by restarting the server

3. **Modular Controller Structure**:
   - Separated product CRUD operations from inventory management
   - Each controller handles its specific domain
   - Shared data store ensures consistency

4. **Comprehensive Validation**:
   - Input validation at multiple levels (middleware, controller, model)
   - Consistent error response format
   - Detailed validation error messages

5. **TypeScript Implementation**:
   - Full type safety with interfaces and types
   - Better development experience with IntelliSense
   - Compile-time error checking

### Business Logic Assumptions

1. **Stock Management**:
   - Stock cannot go negative (enforced at model level)
   - Inventory changes must be positive amounts
   - Insufficient stock returns 400 error with clear message

2. **Product Lifecycle**:
   - Products can be created, updated, and deleted
   - Product ID is immutable (UUID generated once)
   - Soft validation for optional fields

3. **Low Stock Alerts**:
   - Products with stock ≤ threshold are considered low stock
   - Threshold defaults to 5 if not specified
   - Real-time calculation (not cached)

### Technical Assumptions

1. **Error Handling**:
   - Consistent JSON response format
   - Proper HTTP status codes
   - Detailed error messages for debugging

2. **API Design**:
   - RESTful endpoint structure
   - JSON request/response format
   - CORS enabled for cross-origin requests

3. **Testing Strategy**:
   - Unit tests for all endpoints
   - Integration tests for business logic
   - Error scenario testing

## Error Handling

The API returns consistent error responses:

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
  "errors": ["Detailed validation errors"]
}
```

## Sample Data

The API comes pre-loaded with sample data:
- **Laptop**: stock 10, threshold 3
- **Mouse**: stock 2, threshold 5 (low stock)