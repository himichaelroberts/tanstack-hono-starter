import type { Context as HonoContext } from 'hono';
import { db } from '../db';

export async function createContext(opts: { req: Request }, c: HonoContext) {
  return {
    req: opts.req,
    db,
    hono: c,
    requestMeta: {
      ip: c.req.header('x-forwarded-for') || c.req.header('x-real-ip'),
      userAgent: c.req.header('user-agent'),
      timestamp: Date.now(),
    },
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
