import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { Home } from './pages/Home';
import { PlanJourney } from './pages/PlanJourney';
import { Result } from './pages/Result';
import { StoryMode } from './pages/StoryMode';

// Create a client for TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false
    }
  }
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="relative min-h-screen bg-bg-dark text-white flex flex-col selection:bg-gold-accent/30 selection:text-white">
          {/* Header Navigation */}
          <Navbar />
          
          {/* Main Routing Panel */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/plan" element={<PlanJourney />} />
              <Route path="/result" element={<Result />} />
              <Route path="/story" element={<StoryMode />} />
            </Routes>
          </main>
          
          {/* Editorial Footer */}
          <Footer />
        </div>

        {/* Global Toasts */}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: '#12161D',
              color: '#FFFFFF',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '8px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px'
            }
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
