
const request = require('supertest');
const app = require('../src/app');

describe('Pruebas de Inventario Express', () => {

    test('La pagina principal debe responder correctamente', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain('Inventario Express');
    });

    test('El endpoint health debe indicar que el sistema esta activo', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('ok');
        expect(response.body.message).toBe('Sistema de inventario activo');
    });

    test('El endpoint products debe devolver una lista de productos', async () => {
        const response = await request(app).get('/products');

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0].name).toBe('Arroz');
    });

});
