import {
  Droplets,
  Flower2,
  Leaf,
  Sprout,
  Star,
  SunMedium,
} from 'lucide-react';
import { IngredientItem } from '../data/storeData';

export function BrandLeafIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 24V7" />
      <path d="M14 7C14 7 8 10 8 16C8 19.3 10.7 22 14 22" />
      <path d="M14 7C14 7 20 10 20 16C20 19.3 17.3 22 14 22" />
      <path d="M14 14L10.5 11.5" />
      <path d="M14 14L17.5 11.5" />
      <path d="M14 18.5L11 16.5" />
      <path d="M14 18.5L17 16.5" />
    </svg>
  );
}

export function SmallLeafIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return <Leaf className={className} strokeWidth={1.5} aria-hidden="true" />;
}

export function StarRating({
  rating,
  count,
  showNumeric = true,
}: {
  rating: number;
  count?: number;
  showNumeric?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5`}>
      <div className="inline-flex items-center gap-0.5 text-[#c6a66a]">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star
            key={idx}
            className="w-3.5 h-3.5"
            fill={idx < Math.round(rating) ? 'currentColor' : 'none'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showNumeric && (
        <span className="text-xs text-[#5c635c] font-medium">
          {rating.toFixed(1)}
          {typeof count === 'number' ? ` (${count})` : ''}
        </span>
      )}
    </div>
  );
}

export function IngredientIcon({
  icon,
  className = 'w-5 h-5 text-[#4e604b]',
}: {
  icon: IngredientItem['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'amla':
      return <SunMedium className={className} strokeWidth={1.4} />;
    case 'bhringraj':
      return <Sprout className={className} strokeWidth={1.4} />;
    case 'brahmi':
      return <Leaf className={className} strokeWidth={1.4} />;
    case 'hibiscus':
      return <Flower2 className={className} strokeWidth={1.4} />;
    case 'coconut':
      return <Droplets className={className} strokeWidth={1.4} />;
  }
}
