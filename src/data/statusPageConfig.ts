import type { LucideIcon } from 'lucide-react';
import { Server, Globe, Database, Cloud, Mail, HardDrive } from 'lucide-react';

export type ServiceLevel = 'operational' | 'degraded' | 'outage' | 'unknown';

export interface StatusServiceDefinition {
  id: string;
  name: string;
  description: string;
  Icon: LucideIcon;
  /** Shown under the service — scope of what this row describes */
  scope: string;
  /** Displayed uptime string (from SLAs / historical targets; not live-tested on this page unless noted) */
  uptimeLabel: string;
}

export const STATUS_PAGE_INTRO =
  'This page summarizes availability for Undash-cop public properties. Application API health is checked live when you load or refresh the page. Other rows reflect our architecture and typical provider SLAs—they are not individually probed from the browser.';

export const STATUS_METHODOLOGY = [
  'We treat the public API worker health endpoint as the source of truth for “API Services” when the request succeeds.',
  'If the health check is blocked (network, CORS, or browser extensions), that service shows as unknown or degraded until a successful check.',
  'Website, database, CDN, email, and storage depend on our hosting and cloud vendors; for authoritative uptime, use their official status pages linked below.',
];

export const EXTERNAL_STATUS_LINKS: { name: string; url: string }[] = [
  { name: 'Cloudflare', url: 'https://www.cloudflarestatus.com/' },
  { name: 'Fastly', url: 'https://fastly.statuspage.io/' },
  { name: 'GitHub (source & CI)', url: 'https://www.githubstatus.com/' },
  { name: 'OVHcloud', url: 'https://www.status-ovhcloud.com/' },
];

export const STATUS_SERVICES: StatusServiceDefinition[] = [
  {
    id: 'api',
    name: 'API Services',
    description: 'Job applications and worker API',
    Icon: Server,
    scope: 'Cloudflare Worker — live health check when available',
    uptimeLabel: 'Target 99.9%+',
  },
  {
    id: 'web',
    name: 'Web application',
    description: 'Marketing site and product pages',
    Icon: Globe,
    scope: 'Static hosting / CDN edge',
    uptimeLabel: 'Target 99.9%+',
  },
  {
    id: 'data',
    name: 'Data & persistence',
    description: 'Authoritative data stores behind our apps',
    Icon: Database,
    scope: 'Managed database & vendor SLAs',
    uptimeLabel: 'Per provider',
  },
  {
    id: 'cdn',
    name: 'CDN & edge',
    description: 'Global asset delivery and TLS',
    Icon: Cloud,
    scope: 'Edge network for web and APIs',
    uptimeLabel: 'Per provider',
  },
  {
    id: 'email',
    name: 'Email & notifications',
    description: 'Transactional mail for forms and applications',
    Icon: Mail,
    scope: 'Email provider API',
    uptimeLabel: 'Per provider',
  },
  {
    id: 'storage',
    name: 'File storage',
    description: 'Resume and attachment storage for applications',
    Icon: HardDrive,
    scope: 'Object storage (R2 / compatible)',
    uptimeLabel: 'Per provider',
  },
];

export const RECENT_INCIDENTS: { date: string; title: string; summary: string; resolved: boolean }[] = [];
