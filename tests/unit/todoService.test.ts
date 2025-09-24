import { PrismaClient } from '@prisma/client';
import { createTodo, listTodos, toggleTodo, removeTodo } from '../../src/services/todoService.js';

const prisma = new PrismaClient();

beforeAll(async () => {
  // テストDBをクリーンに
  await prisma.$executeRawUnsafe('PRAGMA foreign_keys = OFF;');
});
beforeEach(async () => {
  await prisma.todo.deleteMany({});
});
afterAll(async () => {
  await prisma.$disconnect();
});

test('create/list/toggle/remove works', async () => {
  const created = await createTodo({ title: 'hello' });
  expect(created.id).toBeGreaterThan(0);

  let list = await listTodos();
  expect(list.length).toBe(1);
  expect(list[0].title).toBe('hello');
  expect(list[0].done).toBe(false);

  const toggled = await toggleTodo(created.id);
  expect(toggled.done).toBe(true);

  const removed = await removeTodo(created.id);
  expect(removed.deleted).toBe(true);

  list = await listTodos();
  expect(list.length).toBe(0);
});
