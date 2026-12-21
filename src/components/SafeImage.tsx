import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackBg?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'VINDÅS Funäsdalen',
  fallbackBg = 'bg-[#0B1633]',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${fallbackBg} ${className}`}
      >
        <Mountain className="h-8 w-8 text-[#F8EC3B]" aria-hidden="true" />
        <span className="text-sm font-semibold text-white">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
