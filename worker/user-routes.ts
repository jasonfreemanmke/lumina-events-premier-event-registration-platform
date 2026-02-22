import { Hono } from "hono";
import type { Env } from './core-utils';
import { RegistrationEntity, EventStatsEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { CreateRegistrationRequest, TicketType } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // GET Event Stats
  app.get('/api/event-stats', async (c) => {
    const statsEntity = new EventStatsEntity(c.env, 'global-stats');
    const stats = await statsEntity.getStats();
    return ok(c, stats);
  });
  // POST Register
  app.post('/api/register', async (c) => {
    try {
      const body = await c.req.json() as CreateRegistrationRequest;
      // Basic Validation
      if (!body.name || !body.email || !body.ticketType) {
        return bad(c, 'Missing required fields');
      }
      // In a real app, we'd check capacity here first using EventStatsEntity
      // For this demo, we assume infinite capacity or check later
      const id = crypto.randomUUID();
      const now = Date.now();
      // Create Registration
      const registration = await RegistrationEntity.create(c.env, {
        id,
        name: body.name,
        email: body.email,
        ticketType: body.ticketType,
        status: 'confirmed', // Assume payment passed on client for this demo flow
        createdAt: now
      });
      // Update Stats
      const statsEntity = new EventStatsEntity(c.env, 'global-stats');
      await statsEntity.recordSale(body.ticketType);
      return ok(c, registration);
    } catch (e) {
      console.error('Registration error:', e);
      return bad(c, 'Registration failed');
    }
  });
  // GET Registration by ID
  app.get('/api/registrations/:id', async (c) => {
    const id = c.req.param('id');
    const entity = new RegistrationEntity(c.env, id);
    if (!await entity.exists()) {
      return notFound(c, 'Registration not found');
    }
    const data = await entity.getState();
    return ok(c, data);
  });
}