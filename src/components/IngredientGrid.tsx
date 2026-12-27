import { INGREDIENTS } from '../data/storeData';
import { IngredientIcon } from './Icons';

export function IngredientGrid({ showOrigin = false }: { showOrigin?: boolean }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {INGREDIENTS.map((item) => (
        <article
          key={item.id}
          className="bg-[#f8f5ee] border border-[#e3dccf] p-6 flex flex-col transition-colors hover:border-[#c6a66a]"
        >
          <div className="w-10 h-10 bg-[#fcfaf6] border border-[#dfd8ca] flex items-center justify-center mb-5">
            <IngredientIcon icon={item.icon} />
          </div>
          <h3 className="font-serif text-lg text-[#1f3d2b] leading-snug">
            {item.name}
          </h3>
          <p className="text-xs italic text-[#4e604b] mt-0.5">{item.subtitle}</p>
          <p className="text-sm text-[#5c635c] leading-relaxed mt-3 flex-1">
            {item.description}
          </p>
          {showOrigin && (
            <p className="mt-4 pt-3 border-t border-[#e3dccf] text-[11px] uppercase tracking-[0.12em] text-[#6d736c]">
              {item.origin}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
