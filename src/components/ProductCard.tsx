import { Heart } from 'lucide-react';
import { Product } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { StarRating } from './Icons';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col h-full">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#f8f5ee] border border-[#e8e1d4]">
        <a href={`#product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </a>

        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#fcfaf6] text-[#1f3d2b] text-[10px] font-medium tracking-[0.14em] uppercase px-2.5 py-1 border border-[#dfd8ca]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#fcfaf6]/90 border border-[#dfd8ca] flex items-center justify-center text-[#1f3d2b] hover:bg-[#fcfaf6] transition-colors"
        >
          <Heart
            className="w-4 h-4"
            fill={saved ? '#1f3d2b' : 'none'}
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Details */}
      <div className="pt-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>

        <a href={`#product/${product.id}`} className="group/title">
          <h3 className="font-serif text-lg leading-snug text-[#1f3d2b] group-hover/title:text-[#4e604b] transition-colors">
            {product.name}
          </h3>
        </a>

        <p className="mt-1.5 text-sm text-[#5c635c] leading-relaxed flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-1 flex items-center justify-between">
          <span className="text-base font-semibold text-[#1f3d2b]">
            ₹{product.price}
          </span>
          <span className="text-xs text-[#6d736c]">{product.type}</span>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product.id, 1)}
          className="btn-outline w-full mt-3 py-2.5 text-xs tracking-[0.06em] uppercase"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
