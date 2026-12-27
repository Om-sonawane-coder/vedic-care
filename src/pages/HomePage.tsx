import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Droplets,
  Leaf,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react';
import {
  HAIR_CONCERNS,
  HairConcern,
  PRODUCTS,
  TESTIMONIALS,
} from '../data/storeData';
import { SmallLeafIcon, StarRating } from '../components/Icons';
import { TrustStrip } from '../components/TrustStrip';
import { ProductCard } from '../components/ProductCard';
import { IngredientGrid } from '../components/IngredientGrid';

function concernIcon(concern: HairConcern) {
  switch (concern) {
    case 'Hair Fall':
      return Leaf;
    case 'Dandruff':
      return Sparkles;
    case 'Dryness':
      return Droplets;
    case 'Frizz':
      return Wind;
    case 'Scalp Care':
      return ShieldCheck;
  }
}

export function HomePage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      {/* 1. Hero Section (50/50 split) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[650px] bg-[#f8f5ee]">
        {/* Left Panel */}
        <div className="flex items-center justify-center lg:justify-end px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
          <div className="w-full max-w-lg lg:mr-8">
            <span className="eyebrow">
              <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
              The Ayurvedic Hair Ritual
            </span>

            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] tracking-[-0.01em] text-[#1f3d2b]">
              Ancient Wisdom.
              <span className="block italic font-normal mt-1">
                Beautiful Hair.
              </span>
            </h1>

            <p className="mt-6 text-base text-[#4f544f] leading-relaxed max-w-md">
              Discover the power of nature with thoughtfully crafted Ayurvedic
              haircare rituals.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href="#shop" className="btn-forest px-7 py-3.5">
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
              </a>
              <a
                href="#story"
                className="text-sm font-medium text-[#1f3d2b] border-b border-[#1f3d2b] pb-1 hover:text-[#4e604b] hover:border-[#4e604b] transition-colors"
              >
                Explore Our Story
              </a>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="relative min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden bg-[#e5d8c5]">
          <img
            src="/images/hero.webp"
            alt="Vedic Care amber bottles of Bhringraj Hair Oil and Amla Hair Serum arranged on limestone with fresh amla fruits and white blossoms"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-6 right-6 bg-[#f8f5ee]/95 backdrop-blur-sm border border-[#dfd8ca] px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#1f3d2b]">
            01 / The Roots Collection
          </div>
        </div>
      </section>

      {/* 2. Trust / Value Strip */}
      <TrustStrip />

      {/* 3. Bestsellers Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="eyebrow">
            <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
            The Roots Collection
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1f3d2b]">
            Rituals, Loved by Many
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5c635c] leading-relaxed">
            Meet the bestselling essentials for a naturally beautiful hair ritual.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <a href="#shop" className="btn-outline px-8 py-3.5">
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
          </a>
        </div>
      </section>

      {/* 4. Shop by Hair Concern Band */}
      <section className="bg-[#eef1ea] border-y border-[#dbe2d4] py-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <span className="eyebrow">
            <SmallLeafIcon className="w-3.5 h-3.5 text-[#4e604b]" />
            Find Your Ritual
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1f3d2b]">
            Shop by Hair Concern
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4e594d] leading-relaxed max-w-lg mx-auto">
            A little intention goes a long way. Start with what your hair needs most.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {HAIR_CONCERNS.map((concern) => {
              const Icon = concernIcon(concern);
              return (
                <a
                  key={concern}
                  href={`#shop/${encodeURIComponent(concern)}`}
                  className="inline-flex items-center gap-2.5 bg-[#fcfaf6] border border-[#d4dacb] px-5 py-3 text-sm font-medium text-[#1f3d2b] hover:border-[#1f3d2b] hover:bg-[#1f3d2b] hover:text-[#f8f5ee] transition-colors rounded-[2px]"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                  <span>{concern}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. The Ingredient Edit */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="eyebrow">
            <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
            The Ingredient Edit
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1f3d2b]">
            From nature, with intention
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5c635c] leading-relaxed">
            Traditional botanicals, thoughtfully chosen for everyday hair care.
          </p>
        </div>

        <IngredientGrid />
      </section>

      {/* 6. Brand Story Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#e5d8c5]">
        <div className="min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] overflow-hidden">
          <img
            src="/images/story.webp"
            alt="Woman with long healthy dark hair in a sunlit garden wearing cream attire"
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex items-center px-6 sm:px-12 lg:px-20 py-16 lg:py-24 bg-[#efe6d7]">
          <div className="max-w-md">
            <span className="eyebrow">
              <SmallLeafIcon className="w-3.5 h-3.5 text-[#4e604b]" />
              Rooted in Ayurveda
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl leading-[1.2] text-[#1f3d2b]">
              A moment of care, passed down through generations.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#49453e] leading-relaxed">
              In Indian homes, hair care has long been a quiet ritual: warm oil,
              familiar botanicals, and time to slow down. We bring that tradition
              into the everyday with straightforward, thoughtfully formulated
              essentials.
            </p>
            <div className="mt-8">
              <a href="#story" className="btn-outline px-7 py-3">
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="eyebrow">
            <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
            Words From Our Community
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1f3d2b]">
            Good hair days, shared
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="bg-[#f8f5ee] border border-[#e3dccf] p-8 flex flex-col justify-between"
            >
              <div>
                <StarRating rating={item.rating} showNumeric={false} />
                <p className="mt-5 font-serif text-lg leading-relaxed text-[#1f3d2b]">
                  {item.quote}
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-[#e3dccf] text-xs uppercase tracking-[0.14em] text-[#5c635c]">
                {item.author} · {item.city}
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#6d736c]">
          Illustrative testimonials for this storefront preview.
        </p>
      </section>

      {/* 8. Newsletter Signup Band */}
      <section className="bg-[#eef1ea] border-t border-[#dbe2d4] py-20">
        <div className="max-w-xl mx-auto px-6 text-center">
          <span className="eyebrow">
            <SmallLeafIcon className="w-3.5 h-3.5 text-[#4e604b]" />
            Let’s Stay in Touch
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1f3d2b]">
            A note from Vedic Care
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4e594d] leading-relaxed">
            Seasonal rituals, ingredient stories and first looks at new arrivals.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              className="flex-1 bg-white border border-[#cfd6c7] px-4 py-3 text-sm text-[#292929] placeholder:text-[#7e857a] focus:outline-none focus:border-[#1f3d2b] rounded-[2px]"
            />
            <button
              type="submit"
              className="btn-forest px-7 py-3 whitespace-nowrap"
            >
              <span>Sign Up</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
            </button>
          </form>

          <p
            aria-live="polite"
            className="mt-3 text-xs text-[#5d665b]"
          >
            {subscribed
              ? 'Thank you for subscribing! This is a preview signup, so no emails will be sent.'
              : 'Preview signup only. No emails will be sent.'}
          </p>
        </div>
      </section>
    </div>
  );
}
