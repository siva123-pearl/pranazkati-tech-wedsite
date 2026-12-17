import React, { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { isValidImageSrc } from '../lib/image-upload';

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || !isValidImageSrc(src) || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#080D1B] via-[#121D38] to-[#1E293B] flex flex-col items-center justify-center p-6 text-center border border-white/10"
      >
        <Layers className="w-8 h-8 text-[#22D3EE]/80 mb-3" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium text-slate-200 max-w-[22ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
