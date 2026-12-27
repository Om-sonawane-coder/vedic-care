import { useStore } from '../context/StoreContext';
import { BrandLeafIcon } from './Icons';

export function Footer() {
  const { setInfoModal } = useStore();

  return (
    <footer className="bg-[#1f3d2b] text-[#f8f5ee]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <a href="#home" className="inline-flex flex-col items-start gap-1 text-[#f8f5ee]">
              <div className="flex items-center gap-2">
                <BrandLeafIcon className="w-6 h-6 text-[#c6a66a]" />
                <span className="font-serif text-base tracking-[0.2em] uppercase">
                  Vedic Care
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm text-[#d4d9d0] leading-relaxed max-w-xs">
              Rooted in Nature. Crafted for You.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#c6a66a] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#e8ebe4]">
              <li>
                <a href="#shop" className="hover:text-[#c6a66a] transition-colors">
                  Shop
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#c6a66a] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#ingredients" className="hover:text-[#c6a66a] transition-colors">
                  Ingredients
                </a>
              </li>
              <li>
                <a href="#quiz" className="hover:text-[#c6a66a] transition-colors">
                  Hair Quiz
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#c6a66a] mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#e8ebe4]">
              <li>
                <a href="#contact" className="hover:text-[#c6a66a] transition-colors">
                  Contact &amp; FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('shipping')}
                  className="hover:text-[#c6a66a] transition-colors text-left"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('privacy')}
                  className="hover:text-[#c6a66a] transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#c6a66a] mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-2.5 text-sm text-[#e8ebe4]">
              <li>
                <a
                  href="mailto:care@vediccare.example"
                  className="hover:text-[#c6a66a] transition-colors"
                >
                  care@vediccare.example
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#c6a66a] transition-colors">
                  Social &amp; Phone
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#f8f5ee]/15 text-xs text-[#c7cec2]">
          © 2026 VEDIC CARE · Storefront preview
        </div>
      </div>
    </footer>
  );
}
