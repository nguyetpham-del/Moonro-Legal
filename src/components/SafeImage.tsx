import { useState } from 'react';
import { Scale } from 'lucide-react';
import { isSafeUrl } from '../utils/legalLogic';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || !isSafeUrl(src) || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1628] via-[#13233B] to-[#1D3557] p-6 text-center text-white/80 ${className}`}
      >
        <Scale className="h-8 w-8 text-[#B5944E]" aria-hidden="true" />
        <p className="mt-2 max-w-[200px] text-xs leading-snug text-white/75">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
