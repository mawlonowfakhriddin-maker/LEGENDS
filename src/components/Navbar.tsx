import React from 'react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenFullscreenTour: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenFullscreenTour }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          Futbol Atlasi
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
          <button
            type="button"
            onClick={() => onNavigate('tarix-kitobi')}
            className="hover:text-stone-950 transition-colors duration-150 py-1 border-b border-transparent hover:border-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tarix Kitobi
          </button>
          <button
            type="button"
            onClick={() => onNavigate('klublar-va-jamoalar')}
            className="hover:text-stone-950 transition-colors duration-150 py-1 border-b border-transparent hover:border-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Klublar va Jamoalar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('afsonalar')}
            className="hover:text-stone-950 transition-colors duration-150 py-1 border-b border-transparent hover:border-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Afsonalar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('virtual-stadionlar')}
            className="hover:text-stone-950 transition-colors duration-150 py-1 border-b border-transparent hover:border-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            3D Stadionlar
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenFullscreenTour}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#FBF9F5] bg-[#1E3A8A] rounded-lg hover:bg-[#172D6B] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Virtual Sayohat
          </button>
        </div>
      </div>
    </header>
  );
};
