import HeroSection from "@/components/HeroSection";
import BeginningSection from "@/components/BeginningSection";
import AdventureSection from "@/components/AdventureSection";
import MoreMomentsSection from "@/components/MoreMomentsSection";
import LittleMomentsSection from "@/components/LittleMomentsSection";
import UnexpectedSection from "@/components/UnexpectedSection";
import StuckInParisSection from "@/components/StuckInParisSection";
import ParisSection from "@/components/ParisSection";
import MomentChangedSection from "@/components/MomentChangedSection";
import ProposalSection from "@/components/ProposalSection";
import FutureSection from "@/components/FutureSection";
import PhotoGallery from "@/components/PhotoGallery";
import OurStoryContinuesSection from "@/components/OurStoryContinuesSection";
import FinalSection from "@/components/FinalSection";
import ProgressBar from "@/components/ProgressBar";
import CursorTrail from "@/components/CursorTrail";

const Index = () => {
  return (
    <>
      <ProgressBar />
      <CursorTrail />
    <main className="bg-background">
      <HeroSection />

      <BeginningSection />
      <AdventureSection />
      <MoreMomentsSection />
      <LittleMomentsSection />
      <UnexpectedSection />
      <StuckInParisSection />
      <ParisSection />
      <MomentChangedSection />
      <ProposalSection />
      <FutureSection />
      <PhotoGallery />
      <OurStoryContinuesSection />
      <FinalSection />
    </main>
    </>
  );
};

export default Index;
