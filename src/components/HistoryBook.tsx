import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { BOOK_CHAPTERS } from '../data/footballData';

export const HistoryBook: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const chapter = BOOK_CHAPTERS[activeIndex];

  const goToChapter = (newIdx: number) => {
    if (newIdx === activeIndex || newIdx < 0 || newIdx >= BOOK_CHAPTERS.length) return;
    setDirection(newIdx > activeIndex ? 1 : -1);
    setActiveIndex(newIdx);
  };

  return (
    <section id="tarix-kitobi" className="py-16 lg:py-24 bg-[#F7F4EE] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#78350F] font-medium mb-2">
              Interaktiv Tarixiy Kitob
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-950 tracking-tight">
              Futbol Solnomasi: Sahifama-Sahifa
            </h2>
          </div>

          {/* Chapter Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Kitob boblari"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBE6DF] rounded-lg"
          >
            {BOOK_CHAPTERS.map((ch, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goToChapter(idx)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-sm'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {ch.romanNumeral}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Open Book Spread */}
        <div className="relative rounded-2xl border border-stone-300/80 bg-[#EBE6DF] p-2 sm:p-4 shadow-sm">
          {/* Thin top reading depth progress bar */}
          <div className="h-1 w-full bg-stone-200 rounded-full overflow-hidden mb-3">
            <motion.div
              className="h-full bg-[#1E3A8A]"
              initial={false}
              animate={{ width: `${((activeIndex + 1) / BOOK_CHAPTERS.length) * 100}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="relative overflow-hidden rounded-xl border border-stone-200 bg-[#FBF9F5] book-page-surface">
            {/* Subtle center book spine shadow on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 book-spine-shadow z-10"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={chapter.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Book Page: Chapter Header + Long-form Narrative */}
                <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-stone-200/80 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-stone-500 pb-4 mb-6 border-b border-stone-200">
                      <span className="uppercase tracking-[0.18em] font-medium">
                        {chapter.chapterNumber}. {chapter.romanNumeral}
                      </span>
                      <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] tabular-nums">
                        <span>{chapter.era}</span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.readingTime}</span>
                      </div>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-stone-950 leading-tight mb-3">
                      {chapter.title}
                    </h3>
                    <p className="text-sm font-medium text-[#78350F] mb-6">
                      {chapter.subtitle}
                    </p>

                    <div className="font-[family-name:var(--font-serif)] text-[15.5px] sm:text-base text-stone-800 leading-[1.8] space-y-5 max-w-prose">
                      <p className="first-letter:font-[family-name:var(--font-display)] first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#1E3A8A]">
                        {chapter.leadParagraph}
                      </p>
                      {chapter.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>

                  {/* Left Page Footer Number */}
                  <div className="mt-8 pt-4 border-t border-stone-200/70 flex items-center justify-between text-xs text-stone-400 font-[family-name:var(--font-mono)] tabular-nums">
                    <span>FUTBOL ATLASI · I JILD</span>
                    <span>{activeIndex * 2 + 1}-bet</span>
                  </div>
                </div>

                {/* Right Book Page: Figure, Pull Quote, Margin Note & Timeline */}
                <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#FBF9F5]/60">
                  <div className="space-y-7">
                    {/* Figure Presentation */}
                    {chapter.figureImage && (
                      <figure>
                        <div className="rounded-lg overflow-hidden border border-stone-200 bg-stone-100 aspect-[16/10]">
                          <img
                            src={chapter.figureImage}
                            alt={chapter.figureCaption ?? chapter.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        {chapter.figureCaption && (
                          <figcaption className="mt-2.5 text-xs font-[family-name:var(--font-serif)] italic text-stone-600">
                            {chapter.figureCaption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    {/* Editorial Pull Quote (no thick left border — subtle top/bottom hairlines) */}
                    <blockquote className="py-5 border-y border-stone-200">
                      <p className="font-[family-name:var(--font-display)] text-2xl sm:text-[1.65rem] italic text-stone-900 leading-snug mb-2">
                        {chapter.pullQuote}
                      </p>
                      <footer className="text-xs uppercase tracking-widest text-stone-500">
                        — {chapter.quoteAttribution}
                      </footer>
                    </blockquote>

                    {/* Margin Archive Note */}
                    <div className="p-4 rounded-lg bg-[#F7F4EE] border border-stone-200/90">
                      <p className="text-xs uppercase tracking-widest text-[#78350F] font-semibold mb-1.5">
                        {chapter.marginNoteTitle}
                      </p>
                      <p className="text-sm text-stone-700 leading-relaxed">
                        {chapter.marginNoteBody}
                      </p>
                    </div>

                    {/* Chapter Timeline */}
                    <div>
                      <p className="text-xs uppercase tracking-widest text-stone-500 mb-3">
                        Bobning Muhim Sanalari
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {chapter.timelineEvents.map((ev, idx) => (
                          <div
                            key={idx}
                            className="flex items-baseline gap-2.5 text-sm border-b border-stone-200/70 pb-2"
                          >
                            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1E3A8A] tabular-nums shrink-0">
                              {ev.year}
                            </span>
                            <span className="text-stone-700 leading-snug">{ev.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Page Footer Number */}
                  <div className="mt-8 pt-4 border-t border-stone-200/70 flex items-center justify-between text-xs text-stone-400 font-[family-name:var(--font-mono)] tabular-nums">
                    <span>ARXIV NASHRI</span>
                    <span>{activeIndex * 2 + 2}-bet</span>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Book Bottom Page-Turn Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2">
            <button
              type="button"
              onClick={() => goToChapter(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-800 bg-[#FBF9F5] border border-stone-300 rounded-lg hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Oldingi sahifa</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-stone-600 font-medium">
              <BookOpen className="w-4 h-4 text-[#78350F]" />
              <span className="tabular-nums">
                {activeIndex + 1} / {BOOK_CHAPTERS.length}-bob
              </span>
            </div>

            <button
              type="button"
              onClick={() => goToChapter(activeIndex + 1)}
              disabled={activeIndex === BOOK_CHAPTERS.length - 1}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#FBF9F5] bg-stone-900 rounded-lg hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Keyingi sahifa</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
