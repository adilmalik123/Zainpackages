import next from 'next';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = Number.parseInt(process.env.PORT || '3000', 10);
const host = process.env.HOST || '0.0.0.0';
const appDir = path.join(__dirname, 'apps', 'web');

const app = next({
  dev: false,
  dir: appDir,
  hostname: host,
  port,
});

const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res))
    .listen(port, host, () => {
      console.log(`Next.js server running at http://${host}:${port}`);
    });
});
