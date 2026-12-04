'use client';

import { HeroSection } from '@/components/home/HeroSection';
import { SejarahSection } from '@/components/home/SejarahSection';
import { TokohSection } from '@/components/home/TokohSection';
import { WayangpediaSection } from '@/components/home/WayangpediaSection';
import { FamilyTreeSection } from '@/components/home/FamilyTreeSection';
import { OracleSection } from '@/components/home/OracleSection';
import { KulinerSection } from '@/components/home/KulinerSection';
import { TempatSakralSection } from '@/components/home/TempatSakralSection';
import { PhotoboothSection } from '@/components/home/PhotoboothSection';
import { ClosingSection } from '@/components/home/ClosingSection';
import { WelcomePhotoboothGuide } from '@/components/home/WelcomePhotoboothGuide';
import { useScrollToDefaultSection } from '@/components/home/scroll';

interface HomePageProps {
  defaultSection?: string;
}

export function HomePage({ defaultSection }: HomePageProps = {}) {
  useScrollToDefaultSection(defaultSection);

  return (
    <div id="beranda" className="flex flex-col min-h-dvh relative bg-[#0C0A08] text-[#F4EFE6] overflow-x-hidden">
      <WelcomePhotoboothGuide skipAutoOpen={Boolean(defaultSection)} />
      <HeroSection />
      <SejarahSection />
      <TokohSection />
      <WayangpediaSection />
      <FamilyTreeSection />
      <OracleSection />
      <KulinerSection />
      <TempatSakralSection />
      <PhotoboothSection autoStart={defaultSection === 'photobooth'} />
      <ClosingSection />
    </div>
  );
}

export default HomePage;
