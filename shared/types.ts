export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type TicketType = 'standard' | 'vip' | 'student';
export interface Registration {
  id: string;
  name: string;
  email: string;
  ticketType: TicketType;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: number;
}
export interface CreateRegistrationRequest {
  name: string;
  email: string;
  ticketType: TicketType;
}
export interface EventStats {
  totalTickets: number;
  soldTickets: number;
  remainingTickets: number;
  byType: Record<TicketType, number>;
}
export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
}
export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  speaker?: string;
  description: string;
}