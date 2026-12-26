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
}) => {
  const [failed, setFailed] = useState(false);

  const captionColor = captionTone === 'dark' ? 'text-[#EEECE5]/80' : 'text-[#142737]/72';

  return (
    <figure className={`m-0 ${wrapperClassName}`}>
      <div className={`relative w-full overflow-hidden rounded-xl bg-[#142737] ${aspectClass}`}>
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
            className="flex h-full w-full flex-col items-center justify-center bg-[#142737] p-6 text-center text-[#EEECE5]"
          >
            <div className="mb-3 h-px w-12 bg-[#D98148]" />
            <p className="max-w-xs text-sm font-medium text-[#F7F6F1]">{asset.alt}</p>
            <p className="mt-1 text-xs text-[#EEECE5]/70">Visuel temporairement indisponible</p>
          </div>
        )}
      </div>
      {asset.isIllustration && (
        <span className="mt-2 inline-flex items-center border border-[#142737]/15 bg-[#EEECE5] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#46545E]">
          Visuel d’illustration — pas une photo de réalisation
        </span>
      )}
      {showCaption && (
        <figcaption className="mt-1.5 text-xs leading-relaxed text-[#142737]/72">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
};
