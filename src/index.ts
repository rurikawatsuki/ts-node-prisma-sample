import 'dotenv/config';
import app from './app.js';

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
const server = app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

// Graceful shutdown (必要十分)
process.on('SIGTERM', () => server.close());
process.on('SIGINT', () => server.close());
