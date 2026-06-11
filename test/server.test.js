const request = require('supertest');
const app = require('../app');

describe('GET /hello', () => {
    it('should return Hello World! with a 200 status code', async () => {
        const response = await request(app).get('/hello');

        expect(response.status).toBe(200);

        expect(response.body).toHaveProperty('message');
        expect(response.body.message).toBe('Hello World!');
    });
});