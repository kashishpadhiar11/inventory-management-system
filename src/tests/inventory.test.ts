import request from 'supertest';
import app from '../app';

describe('Inventory Management API', () => {
  let productId: string;

  beforeAll(async () => {
    
    const createResponse = await request(app)
      .post('/products')
      .send({
        name: 'Test Product',
        description: 'A test product for inventory testing',
        stock_quantity: 10,
        low_stock_threshold: 3
      });

    productId = createResponse.body.data.id;
  });

  afterAll(async () => {
    
    if (productId) {
      await request(app).delete(`/products/${productId}`);
    }
  });

  describe('POST /products/:id/increase', () => {
    it('should increase stock by valid amount', async () => {
      const response = await request(app)
        .post(`/products/${productId}/increase`)
        .send({ amount: 5 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Stock increased by 5');
      expect(response.body.data.stock_quantity).toBe(15);
    });

    it('should return 400 for invalid amount', async () => {
      const response = await request(app)
        .post(`/products/${productId}/increase`)
        .send({ amount: -5 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for zero amount', async () => {
      const response = await request(app)
        .post(`/products/${productId}/increase`)
        .send({ amount: 0 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '00000000-0000-0000-0000-000000000000';
      const response = await request(app)
        .post(`/products/${fakeId}/increase`)
        .send({ amount: 5 });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /products/:id/decrease', () => {
    it('should decrease stock by valid amount', async () => {
      const response = await request(app)
        .post(`/products/${productId}/decrease`)
        .send({ amount: 3 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Stock decreased by 3');
      expect(response.body.data.stock_quantity).toBe(12);
    });

    it('should return 400 for insufficient stock', async () => {
      const response = await request(app)
        .post(`/products/${productId}/decrease`)
        .send({ amount: 100 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Insufficient stock');
    });

    it('should return 400 for invalid amount', async () => {
      const response = await request(app)
        .post(`/products/${productId}/decrease`)
        .send({ amount: -5 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = '00000000-0000-0000-0000-000000000000';
      const response = await request(app)
        .post(`/products/${fakeId}/decrease`)
        .send({ amount: 5 });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });
});
