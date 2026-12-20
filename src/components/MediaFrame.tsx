import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  overlay?: React.ReactNode;
}

/**
 * Resilient media container enforcing the Zero-Broken-Image Policy.
 * Uses referrerPolicy="no-referrer" and gracefully transitions to a
 * styled navy-and-gold fallback if an image asset fails to load.
 */
export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  overlay,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#111827] via-[#1b2435] to-[#20242C] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#D8B77A 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          aria-hidden="true"
        />
        <Layers className="w-6 h-6 text-[#D8B77A] mb-2 relative z-10" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-200 max-w-[220px] relative z-10">
          {fallbackTitle || alt}
        </span>
        {overlay}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#111827] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center ${imgClassName}`}
      />
      {overlay}
    </div>
  );
};
