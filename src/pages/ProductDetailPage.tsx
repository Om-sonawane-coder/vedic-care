import { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Heart,
  Minus,
  Plus,
} from 'lucide-react';
import { PRODUCTS } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { SmallLeafIcon, StarRating } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  productId: number;
}

export function ProductDetailPage({ productId }: ProductDetailPageProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];

  const [quantity, setQuantity] = useState(1);
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('ingredients');

  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const thumbs = [
    { label: 'Front', scale: 'scale-100 object-center' },
    { label: 'Detail', scale: 'scale-125 object-center' },
    { label: 'Texture', scale: 'scale-110 object-bottom' },
  ];

  const accordions = [
    {
      id: 'ingredients',
      title: 'Key ingredients',
      content: (
        <ul className="space-y-2 list-disc list-inside text-sm text-[#4f544f]">
          {product.keyIngredients.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'benefits',
      title: 'Product benefits',
      content: (
        <ul className="space-y-2 list-disc list-inside text-sm text-[#4f544f]">
          {product.benefits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'howToUse',
      title: 'How to use',
      content: (
        <p className="text-sm text-[#4f544f] leading-relaxed">
          {product.howToUse}
        </p>
      ),
    },
    {
      id: 'fullList',
      title: 'Ingredient list',
      content: (
        <p className="text-xs text-[#5c635c] leading-relaxed">
          {product.ingredientList}
        </p>
      ),
    },
  ];

  const handleBuyNow = () => {
    addToCart(product.id, quantity);
    window.location.hash = '#cart';
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8">
        <a
          href="#shop"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase text-[#4e604b] hover:text-[#1f3d2b] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shop</span>
        </a>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Gallery */}
          <div>
            <div className="aspect-square overflow-hidden bg-[#f8f5ee] border border-[#e3dccf] relative">
              <img
                src={product.image}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-500 ${thumbs[selectedThumb].scale}`}
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#fcfaf6] text-[#1f3d2b] text-[10px] font-medium tracking-[0.14em] uppercase px-3 py-1 border border-[#dfd8ca]">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 mt-3">
              {thumbs.map((thumb, idx) => (
                <button
                  key={thumb.label}
                  type="button"
                  onClick={() => setSelectedThumb(idx)}
                  aria-label={`View ${thumb.label}`}
                  className={`aspect-square overflow-hidden bg-[#f8f5ee] border transition-colors ${
                    selectedThumb === idx
                      ? 'border-[#1f3d2b]'
                      : 'border-[#e3dccf] hover:border-[#c6a66a]'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={`${product.name} — ${thumb.label}`}
                    className={`w-full h-full object-cover ${thumb.scale}`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <span className="eyebrow">
              <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
              {product.collection}
            </span>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#1f3d2b]">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-4">
              <StarRating rating={product.rating} count={product.reviewCount} />
              <span className="text-xs text-[#6d736c]">· {product.volume}</span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-2xl font-semibold text-[#1f3d2b]">
                ₹{product.price}
              </span>
              <span className="text-[11px] font-medium tracking-[0.1em] uppercase bg-[#eef1ea] text-[#1f3d2b] border border-[#cfd6c7] px-2.5 py-0.5">
                In stock
              </span>
            </div>

            <p className="mt-5 text-sm sm:text-base text-[#4f544f] leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Quantity & Actions */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#d6cfc0] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-[#1f3d2b] hover:bg-[#f8f5ee]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium text-[#1f3d2b]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3 text-[#1f3d2b] hover:bg-[#f8f5ee]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="p-3 border border-[#d6cfc0] bg-white text-[#1f3d2b] hover:border-[#1f3d2b] transition-colors"
                >
                  <Heart
                    className="w-4 h-4"
                    fill={saved ? '#1f3d2b' : 'none'}
                    strokeWidth={1.6}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, quantity)}
                className="btn-forest w-full py-3.5 text-xs uppercase tracking-[0.1em]"
              >
                Add to Cart · ₹{product.price * quantity}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="btn-outline w-full py-3.5 text-xs uppercase tracking-[0.1em]"
              >
                Buy Now
              </button>
            </div>

            {/* Accordions */}
            <div className="mt-10 border-t border-[#dfd8ca] divide-y divide-[#dfd8ca]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : acc.id)
                      }
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between text-left text-sm font-medium text-[#1f3d2b]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pb-5">{acc.content}</div>}
                  </div>
                );
              })}
            </div>

            {/* Customer Reviews Summary */}
            <div className="mt-8 bg-[#f8f5ee] border border-[#e3dccf] p-6">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h2 className="font-serif text-lg text-[#1f3d2b]">
                    Customer reviews
                  </h2>
                  <p className="text-xs text-[#5c635c] mt-1">
                    Illustrative rating summary for this preview.
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-serif text-2xl text-[#1f3d2b]">
                    {product.rating.toFixed(1)}
                  </div>
                  <StarRating rating={product.rating} count={product.reviewCount} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#f8f5ee] border-t border-[#dfd8ca] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="eyebrow">
              <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
              Complete Your Ritual
            </span>
            <h2 className="mt-3 font-serif text-3xl text-[#1f3d2b]">
              You may also like
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
