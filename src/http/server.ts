import { env } from '@/lib/env';
import { app } from './app';

app.listen(
  {
    port: env.SERVER_PORT,
    host: '0.0.0.0',
  },
  (err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`🚀 Server running on http://localhost:${env.SERVER_PORT}`);
  },
);
