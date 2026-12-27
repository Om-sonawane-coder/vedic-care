import { useEffect, useMemo, useState } from 'react';
import { Check, Heart, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';
import { useStore } from '../context/StoreContext';

export function Modals() {
  const {
    searchOpen,
    setSearchOpen,
    accountOpen,
    setAccountOpen,
    infoModal,
    setInfoModal,
    wishlist,
    toggleWishlist,
    addToCart,
    toast,
  } = useStore();

  const [query, setQuery] = useState('');

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setQuery('');
        setAccountOpen(false);
        setInfoModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen, setAccountOpen, setInfoModal]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.concerns.some((c) => c.toLowerCase().includes(q)) ||
        p.keyIngredients.some((i) => i.toLowerCase().includes(q))
    );
  }, [query]);

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  return (
    <>
      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#1f3d2b]/40 backdrop-blur-[2px] p-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search Vedic Care"
          onClick={closeSearch}
        >
          <div
            className="bg-[#fcfaf6] border border-[#dfd8ca] w-full max-w-2xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#dfd8ca]">
              <h2 className="font-serif text-xl text-[#1f3d2b]">
                Search Vedic Care
              </h2>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="p-1.5 text-[#5c635c] hover:text-[#1f3d2b]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="relative">
                <Search className="w-4 h-4 text-[#6d736c] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products or concerns"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#dfd8ca] text-sm text-[#292929] placeholder:text-[#868c84] focus:outline-none focus:border-[#1f3d2b]"
                />
              </div>

              <div className="mt-5 max-h-80 overflow-y-auto divide-y divide-[#efe6d7]">
                {filteredProducts.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#5c635c]">
                    No products matched “{query}”. Try searching for Hair Fall, Amla, or Serum.
                  </p>
                ) : (
                  filteredProducts.map((product) => (
                    <a
                      key={product.id}
                      href={`#product/${product.id}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery('');
                      }}
                      className="flex items-center gap-4 py-3.5 hover:bg-[#f8f5ee] px-2 -mx-2 transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-14 object-cover bg-[#f8f5ee] border border-[#e3dccf] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-base text-[#1f3d2b] truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#5c635c] truncate">
                          {product.shortDescription}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#1f3d2b] shrink-0">
                        ₹{product.price}
                      </span>
                    </a>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Account & Wishlist Modal */}
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f3d2b]/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Account and wishlist"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="bg-[#fcfaf6] border border-[#dfd8ca] w-full max-w-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#dfd8ca]">
              <h2 className="font-serif text-xl text-[#1f3d2b]">
                Your Wishlist
              </h2>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close wishlist"
                className="p-1.5 text-[#5c635c] hover:text-[#1f3d2b]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-xs text-[#5c635c] mb-5 bg-[#f8f5ee] border border-[#e3dccf] px-4 py-3">
                Preview mode: account sign-in is disabled, but your saved wishlist items are stored locally in this browser.
              </p>

              {wishlistedProducts.length === 0 ? (
                <div className="py-10 text-center">
                  <Heart className="w-7 h-7 text-[#a8b89b] mx-auto mb-3" strokeWidth={1.4} />
                  <p className="text-sm text-[#5c635c]">
                    You haven’t saved any rituals yet.
                  </p>
                  <a
                    href="#shop"
                    onClick={() => setAccountOpen(false)}
                    className="inline-block mt-4 text-sm text-[#1f3d2b] underline underline-offset-4 hover:text-[#4e604b]"
                  >
                    Explore the collection
                  </a>
                </div>
              ) : (
                <div className="divide-y divide-[#efe6d7] max-h-80 overflow-y-auto">
                  {wishlistedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 py-3.5"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 object-cover bg-[#f8f5ee] border border-[#e3dccf] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <a
                          href={`#product/${product.id}`}
                          onClick={() => setAccountOpen(false)}
                          className="font-serif text-base text-[#1f3d2b] hover:underline block truncate"
                        >
                          {product.name}
                        </a>
                        <p className="text-sm font-medium text-[#1f3d2b] mt-0.5">
                          ₹{product.price}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, 1)}
                          aria-label={`Add ${product.name} to bag`}
                          className="p-2 border border-[#1f3d2b] text-[#1f3d2b] hover:bg-[#1f3d2b] hover:text-[#f8f5ee] transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="p-2 text-[#6d736c] hover:text-[#1f3d2b]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Shipping / Privacy Info Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f3d2b]/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-[#fcfaf6] border border-[#dfd8ca] w-full max-w-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#dfd8ca]">
              <h2 className="font-serif text-xl text-[#1f3d2b]">
                {infoModal === 'shipping'
                  ? 'Shipping Information'
                  : 'Privacy Policy'}
              </h2>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Close modal"
                className="p-1.5 text-[#5c635c] hover:text-[#1f3d2b]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[#4f544f] leading-relaxed">
              {infoModal === 'shipping' ? (
                <>
                  <p>
                    We dispatch orders thoughtfully packed in recyclable cartons within 1–2 business days.
                  </p>
                  <p>
                    Standard delivery across India takes 3–6 business days. Complimentary shipping applies to orders of ₹999 and above.
                  </p>
                  <p className="text-xs text-[#6d736c] pt-2 border-t border-[#efe6d7]">
                    Storefront preview note: No real orders or shipments are processed on this site.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Vedic Care respects your privacy. This storefront preview does not transmit personal data, email addresses, or payment details to any external server.
                  </p>
                  <p>
                    Your shopping bag and wishlist preferences are stored locally in your browser via `localStorage` so you can explore the full experience seamlessly.
                  </p>
                </>
              )}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  className="btn-forest py-2.5 px-6 text-xs uppercase tracking-[0.08em]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1f3d2b] text-[#f8f5ee] px-5 py-3 text-sm shadow-md flex items-center gap-2.5 border border-[#c6a66a]/40"
        >
          <Check className="w-4 h-4 text-[#c6a66a] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
