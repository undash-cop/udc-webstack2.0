import companyData from '../data/companyData.js';

const YEAR_ONLY = /^\d{4}$/;

/** Display string for launch — year only from `companyData.companyLaunchDate`, or long date if legacy ISO `YYYY-MM-DD`. */
export function formatCompanyLaunchDisplay(): string {
  const raw = companyData.companyLaunchDate.trim();
  if (YEAR_ONLY.test(raw)) {
    return raw;
  }
  const parts = raw.split('-');
  const ys = parts[0];
  const ms = parts[1];
  const ds = parts[2];
  if (!ys || !ms || !ds) {
    return raw;
  }
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const month = monthNames[Number(ms) - 1] ?? '';
  return `${month} ${ds.padStart(2, '0')}, ${ys}`;
}

/** Integer calendar years since launch year (year-only), or full years from legacy ISO date — at least 1. */
export function yearsSinceCompanyLaunch(): number {
  const raw = companyData.companyLaunchDate.trim();
  const currentYear = new Date().getFullYear();

  if (YEAR_ONLY.test(raw)) {
    const y = Number(raw);
    return Math.max(1, currentYear - y);
  }

  const [yy, m, d] = raw.split('-').map(Number);
  if (!Number.isFinite(yy)) {
    return 1;
  }
  const launch = new Date(yy, (m || 1) - 1, d || 1);
  const now = new Date();
  const yrs = (now.getTime() - launch.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
  return Math.max(1, Math.floor(yrs));
}
