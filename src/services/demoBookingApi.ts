import { DEMO_BOOKING_ENDPOINTS, MEETINGS_PUBLIC_BASE } from '../config/api';

export interface BookingQueue {
  slug: string;
  name: string;
  description?: string;
  queue_type: 'product' | 'team';
  product_slug?: string;
  default_duration_minutes: number;
}

/** Former booking queue slugs mapped to their current ones. */
const QUEUE_ALIASES: Record<string, string> = {
  'eup-dashboard': 'eup-suite-20',
  'eup-suite-30': 'eup-suite-20',
  'undash-cop-studio': 'undash-studio',
  // Used only while these product queues are missing from the live list.
  'eup-virtual-office': 'eup-suite-20',
  tetherfit: 'general',
  advisorflow: 'general',
};

const team = (slug: string, name: string, description: string): BookingQueue => ({
  slug, name, description, queue_type: 'team', default_duration_minutes: 30,
});
const product = (slug: string, name: string, description: string): BookingQueue => ({
  slug, name, description, queue_type: 'product', product_slug: slug, default_duration_minutes: 30,
});

/** Static fallback when API is unavailable (matches the live booking queues). */
export const STATIC_BOOKING_QUEUES: BookingQueue[] = [
  team('general', 'General demo', 'Talk to our team about products and services'),
  team('sales', 'Sales', 'Product demos and commercial discussions'),
  team('engineering', 'Engineering', 'Technical deep-dives and architecture reviews'),
  team('partnerships', 'Partnerships', 'Alliance and partnership conversations'),
  product('fotralife', 'Fotralife', 'Adventure community demo'),
  product('game-of-coders', 'Game Of Coders', 'AI technical interview assistant demo'),
  product('aurum-signal', 'Aurum Signal', 'Marketing automation demo'),
  product('eup-suite-20', 'EUP Suite 3.0', 'Tasks, leads, GST invoicing, and hiring demo'),
  product('undash-studio', 'Undash Studio', 'AI website builder demo'),
  product('serviso', 'Serviso', 'Business operations and invoicing demo'),
  product('futuro-expenses', 'Futuro Expenses', 'Personal finance and expense tracking demo'),
  product('yrb-services', 'YRB Services', 'Field service management demo'),
  product('recruitai', 'RecruitAI', 'AI-powered recruitment pipeline demo'),
  product('my-macros', 'My Macros', 'Health and fitness tracking demo'),
  product('metrics-billing-platform', 'Metrics Billing Platform', 'Open source finops demo'),
  product('eup-virtual-office', 'EUP Virtual Office', 'AI office automation demo'),
  product('tetherfit', 'TetherFit', 'Fitness business software demo'),
  product('advisorflow', 'AdvisorFlow', 'Financial advisory CRM demo'),
];

/** Resolves a queue or product slug to a queue slug that exists in `queues`. */
export function resolveBookingQueue(requested: string, queues: BookingQueue[]): string | null {
  if (!requested) return null;
  const find = (slug: string) => queues.find((q) => q.slug === slug || q.product_slug === slug);
  const match = find(requested) ?? (QUEUE_ALIASES[requested] ? find(QUEUE_ALIASES[requested]) : undefined);
  return match?.slug ?? null;
}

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
