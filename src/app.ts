import express, { Application } from 'express';
import cors from 'cors';
import productRoutes from './routes/products';
import inventoryRoutes from './routes/inventory';
import { errorHandler, notFoundHandler } from './middleware/validateRequest';

const app: Application = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use((req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});


app.use('/products', inventoryRoutes);
app.use('/products', productRoutes);


app.get('/health', (req: express.Request, res: express.Response) => {
  res.status(200).json({
    success: true,
    message: 'Warehouse API is running',
    timestamp: new Date().toISOString()
  });
});


app.get('/', (req: express.Request, res: express.Response) => {
  res.status(200).json({
    success: true,
    message: 'Warehouse Product Management API',
    version: '1.0.0',
    endpoints: {
      products: {
        'GET /products': 'Get all products',
        'GET /products/:id': 'Get single product by ID',
        'POST /products': 'Create new product',
        'PUT /products/:id': 'Update product',
        'DELETE /products/:id': 'Delete product',
        'GET /products/low-stock': 'Get products with low stock'
      },
      inventory: {
        'POST /products/:id/increase': 'Increase stock by amount',
        'POST /products/:id/decrease': 'Decrease stock by amount'
      },
      system: {
        'GET /health': 'Health check'
      }
    }
  });
});


app.use(notFoundHandler);
app.use(errorHandler);

export default app;