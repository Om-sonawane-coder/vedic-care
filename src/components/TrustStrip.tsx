import { FlaskConical, Heart, Leaf, ShieldCheck } from 'lucide-react';

const ITEMS = [
  { icon: Leaf, label: 'Ayurvedic Ingredients' },
  { icon: Heart, label: 'Cruelty-Free' },
  { icon: FlaskConical, label: 'Thoughtfully Formulated' },
  { icon: ShieldCheck, label: 'Quality Focused' },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Our commitments"
      className="bg-[#f8f5ee] border-y border-[#dfd8ca]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#dfd8ca]">
          {ITEMS.map(({ icon: Icon, label }, idx) => (
            <div
              key={label}
              className={`py-6 px-4 flex items-center justify-center gap-3 text-center ${
                idx % 2 === 1 ? 'border-l border-[#dfd8ca] lg:border-l-0' : ''
              }`}
            >
              <Icon className="w-4 h-4 text-[#4e604b] shrink-0" strokeWidth={1.5} />
              <span className="text-xs sm:text-[13px] tracking-[0.02em] text-[#292929] font-medium">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
