import { ArrowRight } from 'lucide-react';
import { SmallLeafIcon } from '../components/Icons';

export function NotFoundPage() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-28 text-center">
      <span className="eyebrow">
        <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
        Page Not Found
      </span>
      <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-[#1f3d2b]">
        This path seems quiet
      </h1>
      <p className="mt-4 text-sm sm:text-base text-[#5c635c] leading-relaxed">
        The page you’re looking for isn’t available. Explore our Ayurvedic
        haircare essentials or return home to begin your ritual.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <a href="#home" className="btn-forest px-7 py-3">
          <span>Return Home</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <a href="#shop" className="btn-outline px-7 py-3">
          Browse Shop
        </a>
      </div>
    </section>
  );
}
