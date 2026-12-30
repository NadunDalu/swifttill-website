import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveDemo } from './components/InteractiveDemo';
import { FeaturesSection } from './components/FeaturesSection';
import { StoriesSection } from './components/StoriesSection';
import { PricingSection } from './components/PricingSection';
import { AccessForm } from './components/AccessForm';
import { Footer } from './components/Footer';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfServicePage } from './pages/TermsOfServicePage';
import type { PricingTier } from './data/catalog';
import {
  applyRouteMeta,
  normalizeRoute,
  scrollToSectionId,
  type AppRoute,
} from './utils/router';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PricingTier['id']>('pro');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const pendingHashRef = useRef<string | null>(
    normalizeRoute(window.location.pathname) === '/' && window.location.hash
      ? window.location.hash
      : null
  );

  useEffect(() => {
    applyRouteMeta(currentRoute);

    if (currentRoute === '/' && pendingHashRef.current) {
      const targetHash = pendingHashRef.current;
      pendingHashRef.current = null;
      window.requestAnimationFrame(() => scrollToSectionId(targetHash));
    }
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      const next = normalizeRoute(window.location.pathname);
      if (next === '/' && window.location.hash) {
        pendingHashRef.current = window.location.hash;
      } else {
        pendingHashRef.current = null;
        window.scrollTo({ top: 0 });
      }
      setCurrentRoute(next);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (route: AppRoute, hash?: string) => {
    const cleanHash = hash && hash !== '#top' ? hash : '';
    const nextUrl = cleanHash ? `${route}${cleanHash}` : route;
    const isSamePath = normalizeRoute(window.location.pathname) === route;

    if (!isSamePath || window.location.hash !== cleanHash) {
      window.history.pushState({}, '', nextUrl);
    }

    if (isSamePath) {
      if (route === '/' && hash) {
        scrollToSectionId(hash);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    pendingHashRef.current = route === '/' && cleanHash ? cleanHash : null;
    if (!pendingHashRef.current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentRoute(route);
  };

  const handleSelectPlan = (planId: PricingTier['id'], cycle: 'monthly' | 'annual') => {
    setSelectedPlan(planId);
    setBillingCycle(cycle);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar
        onSelectAccess={() => setSelectedPlan('starter')}
        onNavigate={handleNavigate}
      />
      <main className="flex-1">
        {currentRoute === '/privacy-policy' ? (
          <PrivacyPolicyPage onNavigate={handleNavigate} />
        ) : currentRoute === '/terms-of-service' ? (
          <TermsOfServicePage onNavigate={handleNavigate} />
        ) : (
          <>
            <HeroSection />
            <InteractiveDemo />
            <FeaturesSection />
            <StoriesSection />
            <PricingSection onSelectPlan={handleSelectPlan} />
            <AccessForm
              selectedPlan={selectedPlan}
              billingCycle={billingCycle}
              onChangePlan={setSelectedPlan}
              onNavigate={handleNavigate}
            />
          </>
        )}
      </main>
      <Footer currentRoute={currentRoute} onNavigate={handleNavigate} />
    </div>
  );
}
