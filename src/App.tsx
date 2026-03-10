import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import ContactPage from './pages/Contact';
import PrivacyPage from './pages/Privacy';
import TermsPage from './pages/Terms';
import RefundsPage from './pages/Refunds';
import CookiesPage from './pages/Cookies';
import GoogleAdsCompliancePage from './pages/GoogleAdsCompliance';
import SEO from './components/SEO';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <SEO />
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/refunds" element={<RefundsPage />} />
            <Route path="/cookies" element={<CookiesPage />} />
            <Route path="/google-ads-compliance" element={<GoogleAdsCompliancePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
