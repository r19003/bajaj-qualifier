const request = require('supertest');
const app = require('../src/index');

describe('GET /health', () => {
  it('should return success response', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.is_success).toBe(true);
    expect(res.body.official_email).toBeDefined();
  });
});
