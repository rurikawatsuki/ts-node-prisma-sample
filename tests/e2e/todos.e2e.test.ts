import request from 'supertest';
import app from '../../src/app.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

beforeEach(async () => {
  await prisma.todo.deleteMany({});
});
afterAll(async () => {
  await prisma.$disconnect();
});

it('POST /todos → creates, GET /todos → lists, toggle & delete', async () => {
  const create = await request(app).post('/todos').send({ title: 'task1' });
  expect(create.status).toBe(201);
  const id = create.body.id;

  const list = await request(app).get('/todos');
  expect(list.body.length).toBe(1);

  const toggle = await request(app).post(`/todos/${id}/toggle`);
  expect(toggle.body.done).toBe(true);

  const del = await request(app).delete(`/todos/${id}`);
  expect(del.body.deleted).toBe(true);
});
