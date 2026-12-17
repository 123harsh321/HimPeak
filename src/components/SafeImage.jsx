import { useState } from 'react';
import { Mountain } from 'lucide-react';

export default function SafeImage({ src, alt, className = '', fallbackGradient = 'from-teal-800 to-slate-900' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${fallbackGradient} text-white/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Mountain className="h-10 w-10 opacity-60" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
