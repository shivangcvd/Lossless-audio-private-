import type { IncomingMessage, ServerResponse } from 'node:http';
import { handler } from './src/server.js';

// Vercel picks the first of app/index/server/main (root, then src/) as the
// entrypoint and requires a default export, so this file must stay at the root.
export default async function vercelHandler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  await handler(req, res);
}
