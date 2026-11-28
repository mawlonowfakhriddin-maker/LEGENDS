import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HistoryBook } from './components/HistoryBook';
import { ClubsAndNations } from './components/ClubsAndNations';
import { LegendsGallery } from './components/LegendsGallery';
import { StadiumTour3D } from './components/StadiumTour3D';
import { Footer } from './components/Footer';
import { StadiumTourConfig } from './data/footballData';

export function App() {
  const [selectedStadiumId, setSelectedStadiumId] =
    useState<StadiumTourConfig['id']>('bernabeu');
  const [isTourFullscreen, setIsTourFullscreen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleVisitStadium = (stadiumId: StadiumTourConfig['id']) => {
    setSelectedStadiumId(stadiumId);
    scrollToSection('virtual-stadionlar');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      {!isTourFullscreen && (
        <Navbar
          onNavigate={scrollToSection}
          onOpenFullscreenTour={() => {
            setIsTourFullscreen(true);
          }}
        />
      )}

      <main className="flex-1">
        {!isTourFullscreen && (
          <>
            <HeroSection
              onStartBook={() => scrollToSection('tarix-kitobi')}
              onStartVirtualTour={() => {
                setSelectedStadiumId('bernabeu');
                setIsTourFullscreen(true);
              }}
            />

            <HistoryBook />

            <ClubsAndNations onVisitStadium={handleVisitStadium} />

            <LegendsGallery />
          </>
        )}

        <StadiumTour3D
          selectedStadiumId={selectedStadiumId}
          onSelectStadium={setSelectedStadiumId}
          isFullscreen={isTourFullscreen}
          onToggleFullscreen={() => setIsTourFullscreen((f) => !f)}
        />
      </main>

      {!isTourFullscreen && <Footer onNavigate={scrollToSection} />}
    </div>
  );
}

export default App;
