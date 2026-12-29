import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  objectPosition = 'object-center',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#ECECE8] text-[#52524E] p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-7 h-7 stroke-[1.5] opacity-60 mb-3" />
        {fallbackTitle && (
          <span className="font-serif text-base text-[#141413] text-center">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} ${objectPosition}`}
      loading="eager"
    />
  );
}
