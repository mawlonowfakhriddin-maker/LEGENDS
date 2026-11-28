import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#FBF9F5] border-t border-stone-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-stone-950">
            Futbol Atlasi
          </p>
          <p className="text-xs text-stone-500 mt-1">
            Jahon futbol tarixi kitobi va 3D virtual stadionlar sayohati · 1863 – 2026
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-600">
          <button
            type="button"
            onClick={() => onNavigate('tarix-kitobi')}
            className="hover:text-stone-950 transition-colors cursor-pointer whitespace-nowrap"
          >
            Tarix Kitobi
          </button>
          <button
            type="button"
            onClick={() => onNavigate('klublar-va-jamoalar')}
            className="hover:text-stone-950 transition-colors cursor-pointer whitespace-nowrap"
          >
            Klublar va Jamoalar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('afsonalar')}
            className="hover:text-stone-950 transition-colors cursor-pointer whitespace-nowrap"
          >
            Afsonalar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('virtual-stadionlar')}
            className="hover:text-stone-950 transition-colors cursor-pointer whitespace-nowrap"
          >
            3D Stadionlar
          </button>
        </nav>
      </div>
    </footer>
  );
};
