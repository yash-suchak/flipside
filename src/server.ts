import 'dotenv/config';
import app from './app.js';
import pool from './db/index.js';
const PORT = process.env.PORT;

console.log(process.env.DATABASE_URL);
pool
  .query('SELECT 1')
  .then((res) => console.log(res.rows))
  .catch((err) => console.error(err));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
