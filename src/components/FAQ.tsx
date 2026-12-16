import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 border-t border-white/10"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 lg:mb-14">
          <p className="text-xs font-semibold text-[#F5B800] tracking-wide mb-2">
            Questions fréquentes
          </p>
          <h2
            id="faq-heading"
            className="font-display text-4xl sm:text-5xl font-extrabold text-[#F5F3EE] leading-none"
          >
            Tout savoir avant de commander
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#F5F3EE] group-hover:text-[#F5B800] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#F5B800] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6 pr-10 text-sm sm:text-base text-[#B8B3A8] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
