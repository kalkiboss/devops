// Aluno: Kayã Kalki Bernardo Vieira | Matrícula: [2414290107]
// Disciplina: ADS031 - Manutenção de Software e DevOps - Atividade StarWars API

const request = require('supertest');

const API_URL = 'https://swapi.info/api';

describe('Testes de Integração com a SWAPI (Jest + Supertest)', () => {
  
  it('deve retornar status 200 ao buscar filmes', async () => {
    const resposta = await request(API_URL).get('/films');
    expect(resposta.status).toBe(200);
  });

  it('deve retornar uma lista de filmes no body', async () => {
    const resposta = await request(API_URL).get('/films');
    expect(Array.isArray(resposta.body)).toBe(true);
    expect(resposta.body.length).toBeGreaterThan(0);
  });

  it('deve retornar o planeta Tatooine ao buscar pelo ID 1', async () => {
    const resposta = await request(API_URL).get('/planets/1');
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Tatooine');
  });

  it('deve retornar status 200 ao buscar naves', async () => {
    const resposta = await request(API_URL).get('/starships');
    expect(resposta.status).toBe(200);
    expect(Array.isArray(resposta.body)).toBe(true);
  });

  it('a Millenium Falcon deve estar na lista de naves', async () => {
    const resposta = await request(API_URL).get('/starships');
    const falcon = resposta.body.find(nave => nave.name === 'Millennium Falcon');
    expect(falcon).toBeDefined();
    expect(falcon.model).toContain('YT-1300');
  });

  it('deve validar que existem veículos cadastrados na API', async () => {
    const resposta = await request(API_URL).get('/vehicles');
    expect(resposta.status).toBe(200);
    expect(resposta.body.length).toBeGreaterThan(0);
  });

  it('deve buscar uma espécie existente e validar seu nome', async () => {
    const resposta = await request(API_URL).get('/species/3'); // Wookiee
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Wookie');
  });

  it('deve retornar status 404 para a rota inexistente /heroes', async () => {
    const resposta = await request(API_URL).get('/heroes');
    expect(resposta.status).toBe(404);
  });

  it('deve retornar status 404 para uma pessoa com ID muito alto', async () => {
    const resposta = await request(API_URL).get('/people/99999');
    expect(resposta.status).toBe(404);
  });

  it('o tempo de resposta da rota de filmes deve ser inferior a 3000ms', async () => {
    const inicio = Date.now();
    await request(API_URL).get('/films');
    const fim = Date.now();
    expect(fim - inicio).toBeLessThan(3000);
  });

});