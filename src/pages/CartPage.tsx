import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SmallLeafIcon } from '../components/Icons';

const FREE_SHIPPING_THRESHOLD = 999;
const PROMO_CODE = 'AYURVEDA10';

export function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    getProduct,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);

  const discount = promoApplied ? Math.round(cartSubtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, cartSubtotal - discount);
  const shipping =
    discountedSubtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : 79;
  const total = discountedSubtotal + shipping;
  const shippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === PROMO_CODE) {
      setPromoApplied(true);
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError(`Try code "${PROMO_CODE}" for 10% off this preview order.`);
    }
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    setPromoApplied(false);
    setPromoError(null);
    clearCart();
  };

  return (
    <div>
      {/* Header Band */}
      <section className="bg-[#f8f5ee] border-b border-[#dfd8ca] py-16 text-center px-6">
        <span className="eyebrow">
          <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
          Your Ritual
        </span>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#1f3d2b]">
          Your shopping bag
        </h1>
        <p className="mt-3 text-sm text-[#5c635c]">
          {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        {checkedOut ? (
          <div className="bg-[#eef1ea] border border-[#cfd6c7] p-12 text-center">
            <CheckCircle2
              className="w-10 h-10 text-[#1f3d2b] mx-auto mb-4"
              strokeWidth={1.5}
            />
            <h2 className="font-serif text-3xl text-[#1f3d2b]">
              Thank you for exploring Vedic Care
            </h2>
            <p className="mt-3 text-sm text-[#4e594d] max-w-md mx-auto">
              This is a storefront preview — no payment was charged and no order
              was placed.
            </p>
            <a href="#shop" className="btn-forest mt-8 px-8 py-3 inline-flex">
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ) : cart.length === 0 ? (
          <div className="py-16 text-center bg-[#f8f5ee] border border-[#e3dccf] px-6">
            <ShoppingBag
              className="w-9 h-9 text-[#a8b89b] mx-auto mb-4"
              strokeWidth={1.4}
            />
            <p className="font-serif text-2xl text-[#1f3d2b]">
              Your bag is empty. Find something for your next wash day.
            </p>
            <a
              href="#shop"
              className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-[#1f3d2b] border-b border-[#1f3d2b] pb-1 hover:text-[#4e604b] hover:border-[#4e604b] transition-colors"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-7 divide-y divide-[#dfd8ca] border-y border-[#dfd8ca]">
              {cart.map((item) => {
                const product = getProduct(item.productId);
                if (!product) return null;
                return (
                  <div
                    key={item.productId}
                    className="py-6 flex items-start gap-5"
                  >
                    <a
                      href={`#product/${product.id}`}
                      className="w-24 h-24 bg-[#f8f5ee] border border-[#e3dccf] shrink-0 overflow-hidden"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </a>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <a
                            href={`#product/${product.id}`}
                            className="font-serif text-lg text-[#1f3d2b] hover:underline"
                          >
                            {product.name}
                          </a>
                          <p className="text-xs text-[#6d736c] mt-0.5">
                            {product.volume}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#1f3d2b]">
                          ₹{product.price * item.quantity}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#d6cfc0] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="p-2 text-[#1f3d2b] hover:bg-[#f8f5ee]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium text-[#1f3d2b]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${product.name}`}
                            className="p-2 text-[#1f3d2b] hover:bg-[#f8f5ee]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#6d736c] hover:text-[#1f3d2b]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-5">
              <div className="bg-[#f8f5ee] border border-[#e3dccf] p-7">
                <h2 className="font-serif text-xl text-[#1f3d2b] mb-5">
                  Order Summary
                </h2>

                {/* Free shipping progress bar */}
                <div className="mb-6 pb-5 border-b border-[#e3dccf]">
                  <p className="text-xs text-[#4e604b] mb-2">
                    {remainingForFreeShipping === 0
                      ? 'You have unlocked complimentary shipping!'
                      : `Add ₹${remainingForFreeShipping} more for complimentary shipping.`}
                  </p>
                  <div
                    className="w-full h-1.5 bg-[#e5dfd2] overflow-hidden"
                    role="progressbar"
                    aria-valuenow={shippingProgress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Complimentary shipping progress"
                  >
                    <div
                      className="h-full bg-[#1f3d2b] transition-all duration-300"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-6 pb-5 border-b border-[#e3dccf]">
                  {promoApplied ? (
                    <div className="flex items-center justify-between bg-[#eef1ea] border border-[#cfd6c7] px-3 py-2 text-xs text-[#1f3d2b]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Tag className="w-3.5 h-3.5" />
                        {PROMO_CODE} applied (10% off)
                      </span>
                      <button
                        type="button"
                        onClick={() => setPromoApplied(false)}
                        aria-label="Remove promo code"
                        className="p-0.5 hover:text-[#4e604b]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            setPromoError(null);
                          }}
                          placeholder="Promo code (e.g. AYURVEDA10)"
                          aria-label="Promo code"
                          className="flex-1 min-w-0 bg-white border border-[#dfd8ca] px-3 py-2 text-xs text-[#292929] placeholder:text-[#868c84] focus:outline-none focus:border-[#1f3d2b]"
                        />
                        <button
                          type="submit"
                          className="btn-outline px-4 py-2 text-xs uppercase tracking-[0.06em]"
                        >
                          Apply
                        </button>
                      </div>
                      {promoError && (
                        <p className="text-[11px] text-[#7c3f2c]">{promoError}</p>
                      )}
                    </form>
                  )}
                </div>

                <div className="space-y-3 text-sm text-[#4f544f]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{cartSubtotal}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[#1f3d2b]">
                      <span>Discount ({PROMO_CODE})</span>
                      <span>−₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? 'Complimentary' : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#dfd8ca] flex justify-between text-base font-semibold text-[#1f3d2b]">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-forest w-full mt-6 py-3.5 text-xs uppercase tracking-[0.1em]"
                >
                  Proceed to Preview Checkout
                </button>
                <p className="mt-3 text-center text-[11px] text-[#6d736c]">
                  Storefront preview only — no real payment required.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
