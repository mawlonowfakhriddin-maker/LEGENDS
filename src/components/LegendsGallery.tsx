import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LEGEND_PLAYERS, LegendPlayer, UPLOADED_ASSETS } from '../data/footballData';

export const LegendsGallery: React.FC = () => {
  const [activeId, setActiveId] = useState<LegendPlayer['id']>('messi');
  const active = LEGEND_PLAYERS.find((p) => p.id === activeId) ?? LEGEND_PLAYERS[0];

  return (
    <section id="afsonalar" className="py-16 lg:py-24 bg-[#F7F4EE] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#78350F] font-medium mb-2">
              Yulduzlar Galereyasi
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-950 tracking-tight">
              Afsonalar va Yangi Avlod Daholari
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Futbolchilar"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBE6DF] rounded-lg"
          >
            {LEGEND_PLAYERS.map((player) => {
              const isSelected = player.id === activeId;
              return (
                <button
                  key={player.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(player.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-sm'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {player.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Uploaded 4-Quadrant Poster with interactive quadrant indicator */}
          <div className="lg:col-span-5 rounded-xl border border-stone-200 bg-[#FBF9F5] overflow-hidden flex flex-col">
            <div className="relative flex-1 min-h-[380px] bg-stone-950 overflow-hidden">
              <img
                src={UPLOADED_ASSETS.legendsCollage}
                alt="Messi 19, Cristiano Ronaldo 9, Lamine Yamal 19 va Kylian Mbappé 9"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle Quadrant Selector Overlay Buttons (No cluttered pills, clean editorial border focus) */}
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                {(
                  [
                    { id: 'messi', label: 'Messi №19' },
                    { id: 'ronaldo', label: 'Ronaldo №9' },
                    { id: 'yamal', label: 'Lamine Yamal №19' },
                    { id: 'mbappe', label: 'Mbappé №9' },
                  ] as const
                ).map((q) => {
                  const isCurrent = activeId === q.id;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setActiveId(q.id)}
                      aria-label={`${q.label} maʼlumotini koʻrish`}
                      className={`relative transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                        isCurrent
                          ? 'ring-2 ring-inset ring-white/90 bg-transparent'
                          : 'bg-black/45 hover:bg-black/20'
                      }`}
                    >
                      <span className="sr-only">{q.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="px-5 py-3.5 border-t border-stone-200 flex items-center justify-between text-xs text-stone-600">
              <span>Tanlash uchun futbolchi portretiga bosing</span>
              <span className="font-[family-name:var(--font-mono)] tabular-nums">№19 · №9</span>
            </div>
          </div>

          {/* Right: Detailed Player Monograph */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FBF9F5] rounded-xl border border-stone-200 p-6 sm:p-8 lg:p-10 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-stone-200">
                    <div>
                      <p className="text-xs text-stone-500 mb-1">
                        {active.eraLabel} · {active.nationality} · {active.birthDate}
                      </p>
                      <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-stone-950">
                        {active.fullName}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#1E3A8A] tabular-nums">
                        {active.headlineStat}
                      </p>
                      <p className="text-xs text-stone-500">{active.headlineLabel}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-stone-600 mb-5">
                    <span>Klub: <strong className="text-stone-900">{active.currentClub}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>Amplua: <strong className="text-stone-900">{active.position}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>Raqam: <strong className="font-[family-name:var(--font-mono)] text-stone-900">№{active.jerseyNumber}</strong></span>
                  </div>

                  <p className="font-[family-name:var(--font-serif)] text-base text-stone-800 leading-[1.78] mb-7">
                    {active.bio}
                  </p>

                  <div className="mb-7">
                    <p className="text-xs uppercase tracking-widest text-stone-500 mb-3">
                      Tarixiy Yutuqlar va Rekordlar
                    </p>
                    <ul className="space-y-2.5 text-sm text-stone-700">
                      {active.milestones.map((m, idx) => (
                        <li
                          key={idx}
                          className="flex items-baseline gap-3 pb-2 border-b border-stone-200/70 last:border-b-0"
                        >
                          <span className="font-[family-name:var(--font-mono)] text-xs text-[#78350F] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-stone-200">
                  {active.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-xs text-stone-500 mb-1">{m.label}</p>
                      <p className="font-[family-name:var(--font-mono)] text-lg font-semibold text-stone-950 tabular-nums">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
