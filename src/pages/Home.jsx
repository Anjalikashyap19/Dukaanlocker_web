import React from 'react';
import FullscreenVideoIntro from '../components/FullscreenVideoIntro';
import HomePlatformSection from '../components/HomePlatformSection';
import WhyStruggle from '../components/WhyStruggle';
import OnboardingJourney from '../components/OnboardingJourney';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import AIRecommendations from '../components/AIRecommendations';
import Effortless from '../components/Effortless';
import FaqSection from '../components/FaqSection';
import { useComingSoon } from '../context/ComingSoonContext';
import usePageMeta from '../hooks/usePageMeta';

export default function Home() {
  usePageMeta(
    "DukaanLocker — Compliance & Document Management for India's Small Businesses",
    'DukaanLocker is a secure document vault and compliance tracker for Indian small businesses. Store licenses, track expiry dates, and get renewal reminders.'
  );
  const openComingSoon = useComingSoon();

  return (
    <>
      <FullscreenVideoIntro />
      <HomePlatformSection onComingSoon={openComingSoon} />
      <WhyStruggle />
      <OnboardingJourney />
      <Features />
      <HowItWorks />
      <AIRecommendations />
      <Effortless />
      <FaqSection />
    </>
  );
}
