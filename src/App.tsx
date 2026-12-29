import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveDemo } from './components/InteractiveDemo';
import { FeaturesSection } from './components/FeaturesSection';
import { StoriesSection } from './components/StoriesSection';
import { PricingSection } from './components/PricingSection';
import { AccessForm } from './components/AccessForm';
import { Footer } from './components/Footer';
import type { PricingTier } from './data/catalog';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PricingTier['id']>('pro');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const handleSelectPlan = (planId: PricingTier['id'], cycle: 'monthly' | 'annual') => {
    setSelectedPlan(planId);
    setBillingCycle(cycle);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar onSelectAccess={() => setSelectedPlan('starter')} />
      <main>
        <HeroSection />
        <InteractiveDemo />
        <FeaturesSection />
        <StoriesSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <AccessForm
          selectedPlan={selectedPlan}
          billingCycle={billingCycle}
          onChangePlan={setSelectedPlan}
        />
      </main>
      <Footer />
    </div>
  );
}
