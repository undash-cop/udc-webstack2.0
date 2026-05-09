/**
 * Prefer WebP when available; falls back to PNG/JPEG/etc. Use for `/public/*` paths only.
 */
type LocalPictureProps = {
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'auto' | 'sync';
};

export function LocalPicture({
  webpSrc,
  fallbackSrc,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
}: LocalPictureProps) {
  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
        {...(fetchPriority ? { fetchPriority } : {})}
        decoding={decoding}
      />
    </picture>
  );
}
