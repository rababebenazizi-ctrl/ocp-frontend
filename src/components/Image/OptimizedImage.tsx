import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  blurDataURL?: string;
}

export default function OptimizedImage({ src, alt, className = '', blurDataURL }: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState<string>(blurDataURL || '');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = src;

    img.onload = () => {
      setImageUrl(src);
      setIsLoading(false);
    };

    img.onerror = () => {
      setHasError(true);
      setIsLoading(false);
    };

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  if (hasError) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9] ${className}`}>
        <div className="text-center p-8">
          <p className="text-[#6B7280] font-medium">Image non disponible</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9] z-10">
          <Loader2 className="w-12 h-12 text-[#009639] animate-spin" />
        </div>
      )}
      <img
        src={imageUrl}
        alt={alt}
        className={`${className} transition-all duration-700 ease-in-out ${
          isLoading ? 'opacity-0 scale-95 blur-lg' : 'opacity-100 scale-100 blur-0'
        }`}
        style={{
          imageRendering: '-webkit-optimize-contrast',
          backfaceVisibility: 'hidden',
          transform: 'translateZ(0)',
        }}
      />
    </div>
  );
}
