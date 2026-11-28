import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass } from 'lucide-react';
import { CLUBS_AND_NATIONS, ClubOrNation } from '../data/footballData';

interface ClubsAndNationsProps {
  onVisitStadium: (stadiumId: 'bernabeu' | 'campnou' | 'stadefrance') => void;
}

export const ClubsAndNations: React.FC<ClubsAndNationsProps> = ({ onVisitStadium }) => {
  const [selectedId, setSelectedId] = useState<ClubOrNation['id']>('barcelona');
  const active = CLUBS_AND_NATIONS.find((c) => c.id === selectedId) ?? CLUBS_AND_NATIONS[0];

  const mappedStadiumId: 'bernabeu' | 'campnou' | 'stadefrance' =
    active.id === 'barcelona'
      ? 'campnou'
      : active.id === 'france'
      ? 'stadefrance'
      : 'bernabeu';

  return (
    <section id="klublar-va-jamoalar" className="py-16 lg:py-24 bg-[#FBF9F5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#78350F] font-medium mb-2">
              Arxiv Katalogi
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-950 tracking-tight">
              Buyuk Klublar va Terma Jamoalar
            </h2>
          </div>

          {/* Interactive Filter / Entity Tabs */}
          <div
            role="tablist"
            aria-label="Klub va terma jamoalar"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBE6DF] rounded-lg"
          >
            {CLUBS_AND_NATIONS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-sm'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            {/* Left Media & Accession Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-stone-200 bg-[#F7F4EE] overflow-hidden">
              <div>
                <div className="aspect-[16/10] bg-stone-900 overflow-hidden relative">
                  <img
                    src={active.image}
                    alt={active.imageCaption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-[#FBF9F5]">
                    <p className="text-[11px] uppercase tracking-widest text-stone-300">
                      {active.category} · {active.cityOrCountry}
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                      {active.officialName}
                    </p>
                  </div>
                </div>

                {/* Color Palette Swatches */}
                <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-stone-500">
                    Anʼanaviy Ranglar
                  </span>
                  <div className="flex items-center gap-2">
                    {active.colors.map((hex) => (
                      <span
                        key={hex}
                        className="w-5 h-5 rounded-sm border border-stone-300"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>

                {/* Definition List Accession Grid */}
                <dl className="divide-y divide-stone-200 px-6 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Tashkil topgan</dt>
                    <dd className="font-medium text-stone-900 text-right tabular-nums">{active.founded}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Stadion</dt>
                    <dd className="font-medium text-stone-900 text-right">{active.stadium}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Sigʻimi</dt>
                    <dd className="font-medium text-stone-900 text-right tabular-nums">{active.capacity}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Laqabi</dt>
                    <dd className="font-medium text-stone-900 text-right">{active.nickname}</dd>
                  </div>
                </dl>
              </div>

              <div className="p-6 pt-4 border-t border-stone-200 bg-[#EBE6DF]/50">
                <button
                  type="button"
                  onClick={() => onVisitStadium(mappedStadiumId)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#FBF9F5] bg-[#1E3A8A] rounded-lg hover:bg-[#172D6B] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>{active.stadium} — 3D Virtual Sayohat</span>
                </button>
              </div>
            </div>

            {/* Right Editorial Overview & Trophy Ledger */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-3">
                  <span>{active.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{active.anthemOrMotto}</span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-stone-950 mb-4">
                  {active.name} Tarixi va Ahamiyati
                </h3>

                <p className="font-[family-name:var(--font-serif)] text-lg text-stone-800 leading-relaxed mb-5">
                  {active.summary}
                </p>

                <div className="font-[family-name:var(--font-serif)] text-[15.5px] text-stone-700 leading-[1.8] space-y-4 mb-8 max-w-prose">
                  {active.storyParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* 4 Key Figures */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-stone-200 mb-8">
                  {active.highlights.map((h) => (
                    <div key={h.label}>
                      <p className="text-xs text-stone-500 mb-1">{h.label}</p>
                      <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-stone-950 tabular-nums">
                        {h.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trophy Cabinet Ledger */}
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-500 mb-3">
                  Asosiy Sovrinlar Reestri
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                  {active.trophies.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center justify-between py-2 border-b border-stone-200 text-sm"
                    >
                      <span className="text-stone-700">{t.name}</span>
                      <span className="font-[family-name:var(--font-mono)] font-semibold text-stone-950 tabular-nums">
                        {t.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
