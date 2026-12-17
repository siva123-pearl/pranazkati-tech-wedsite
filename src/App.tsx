/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { SiteProvider } from './context/SiteContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryDrawer } from './components/EnquiryDrawer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { InsightsPage } from './pages/InsightsPage';
import { PrivacyPolicyPage, TermsConditionsPage } from './pages/LegalPages';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { AdminPage } from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <SiteProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-[#080D1B] text-[#F8FAFC]">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  {/* 1. Home */}
                  <Route path="/" element={<HomePage />} />
                  {/* 2. About Us */}
                  <Route path="/about" element={<AboutPage />} />

                  {/* 3-8. Technology Solutions */}
                  <Route
                    path="/services/software-development"
                    element={<ServiceDetailPage slug="software-development" />}
                  />
                  <Route
                    path="/services/mobile-app-development"
                    element={<ServiceDetailPage slug="mobile-app-development" />}
                  />
                  <Route
                    path="/services/website-development"
                    element={<ServiceDetailPage slug="website-development" />}
                  />
                  <Route
                    path="/services/ai-automation"
                    element={<ServiceDetailPage slug="ai-automation" />}
                  />
                  <Route
                    path="/services/healthcare-solutions"
                    element={<ServiceDetailPage slug="healthcare-solutions" />}
                  />
                  <Route
                    path="/services/erp-business-management"
                    element={<ServiceDetailPage slug="erp-business-management" />}
                  />

                  {/* 9-13. AI Creative Studio */}
                  <Route
                    path="/creative-studio"
                    element={<ServiceDetailPage slug="ai-creative-studio" />}
                  />
                  <Route
                    path="/creative-studio/ai-video-creation"
                    element={<ServiceDetailPage slug="ai-video-creation" />}
                  />
                  <Route
                    path="/creative-studio/ai-advertising"
                    element={<ServiceDetailPage slug="ai-advertising" />}
                  />
                  <Route
                    path="/creative-studio/film-production"
                    element={<ServiceDetailPage slug="film-production" />}
                  />
                  <Route
                    path="/creative-studio/3d-animation"
                    element={<ServiceDetailPage slug="3d-animation" />}
                  />

                  {/* 14-17. Digital Marketing */}
                  <Route
                    path="/services/digital-marketing"
                    element={<ServiceDetailPage slug="digital-marketing" />}
                  />
                  <Route
                    path="/services/seo-services"
                    element={<ServiceDetailPage slug="seo-services" />}
                  />
                  <Route
                    path="/services/google-ads"
                    element={<ServiceDetailPage slug="google-ads" />}
                  />
                  <Route
                    path="/services/meta-ads"
                    element={<ServiceDetailPage slug="meta-ads" />}
                  />
                  <Route
                    path="/services/social-media-management"
                    element={<ServiceDetailPage slug="social-media-management" />}
                  />
                  <Route
                    path="/services/graphic-design-branding"
                    element={<ServiceDetailPage slug="graphic-design-branding" />}
                  />

                  {/* 18-22 + Applications, Admin & Insights */}
                  <Route path="/applications" element={<ApplicationsPage />} />
                  <Route path="/portfolio" element={<PortfolioPage />} />
                  <Route path="/insights" element={<InsightsPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
                  <Route path="/admin" element={<AdminPage />} />

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <Footer />
              <EnquiryDrawer />
            </div>
          </BrowserRouter>
        </SiteProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
