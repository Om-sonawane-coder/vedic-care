import { ArrowRight } from 'lucide-react';
import { SmallLeafIcon } from '../components/Icons';
import { IngredientGrid } from '../components/IngredientGrid';

export function IngredientsPage() {
  return (
    <div>
      {/* Hero Band */}
      <section className="bg-[#f8f5ee] border-b border-[#dfd8ca] py-20 text-center px-6">
        <span className="eyebrow">
          <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
          Botanical Index
        </span>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-[#1f3d2b]">
          Nature’s most treasured ingredients
        </h1>
        <p className="mt-4 text-base text-[#5c635c] max-w-lg mx-auto">
          Get to know the botanicals behind the ritual.
        </p>
      </section>

      {/* Ingredient Edit Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <IngredientGrid showOrigin />

        <div className="mt-16 bg-[#eef1ea] border border-[#dbe2d4] p-10 text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1f3d2b]">
            Explore these botanicals in practice
          </h2>
          <p className="mt-3 text-sm text-[#4e594d] max-w-md mx-auto">
            Every formula in The Roots Collection pairs familiar Indian herbs with
            gentle, modern textures.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a href="#shop" className="btn-forest px-7 py-3">
              <span>Shop the Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#quiz" className="btn-outline px-7 py-3">
              Take the Hair Quiz
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
