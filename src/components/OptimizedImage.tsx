import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface OptimizedImageProps {
  /** Base filename inside /images/opt without extension or width suffix (e.g. "home_design", "hero_bg") */
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Use true for logo (single webp/jpg size) */
  isLogo?: boolean;
  /** Use true for hero_bg (640/1200/1680 widths) */
  isHero?: boolean;
  /** Use true for lightbox full resolution */
  fullResolution?: boolean;
  width?: number;
  height?: number;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  name,
  alt,
  className = '',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  priority = false,
  isLogo = false,
  isHero = false,
  fullResolution = false,
  width,
  height,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e4f0ed] to-[#d0e3de] p-6 text-center text-[#2c344c] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="mb-2 h-7 w-7 text-[#147472]" aria-hidden="true" />
        <span className="max-w-xs text-xs font-medium text-[#414e5f]">{alt}</span>
      </div>
    );
  }

  let webpSrcSet: string | undefined;
  let fallbackSrc: string;

  if (isLogo) {
    webpSrcSet = `/images/opt/${name}.webp`;
    fallbackSrc = `/images/opt/${name}.jpg`;
  } else if (isHero) {
    webpSrcSet = `/images/opt/${name}-640.webp 640w, /images/opt/${name}-1200.webp 1200w, /images/opt/${name}-1680.webp 1680w`;
    fallbackSrc = `/images/opt/${name}.jpg`;
  } else if (fullResolution) {
    webpSrcSet = `/images/opt/${name}-1400.webp`;
    fallbackSrc = `/images/opt/${name}.jpg`;
  } else {
    webpSrcSet = `/images/opt/${name}-480.webp 480w, /images/opt/${name}-900.webp 900w, /images/opt/${name}-1400.webp 1400w`;
    fallbackSrc = `/images/opt/${name}.jpg`;
  }

  return (
    <picture className="block h-full w-full">
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
};
