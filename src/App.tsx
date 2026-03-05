import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { PreviousCovers } from './components/sections/PreviousCovers';
import { MarcaLider } from './components/sections/MarcaLider';
import { ScientificPillar } from './components/sections/ScientificPillar';
import { VisionEspecialista } from './components/sections/VisionEspecialista';
import { LifestyleSection } from './components/sections/LifestyleSection';
import { AgendaBanner } from './components/sections/AgendaBanner';
import { NewsletterForm } from './components/sections/NewsletterForm';
import { MidpageCTA } from './components/sections/MidpageCTA';
import { NewsletterPopup } from './components/modals/NewsletterPopup';
import { ContactModal } from './components/modals/ContactModal';
import { DigiMag } from './components/sections/DigiMag';
import { ConsentModal } from './components/ui/ConsentModal';

import { SmoothScroll } from './components/ui/SmoothScroll';
import { ParticleMouse } from './components/ui/ParticleMouse';
import { ScrollToTop } from './components/ui/ScrollToTop';

function App() {
  const [consentHandled, setConsentHandled] = useState(false);

  return (
    <div className="min-h-screen bg-pearlescent selection:bg-accent selection:text-white dark:bg-primary">
      <SmoothScroll />
      <ParticleMouse />
      <ConsentModal onComplete={() => setConsentHandled(true)} />
      <ContactModal />
      <Navbar />
      <ScrollToTop />
      <NewsletterPopup canShow={consentHandled} />

      <main>
        {/* Magazine Cover Hero */}
        <Hero />

        {/* Portadas previas — carrusel debajo del hero */}
        <PreviousCovers />

        {/* Priority 2: Marca Lider (Commercial Showcase) */}
        <MarcaLider />

        {/* Digital Magazine: Interactive 2026 Edition */}
        <DigiMag />

        {/* Newsletter Form with Systeme.io Integration (MOVED UP FOR BETTER CONVERSION) */}
        <NewsletterForm />

        {/* Scientific Pillar: Editorial Clean Layout */}
        <ScientificPillar />

        {/* Vision del Especialista: Profile-First Layout */}
        <VisionEspecialista />

        {/* Slim Banner Mid-Scroll for fast Newsletter/Contact conversions */}
        <MidpageCTA />

        {/* Lifestyle Pillar: Immersive Grid Layout */}
        <LifestyleSection />

        {/* Floating Health Agenda Banner (Pre-Footer Option B) */}
        <AgendaBanner />
      </main>

      <Footer />
    </div>
  );
}

export default App;
