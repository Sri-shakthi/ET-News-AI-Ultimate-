import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Onboarding from './pages/Onboarding';
import Newsroom from './pages/Newsroom';
import StockDetail from './pages/StockDetail';
import AgentPipeline from './pages/AgentPipeline';
import MarketPulse from './pages/MarketPulse';
import PortfolioAnalytics from './pages/PortfolioAnalytics';
import ConnectPortfolio from './pages/ConnectPortfolio';
import ETStudio from './pages/ETStudio';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={<Newsroom />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/connect-portfolio" element={<ConnectPortfolio />} />
      <Route path="/et-video-studio" element={<ETStudio />} />
      <Route path="/newsroom" element={<Newsroom />} />
      <Route path="/stock/:ticker" element={<StockDetail />} />
      <Route path="/pipeline" element={<AgentPipeline />} />
      <Route path="/market-pulse" element={<MarketPulse />} />
      <Route path="/portfolio-analytics" element={<PortfolioAnalytics />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
