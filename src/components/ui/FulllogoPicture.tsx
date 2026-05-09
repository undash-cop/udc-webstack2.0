import fulllogoPng from '../../assets/fulllogo.png';
import fulllogoWebp from '../../assets/fulllogo.webp';

type FulllogoPictureProps = {
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
};

export function FulllogoPicture({
  alt = 'Undash-cop',
  className = '',
  loading = 'eager',
  fetchPriority,
}: FulllogoPictureProps) {
  return (
    <picture>
      <source srcSet={fulllogoWebp} type="image/webp" />
      <img
        src={fulllogoPng}
        alt={alt}
        className={className}
        loading={loading}
        decoding="async"
        {...(fetchPriority ? { fetchPriority } : {})}
      />
    </picture>
  );
}
