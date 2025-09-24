import express from 'express';
import cors from 'cors';
import { json } from 'express';
import todosRouter from './routes/todos.js';

const app = express();
app.use(cors());
app.use(json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/todos', todosRouter);

export default app;
