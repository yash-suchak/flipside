import express from 'express';
import type { Application } from 'express';

const app: Application = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ msg: 'Hello' });
});
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

export default app;
