import React, { useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { Navigation } from './components/Navigation';
import { WalkInPage } from './components/pages/WalkInPage';
import { DashboardPage } from './components/pages/DashboardPage';
import { BookingPage } from './components/pages/BookingPage';
import { PriorityPage } from './components/pages/PriorityPage';
import { TherapistsPage } from './components/pages/TherapistsPage';
import { AdminPage } from './components/pages/AdminPage';
import { Toaster } from './components/ui/sonner';

type Page = 'walkin' | 'dashboard' | 'booking' | 'priority' | 'therapists' | 'admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('walkin');

  const renderPage = () => {
    switch (currentPage) {
      case 'walkin':
        return <WalkInPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'booking':
        return <BookingPage />;
      case 'priority':
        return <PriorityPage />;
      case 'therapists':
        return <TherapistsPage />;
      case 'admin':
        return <AdminPage />;
      default:
        return <WalkInPage />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground transition-default">
        <div className="container mx-auto px-4 py-6">
          <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
          
          <main className="pb-12">
            {renderPage()}
          </main>

          <footer className="fixed bottom-0 left-0 right-0 glass-strong p-4 border-t border-border">
            <div className="container mx-auto px-4">
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <div>
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Minatoh Wellness Spa
                  </span>
                  <span className="mx-2">•</span>
                  <span>Premium Booking System</span>
                </div>
                <div className="flex items-center gap-4">
                  <a href="#" className="hover:text-foreground transition-default">Support</a>
                  <a href="#" className="hover:text-foreground transition-default">Privacy</a>
                  <a href="#" className="hover:text-foreground transition-default">Terms</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
