import { Link } from 'react-router-dom';
import { LocalPicture } from './ui/LocalPicture';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const Logo = ({ 
  variant = 'dark', 
  size = 'md', 
  showText = true, 
  className = "" 
}: LogoProps) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  const logoAsset = {
    sm: '32',
    md: '48',
    lg: '64',
  } as const;

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl'
  };

  const px = logoAsset[size];

  return (
    <Link to="/" className={`flex items-center space-x-3 ${className}`}>
      <div className={`${sizeClasses[size]} flex items-center justify-center`}>
        <LocalPicture
          webpSrc={`/logo-${px}.webp`}
          fallbackSrc={`/logo-${px}.png`}
          alt="Undash-cop Logo"
          width={Number(px)}
          height={Number(px)}
          className="h-full w-full object-contain"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      {showText && (
        <span className={`font-bold text-neutral-900 ${textSizeClasses[size]} ${variant === 'light' ? 'text-white' : 'text-neutral-900'}`}>
          Undash-cop
        </span>
      )}
    </Link>
  );
};

export default Logo;
