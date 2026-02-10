const request = require('supertest');
const app = require('../src/index');

describe('POST /bfhl', () => {
  describe('Fibonacci', () => {
    it('should return fibonacci sequence', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({ fibonacci: 7 });
      expect(res.status).toBe(200);
      expect(res.body.is_success).toBe(true);
      expect(res.body.data).toEqual([0, 1, 1, 2, 3, 5, 8]);
    });

    it('should reject negative numbers', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({ fibonacci: -5 });
      expect(res.status).toBe(422);
      expect(res.body.is_success).toBe(false);
    });
  });

  describe('Prime', () => {
    it('should filter prime numbers', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({ prime: [2, 4, 7, 9, 11] });
      expect(res.status).toBe(200);
      expect(res.body.data).toEqual([2, 7, 11]);
    });
  });

  describe('LCM', () => {
    it('should compute LCM', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({ lcm: [12, 18, 24] });
      expect(res.status).toBe(200);
      expect(res.body.data).toBe(72);
    });
  });

  describe('HCF', () => {
    it('should compute HCF', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({ hcf: [24, 36, 60] });
      expect(res.status).toBe(200);
      expect(res.body.data).toBe(12);
    });
  });

  describe('Validation', () => {
    it('should reject multiple keys', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({ fibonacci: 5, prime: [2, 3] });
      expect(res.status).toBe(400);
      expect(res.body.is_success).toBe(false);
    });

    it('should reject no valid key', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({ invalid: 'data' });
      expect(res.status).toBe(400);
      expect(res.body.is_success).toBe(false);
    });

    it('should reject empty body', async () => {
      const res = await request(app)
        .post('/bfhl')
        .send({});
      expect(res.status).toBe(400);
      expect(res.body.is_success).toBe(false);
    });
  });
});
