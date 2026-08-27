import React from 'react';
import { Outlet } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { SkipLink } from './components/SkipLink';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HelpFab } from './components/HelpFab';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-bg text-ink selection:bg-ashoka-blue selection:text-white">
        {/* Skip to main content link (first element) */}
        <SkipLink />

        {/* Global Header */}
        <Header />

        {/* Main Landmark */}
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          <Outlet />
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Citizen Help & Triage Floating Panel */}
        <HelpFab />
      </div>
    </AppProvider>
  );
};

export default App;
