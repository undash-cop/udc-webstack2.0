import { buildResourceDocument, type Resource } from '../data/resourceData';
import { trackDownload } from '../hooks/useAnalytics';

export function downloadResource(resource: Resource): void {
  trackDownload(resource.slug, resource.fileType.toLowerCase());
  const blob = new Blob([buildResourceDocument(resource)], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${resource.slug}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
