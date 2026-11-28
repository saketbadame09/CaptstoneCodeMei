import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 3001;

const app = createApp();

app.listen(PORT, () => {
  // Intentionally minimal logging (no sensitive data)
  console.log(`Server listening on http://localhost:${PORT}`);
});
