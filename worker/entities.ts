import { IndexedEntity, Entity } from "./core-utils";
import type { Registration, EventStats, TicketType } from "@shared/types";
// REGISTRATION ENTITY: One DO per registration
export class RegistrationEntity extends IndexedEntity<Registration> {
  static readonly entityName = "registration";
  static readonly indexName = "registrations";
  static readonly initialState: Registration = {
    id: "",
    name: "",
    email: "",
    ticketType: "standard",
    status: "pending",
    createdAt: 0
  };
}
// EVENT STATS ENTITY: Singleton-like entity to track global stats
// We'll use a fixed ID 'global-stats' for this.
export interface EventStatsState {
  id: string;
  soldCount: number;
  byType: Record<TicketType, number>;
}
export class EventStatsEntity extends Entity<EventStatsState> {
  static readonly entityName = "event-stats";
  static readonly initialState: EventStatsState = {
    id: "global-stats",
    soldCount: 0,
    byType: { standard: 0, vip: 0, student: 0 }
  };
  async recordSale(type: TicketType): Promise<void> {
    await this.mutate(state => {
      const currentTypeCount = state.byType[type] || 0;
      return {
        ...state,
        soldCount: state.soldCount + 1,
        byType: {
          ...state.byType,
          [type]: currentTypeCount + 1
        }
      };
    });
  }
  async getStats(): Promise<EventStats> {
    const state = await this.getState();
    const totalCapacity = 1000; // Mock capacity
    return {
      totalTickets: totalCapacity,
      soldTickets: state.soldCount,
      remainingTickets: totalCapacity - state.soldCount,
      byType: state.byType
    };
  }
}