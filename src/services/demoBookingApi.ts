import { DEMO_BOOKING_ENDPOINTS, MEETINGS_PUBLIC_BASE } from '../config/api';

export interface BookingQueue {
  slug: string;
  name: string;
  description?: string;
  queue_type: 'product' | 'team';
  product_slug?: string;
  default_duration_minutes: number;
}

/** Static fallback when API is unavailable (matches eup-suite seed slugs). */
export const STATIC_BOOKING_QUEUES: BookingQueue[] = [
  { slug: 'general', name: 'General demo', queue_type: 'team', default_duration_minutes: 30, description: 'Talk to our team' },
  { slug: 'sales', name: 'Sales', queue_type: 'team', default_duration_minutes: 30 },
  { slug: 'engineering', name: 'Engineering', queue_type: 'team', default_duration_minutes: 30 },
  { slug: 'futuro-expenses', name: 'Futuro Expenses', queue_type: 'product', product_slug: 'futuro-expenses', default_duration_minutes: 30 },
  { slug: 'recruitai', name: 'RecruitAI', queue_type: 'product', product_slug: 'recruitai', default_duration_minutes: 30 },
  { slug: 'eup-dashboard', name: 'EUP Dashboard', queue_type: 'product', product_slug: 'eup-dashboard', default_duration_minutes: 30 },
];

export async function fetchBookingQueues(): Promise<BookingQueue[]> {
  if (!MEETINGS_PUBLIC_BASE) return STATIC_BOOKING_QUEUES;
  const response = await fetch(DEMO_BOOKING_ENDPOINTS.QUEUES);
  if (!response.ok) throw new Error('Failed to load booking queues');
  const data = await response.json();
  return Array.isArray(data) && data.length > 0 ? data : STATIC_BOOKING_QUEUES;
}

export function redirectToQueueBooking(slug: string): void {
  window.location.href = DEMO_BOOKING_ENDPOINTS.queueBookingUrl(slug);
}
