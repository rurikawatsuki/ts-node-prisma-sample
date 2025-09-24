import { Router } from 'express';
import { createTodo, listTodos, removeTodo, toggleTodo } from '../services/todoService.js';
import { Request, Response, NextFunction } from 'express';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const data = await listTodos();
    res.json(data);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const data = await createTodo({ title: req.body?.title });
    res.status(201).json(data);
  } catch (e: any) {
    if (e?.name === 'ZodError') return res.status(400).json({ error: e.issues });
    next(e);
  }
});

router.post('/:id/toggle', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const data = await toggleTodo(id);
    res.json(data);
  } catch (e: any) {
    if (e?.message === 'NotFound') return res.status(404).json({ error: 'Not Found' });
    next(e);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const data = await removeTodo(id);
    res.json(data);
  } catch (e) { next(e); }
});

// 最低限のエラーハンドラ
router.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  // 本番は logger（pino 等）へ
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

export default router;
