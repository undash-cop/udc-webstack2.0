import fulllogoSrc from '../assets/fulllogo.png';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'white' | 'gray';
  className?: string;
}

const LoadingSpinner = ({ 
  size = 'md', 
  color = 'primary', 
  className = '' 
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: 'w-20',
    md: 'w-28',
    lg: 'w-36',
  };

  const colorClasses = {
    primary: '',
    white: 'brightness-0 invert',
    gray: 'grayscale',
  };

  return (
    <img
      src={fulllogoSrc}
      alt="Loading"
      className={`${sizeClasses[size]} h-auto animate-pulse-slow ${colorClasses[color]} ${className}`}
      loading="eager"
      decoding="async"
    />
  );
};

export default LoadingSpinner;
