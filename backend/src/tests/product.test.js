import request from 'supertest';
import app from '../app.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('Product API', () => {
  let productType;
  let colour;

  beforeAll(async () => {
    // Setup
    productType = await prisma.productType.create({
      data: { name: 'Test Type' }
    });

    colour = await prisma.colour.create({
      data: { name: 'Test Colour' }
    });
  });

  afterAll(async () => {
    // Teardown
    await prisma.productColour.deleteMany({});
    await prisma.product.deleteMany({});
    await prisma.colour.deleteMany({});
    await prisma.productType.deleteMany({});
    await prisma.$disconnect();
  });

  describe('POST /products', () => {
    it('should create a new product', async () => {
      const productData = {
        name: 'Test Product',
        productTypeId: productType.id,
        colourIds: [colour.id]
      };

      const res = await request(app)
        .post('/products')
        .send(productData);

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('name', productData.name);
      expect(res.body.colours).toHaveLength(1);
      expect(res.body.colours[0].name).toBe('Test Colour');
    });

    it('should return 400 when product type does not exist', async () => {
      const res = await request(app)
        .post('/products')
        .send({
          name: 'Test Product',
          productTypeId: 99999,
          colourIds: [colour.id]
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error', 'Product type does not exist');
    });
  });

  describe('GET /products', () => {
    it('should return list of products', async () => {
      const res = await request(app).get('/products');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('GET /products/:id', () => {
    it('should return 404 for non-existent product', async () => {
      const res = await request(app).get('/products/99999');
      expect(res.statusCode).toBe(404);
      expect(res.body).toHaveProperty('error', 'Product not found');
    });
  });
});
