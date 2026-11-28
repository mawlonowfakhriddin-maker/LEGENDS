import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';
import { UPLOADED_ASSETS } from '../data/footballData';

interface HeroSectionProps {
  onStartBook: () => void;
  onStartVirtualTour: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartBook,
  onStartVirtualTour,
}) => {
  return (
    <section id="top" className="relative pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial split with matched height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial title column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-stone-500 font-medium mb-4">
                I Jild · Futbol Solnomasi · 1863 – 2026
              </p>

              <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.05] font-semibold text-stone-950 tracking-tight mb-6">
                Jahon Futbol Tarixi va Afsonaviy Stadionlarga Virtual Sayohat
              </h1>

              <p className="font-[family-name:var(--font-serif)] text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl mb-8">
                XIX asrning ilk qoidalaridan tortib «FC Barcelona» va «Real Madrid»ning asrlik
                raqobati, Ispaniya hamda Fransiya terma jamoalarining shonli yoʻli, Messi, Ronaldo,
                Lamine Yamal va Mbappé davrigacha — barchasi jonli kitob sahifalarida va
                «Santyago Bernabeu»ning 3D virtual olamida.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartVirtualTour}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FBF9F5] bg-[#1E3A8A] rounded-lg hover:bg-[#172D6B] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>3D Stadion Sayohatini Boshlash</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onStartBook}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-stone-900 bg-[#EBE6DF] hover:bg-[#E1DAD0] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#78350F]" />
                  <span>Tarix Kitobini Ochish</span>
                </button>
              </div>
            </div>

            {/* Clean unboxed editorial metadata strip */}
            <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-500">
              <span>5 Bobli Tarixiy Kitob</span>
              <span aria-hidden="true">·</span>
              <span>3 ta 3D Virtual Stadion</span>
              <span aria-hidden="true">·</span>
              <span>Barselona, Real Madrid, Ispaniya va Fransiya</span>
            </div>
          </motion.div>

          {/* Right visual folio showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-xl overflow-hidden border border-stone-200 bg-[#EBE6DF] flex flex-col">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] bg-stone-900 overflow-hidden">
                <img
                  src={UPLOADED_ASSETS.legendsCollage}
                  alt="Lionel Messi, Cristiano Ronaldo, Lamine Yamal va Kylian Mbappé portret kolleksiyasi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 text-[#FBF9F5]">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-stone-300 mb-1">
                    Muqova Tasviri · №19 va №9 Merosi
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug">
                    Messidan Yamalgacha, Ronaldodan Mbappégacha
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 bg-[#F7F4EE] border-t border-stone-200 flex items-center justify-between text-xs text-stone-600">
                <span>Arxiv Eksponati № 2026.01</span>
                <span className="font-[family-name:var(--font-mono)] tabular-nums text-stone-500">
                  1899 — 2026
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-column summary strip below hero split */}
        <div className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">Santyago Bernabeu</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-stone-900 tabular-nums">
              85 000 oʻrin
            </p>
            <p className="text-xs text-stone-600 mt-1">1947-yildan beri Real Madrid qalʼasi</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">FC Barcelona</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-stone-900 tabular-nums">
              $5.6 mlrd qiymat
            </p>
            <p className="text-xs text-stone-600 mt-1">1899-yil Joan Gamper asos solgan</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">Real Madrid FC</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-stone-900 tabular-nums">
              €831.4 mln daromad
            </p>
            <p className="text-xs text-stone-600 mt-1">2024-yil dunyoning №1 klubi</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">Messi &amp; Ronaldo</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-stone-900 tabular-nums">
              13× Oltin toʻp
            </p>
            <p className="text-xs text-stone-600 mt-1">8× Messi va 5× Cristiano Ronaldo</p>
          </div>
        </div>
      </div>
    </section>
  );
};
