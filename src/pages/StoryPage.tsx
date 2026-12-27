import { ArrowRight } from 'lucide-react';
import { SmallLeafIcon } from '../components/Icons';
import { TrustStrip } from '../components/TrustStrip';

export function StoryPage() {
  return (
    <div>
      {/* Hero Band */}
      <section className="bg-[#f8f5ee] border-b border-[#dfd8ca] py-20 text-center px-6">
        <span className="eyebrow">
          <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
          Our Story
        </span>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-[#1f3d2b] leading-tight">
          Rooted in Nature. Crafted for You.
        </h1>
        <p className="mt-4 text-base text-[#5c635c] max-w-lg mx-auto">
          Ancient Indian wisdom, carried into the everyday.
        </p>
      </section>

      {/* Split Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#efe6d7]">
        <div className="min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] overflow-hidden">
          <img
            src="/images/story.webp"
            alt="Woman with long dark hair in a sunlit garden wearing cream attire"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex items-center px-6 sm:px-12 lg:px-20 py-16 lg:py-24">
          <div className="max-w-md space-y-5">
            <span className="eyebrow">
              <SmallLeafIcon className="w-3.5 h-3.5 text-[#4e604b]" />
              Rooted in Ayurveda
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.2] text-[#1f3d2b]">
              A moment of care, passed down through generations.
            </h2>
            <p className="text-sm sm:text-base text-[#49453e] leading-relaxed">
              In Indian homes, hair care has long been a quiet ritual: warm oil,
              familiar botanicals, and time to slow down. We bring that tradition
              into the everyday with straightforward, thoughtfully formulated
              essentials.
            </p>
            <p className="text-sm sm:text-base text-[#49453e] leading-relaxed">
              Rather than chasing fleeting trends, we focus on four dependable
              steps — oiling, gentle cleansing, deep conditioning, and featherlight
              finishing — designed to fit calmly into modern mornings and slow
              Sunday afternoons alike.
            </p>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Closing Section */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <span className="eyebrow">
          <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
          Our Philosophy
        </span>
        <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-[#1f3d2b]">
          From one generation to the next
        </h2>
        <p className="mt-5 text-sm sm:text-base text-[#5c635c] leading-relaxed">
          Every bottle in The Roots Collection celebrates ingredients our
          grandmothers trusted — amla, bhringraj, brahmi, hibiscus, and pure
          coconut oil — refined into balanced textures that feel effortless to
          use and rinse.
        </p>
        <div className="mt-9">
          <a href="#shop" className="btn-forest px-8 py-3.5">
            <span>Shop Our Collection</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
          </a>
        </div>
      </section>
    </div>
  );
}
