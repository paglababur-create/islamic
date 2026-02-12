import React, { useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { HomeHero } from './components/HomeHero';
import { About } from './components/About';
import { Leadership } from './components/Leadership';
import { Contact } from './components/Contact';
import { MembershipForm } from './components/MembershipForm';
import { Footer } from './components/Footer';
import { AIChatBot } from './components/AIChatBot';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <>
            <HomeHero onNavigate={setCurrentView} />
            <About />
            <Leadership />
            <Contact />
          </>
        );
      case ViewState.ABOUT:
        return <About />;
      case ViewState.LEADERSHIP:
        return <Leadership />;
      case ViewState.CONTACT:
        return <Contact />;
      case ViewState.MEMBERSHIP:
        return <MembershipForm />;
      default:
        return <HomeHero onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50">
      <SiteHeader currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-grow">
        {renderView()}
      </main>
      
      <Footer />
      <AIChatBot />
    </div>
  );
}

export default App;
