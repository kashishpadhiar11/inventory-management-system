import request from 'supertest';
import app from '../app';

describe('Products API', () => {
  let productId: string;

  afterAll(async () => {
    
    if (productId) {
      await request(app).delete(`/products/${productId}`);
    }
  });

  describe('GET /products', () => {
    it('should return all products', async () => {
      const response = await request(app).get('/products');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeDefined();
    });
  });

  describe('POST /products', () => {
    it('should create a new product with all fields', async () => {
      const productData = {
        name: 'Test Product',
        description: 'A test product',
        stock_quantity: 10,
        low_stock_threshold: 3
      };

      const response = await request(app)
        .post('/products')
        .send(productData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(productData.name);
      expect(response.body.data.description).toBe(productData.description);
      expect(response.body.data.stock_quantity).toBe(productData.stock_quantity);
      expect(response.body.data.low_stock_threshold).toBe(productData.low_stock_threshold);
      expect(response.body.data.id).toBeDefined();

      productId = response.body.data.id;
    });

    it('should create a product with minimal fields', async () => {
      const productData = {
        name: 'Minimal Product'
      };

      const response = await request(app)
        .post('/products')
        .send(productData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(productData.name);
      expect(response.body.data.stock_quantity).toBe(0);
      expect(response.body.data.low_stock_threshold).toBe(5);

      // Clean up
      await request(app).delete(`/products/${response.body.data.id}`);
    });

    it('should return 400 for missing name', async () => {
      const response = await request(app)
        .post('/products')
        .send({ description: 'No name product' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for empty name', async () => {
      const response = await request(app)
        .post('/products')
        .send({ name: '' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for negative stock', async () => {
      const response = await request(app)
        .post('/products')
        .send({
          name: 'Negative Stock Product',
          stock_quantity: -5
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /products/:id', () => {
    it('should return a single product', async () => {
      const response = await request(app).get(`/products/${productId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(productId);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '00000000-0000-0000-0000-000000000000';
      const response = await request(app).get(`/products/${fakeId}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid ID format', async () => {
      const response = await request(app).get('/products/invalid-id');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('PUT /products/:id', () => {
    it('should update a product', async () => {
      const updateData = {
        name: 'Updated Product',
        description: 'Updated description',
        stock_quantity: 20
      };

      const response = await request(app)
        .put(`/products/${productId}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(updateData.name);
      expect(response.body.data.description).toBe(updateData.description);
      expect(response.body.data.stock_quantity).toBe(updateData.stock_quantity);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '00000000-0000-0000-0000-000000000000';
      const response = await request(app)
        .put(`/products/${fakeId}`)
        .send({ name: 'Updated Name' });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid update data', async () => {
      const response = await request(app)
        .put(`/products/${productId}`)
        .send({ stock_quantity: -10 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('DELETE /products/:id', () => {
    it('should delete a product', async () => {
      
      const createResponse = await request(app)
        .post('/products')
        .send({ name: 'Product to Delete' });

      const deleteId = createResponse.body.data.id;

      const response = await request(app).delete(`/products/${deleteId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '00000000-0000-0000-0000-000000000000';
      const response = await request(app).delete(`/products/${fakeId}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /products/low-stock', () => {
    it('should return products with low stock', async () => {
      
      const lowStockProduct = await request(app)
        .post('/products')
        .send({
          name: 'Low Stock Product',
          stock_quantity: 2,
          low_stock_threshold: 5
        });

      const response = await request(app).get('/products/low-stock');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);

      
      await request(app).delete(`/products/${lowStockProduct.body.data.id}`);
    });
  });
});