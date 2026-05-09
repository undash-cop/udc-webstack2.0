import { useEffect } from 'react';
import { trackEvent } from '../hooks/useAnalytics';

interface LayoutShiftEntry extends PerformanceEntry {
  hadRecentInput: boolean;
  value: number;
}

interface FirstInputEntry extends PerformanceEntry {
  processingStart: number;
}

interface ResourceEntry extends PerformanceEntry {
  initiatorType: string;
}

interface MemoryInfo {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

interface PerformanceWithMemory extends Performance {
  memory?: MemoryInfo;
}

const PerformanceMonitor = () => {
  useEffect(() => {
    if (!('PerformanceObserver' in window)) return;

    const observers: PerformanceObserver[] = [];

    // LCP
    try {
      const lcp = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        trackEvent('performance', 'lcp', `LCP: ${Math.round(last.startTime)}ms`);
      });
      lcp.observe({ entryTypes: ['largest-contentful-paint'] });
      observers.push(lcp);
    } catch { /* browser may not support */ }

    // FID
    try {
      const fid = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          const e = entry as FirstInputEntry;
          trackEvent('performance', 'fid', `FID: ${Math.round(e.processingStart - e.startTime)}ms`);
        });
      });
      fid.observe({ entryTypes: ['first-input'] });
      observers.push(fid);
    } catch { /* browser may not support */ }

    // CLS
    try {
      let clsValue = 0;
      const cls = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          const e = entry as LayoutShiftEntry;
          if (!e.hadRecentInput) clsValue += e.value;
        });
        trackEvent('performance', 'cls', `CLS: ${(Math.round(clsValue * 1000) / 1000)}`);
      });
      cls.observe({ entryTypes: ['layout-shift'] });
      observers.push(cls);
    } catch { /* browser may not support */ }

    // FCP
    try {
      const fcp = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          trackEvent('performance', 'fcp', `FCP: ${Math.round(entry.startTime)}ms`);
        });
      });
      fcp.observe({ entryTypes: ['paint'] });
      observers.push(fcp);
    } catch { /* browser may not support */ }

    // Slow resources
    try {
      const resource = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.duration > 1000) {
            const e = entry as ResourceEntry;
            trackEvent('performance', 'slow_resource', `Slow: ${e.name} (${Math.round(e.duration)}ms, ${e.initiatorType})`);
          }
        });
      });
      resource.observe({ entryTypes: ['resource'] });
      observers.push(resource);
    } catch { /* browser may not support */ }

    // Page load
    const onLoad = () => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (nav) {
        const load = nav.loadEventEnd - nav.fetchStart;
        const dom = nav.domContentLoadedEventEnd - nav.fetchStart;
        const ttfb = nav.responseStart - nav.fetchStart;
        trackEvent('performance', 'page_load', `Load: ${Math.round(load)}ms DOM: ${Math.round(dom)}ms TTFB: ${Math.round(ttfb)}ms`);
      }
    };
    window.addEventListener('load', onLoad);

    // Memory usage
    const memInterval = setInterval(() => {
      const perf = performance as PerformanceWithMemory;
      if (perf.memory) {
        const { usedJSHeapSize, totalJSHeapSize, jsHeapSizeLimit } = perf.memory;
        const used = Math.round(usedJSHeapSize / 1024 / 1024);
        const total = Math.round(totalJSHeapSize / 1024 / 1024);
        const limit = Math.round(jsHeapSizeLimit / 1024 / 1024);
        trackEvent('performance', 'memory_usage', `Memory: ${used}MB/${total}MB (limit: ${limit}MB)`);
      }
    }, 30000);

    return () => {
      observers.forEach(o => o.disconnect());
      window.removeEventListener('load', onLoad);
      clearInterval(memInterval);
    };
  }, []);

  return null;
};

export default PerformanceMonitor;
