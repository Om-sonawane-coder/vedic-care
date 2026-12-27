import { useState } from 'react';
import { Menu, Search, ShoppingBag, Sparkles, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandLeafIcon } from './Icons';

interface HeaderProps {
  currentRoute: string;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home', match: 'home' },
  { label: 'Shop', href: '#shop', match: 'shop' },
  { label: 'Our Story', href: '#story', match: 'story' },
  { label: 'Ingredients', href: '#ingredients', match: 'ingredients' },
  { label: 'Hair Quiz', href: '#quiz', match: 'quiz' },
  { label: 'Contact', href: '#contact', match: 'contact' },
];

export function Header({ currentRoute }: HeaderProps) {
  const { cartCount, wishlist, setSearchOpen, setAccountOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (match: string) => {
    if (match === 'home') return currentRoute === 'home' || currentRoute === '';
    if (match === 'shop') return currentRoute === 'shop' || currentRoute === 'product';
    return currentRoute === match;
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Top Announcement Bar */}
      <div className="bg-[#1f3d2b] text-[#f8f5ee] text-center py-2 px-4 text-xs tracking-[0.06em]">
        <p className="inline-flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#c6a66a]" strokeWidth={1.6} />
          <span>Discover the Power of Ayurveda</span>
        </p>
      </div>

      {/* Main Header */}
      <header className="bg-[#fcfaf6]/95 backdrop-blur-sm border-b border-[#dfd8ca]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="p-2 -ml-2 text-[#1f3d2b] hover:bg-[#efe6d7]/60 rounded-sm transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.6} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              )}
            </button>
          </div>

          {/* Left: Brand Logo */}
          <a
            href="#home"
            className="flex flex-col items-center justify-center text-[#1f3d2b] group shrink-0"
            aria-label="Vedic Care Home"
          >
            <BrandLeafIcon className="w-6 h-6 text-[#1f3d2b] transition-transform duration-200 group-hover:scale-105" />
            <span className="font-serif text-[13px] tracking-[0.22em] uppercase mt-0.5 leading-none">
              Vedic Care
            </span>
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.match);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[13px] tracking-[0.03em] transition-colors ${
                    active
                      ? 'text-[#1f3d2b] font-medium'
                      : 'text-[#4f544f] hover:text-[#1f3d2b]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#c6a66a] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 text-[#1f3d2b] hover:bg-[#efe6d7]/60 rounded-sm transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Account and wishlist"
              className="relative p-2 text-[#1f3d2b] hover:bg-[#efe6d7]/60 rounded-sm transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#c6a66a]" />
              )}
            </button>

            <a
              href="#cart"
              aria-label={`Shopping bag with ${cartCount} items`}
              className="relative p-2 text-[#1f3d2b] hover:bg-[#efe6d7]/60 rounded-sm transition-colors inline-flex items-center"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1f3d2b] text-[#f8f5ee] text-[10px] font-medium inline-flex items-center justify-center leading-none">
                {cartCount}
              </span>
            </a>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#dfd8ca] bg-[#fcfaf6] px-6 py-4 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.match);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2.5 text-sm border-b border-[#efe6d7] last:border-b-0 transition-colors ${
                    active
                      ? 'text-[#1f3d2b] font-medium'
                      : 'text-[#4f544f] hover:text-[#1f3d2b]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </div>
  );
}
