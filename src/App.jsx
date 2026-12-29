import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { BlogProvider } from './context/BlogContext';
import { ModalProvider, useModal } from './context/ModalContext';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteFormModal from './components/QuoteFormModal';
import CookieConsentBanner from './components/CookieConsentBanner';
import ChatbotWidget from './components/ChatbotWidget';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import About from './pages/About';
import RoadsideAssistanceLanding from './pages/RoadsideAssistanceLanding';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServiceDetailsByCityPage from './pages/ServiceDetailsByCityPage';
import Plans from './pages/Plans';
import SpotlightsPage from './pages/SpotlightsPage';
import GalleryPage from './pages/GalleryPage';
import Blogs from './pages/Blogs';
import BlogDetails from './pages/BlogDetails';
import News from './pages/News';
import NewsDetails from './pages/NewsDetails';
import PressRelease from './pages/PressRelease';
import PressReleaseDetails from './pages/PressReleaseDetails';
import Claims from './pages/Claims';
import FAQ from './pages/FAQ';
import JoinNetwork from './pages/JoinNetwork';
import ServiceNetwork from './pages/ServiceNetwork';
import CostCulator from './pages/CostCulator';
import Career from './pages/Career';
import JobDetailPage from './pages/JobDetailPage';
import ContactPage from './pages/ContactPage';
import Privacy from './pages/Privacy';
import TermsAndConditions from './pages/TermsAndConditions';
import RefundPolicy from './pages/RefundPolicy';
import CheckoutPage from './pages/CheckoutPage';
import SetPassword from './pages/SetPassword';
import ForgotPassword from './pages/ForgotPassword';
import Login from './pages/Login';
import Register from './pages/Register';
import MyAccount from './pages/MyAccount';
import ChangePassword from './pages/ChangePassword';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function StickyModalButton() {
  const { openModal } = useModal();
  return (
    <div className="fixed bottom-1/2 right-0 z-40 transform translate-x-[34px] sm:translate-x-[40px] -rotate-90">
      <button onClick={openModal} className="bg-primary text-white py-1.5 px-2.5 sm:py-2 sm:px-3 text-xs sm:text-base rounded shadow-lg">
        Get a Quote
      </button>
    </div>
  );
}

function AppLayout() {
  const location = useLocation();
  return (
    <ModalProvider>
      <ScrollToTop />
      <Header />
      <div className="pt-16">
        <Outlet key={location.pathname} />
      </div>
      <Footer />
      {/* <StickyModalButton /> */}
      <QuoteFormModal />
      <CookieConsentBanner />
      <ChatbotWidget />
    </ModalProvider>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BlogProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Toaster position="top-right" />
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about-us" element={<About />} />
              <Route path="/breakdown-towing-services-india" element={<RoadsideAssistanceLanding />} />
              <Route path="/24-7-roadside-assistance-india" element={<Navigate to="/breakdown-towing-services-india" replace />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:city/:slug" element={<ServiceDetailsByCityPage />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/spotlights" element={<SpotlightsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/blog" element={<Blogs />} />
              <Route path="/blog/:slug" element={<BlogDetails />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:slug" element={<NewsDetails />} />
              <Route path="/press-release" element={<PressRelease />} />
              <Route path="/press-release/:slug" element={<PressReleaseDetails />} />
              <Route path="/claims" element={<Claims />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/join-network" element={<JoinNetwork />} />
              <Route path="/service-network" element={<ServiceNetwork />} />
              <Route path="/rsa-calculator" element={<CostCulator />} />
              <Route path="/career" element={<Career />} />
              <Route path="/job-details/:jobId" element={<JobDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<Privacy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/set-password/:uidb64/:token" element={<SetPassword />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/:state/:city/:area/:slug" element={<BlogDetails />} />
              <Route path="/:state/:city/:slug" element={<BlogDetails />} />
              <Route path="/:state/:slug" element={<BlogDetails />} />
              <Route path="/car-key-lockout-assitance" element={<Navigate to="/car-key-lockout-assistance" replace />} />
              <Route path="/:slug" element={<ServiceDetailPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/my-account" element={<MyAccount />} />
                <Route path="/account/change-password" element={<ChangePassword />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </BlogProvider>
    </HelmetProvider>
  );
}
