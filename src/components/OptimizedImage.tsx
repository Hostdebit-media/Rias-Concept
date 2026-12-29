import React, { useState } from 'react';
import { ImageAsset } from '../data/site';

interface OptimizedImageProps {
  asset: ImageAsset;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  showCaption?: boolean;
  aspectClass?: string;
  captionTone?: 'light' | 'dark';
  sizes?: string;
  frameClassName?: string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  asset,
  className = '',
  wrapperClassName = '',
  priority = false,
  showCaption = true,
  aspectClass = 'aspect-[16/9]',
  captionTone = 'light',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  frameClassName,
}) => {
  const [failed, setFailed] = useState(false);

  const captionColor =
    captionTone === 'dark' ? 'text-[#CBD4DC]' : 'text-[#52616C]';
  const frameBorder =
    captionTone === 'dark' ? 'border-[#F6F6F3]/14' : 'border-[#0F2233]/12';
  const frameStyles = frameClassName ?? `rounded-[6px] border ${frameBorder}`;

  return (
    <figure className={`m-0 ${wrapperClassName}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#0A1824] ${frameStyles} ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={asset.src}
            srcSet={asset.srcSet}
            sizes={sizes}
            width={asset.width}
            height={asset.height}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover object-center ${className}`}
          />
        ) : (
          <div
            role="img"
            aria-label={asset.alt}
            className="flex h-full w-full flex-col items-center justify-center bg-[#0F2233] p-6 text-center text-[#F6F6F3]"
          >
            <div className="mb-3 h-px w-10 bg-[#DC7F43]" />
            <p className="max-w-xs text-sm font-medium text-[#F6F6F3]">{asset.alt}</p>
            <p className="mt-1 text-xs text-[#CBD4DC]">Visuel temporairement indisponible</p>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className={`mt-2.5 text-xs leading-relaxed ${captionColor}`}>
          {asset.caption.replace(/^Illustration visuelle\s*[—–-]\s*/i, '')}
        </figcaption>
      )}
    </figure>
  );
};
