import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

export const CreateTodoSchema = z.object({
  title: z.string().min(1).max(200)
});

export type CreateTodoInput = z.infer<typeof CreateTodoSchema>;

export async function listTodos() {
  return prisma.todo.findMany({ orderBy: { id: 'desc' } });
}

export async function createTodo(input: CreateTodoInput) {
  const parsed = CreateTodoSchema.parse(input);
  return prisma.todo.create({ data: { title: parsed.title } });
}

export async function toggleTodo(id: number) {
  const found = await prisma.todo.findUnique({ where: { id } });
  if (!found) throw new Error('NotFound');
  return prisma.todo.update({ where: { id }, data: { done: !found.done } });
}

export async function removeTodo(id: number) {
  await prisma.todo.delete({ where: { id } });
  return { deleted: true };
}
