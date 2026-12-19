import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { CartDrawer } from './components/CartDrawer';
import { CartProvider, useCart } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { HighlightsPage } from './pages/HighlightsPage';
import { ContactPage } from './pages/ContactPage';
import { QRGeneratorPage } from './pages/QRGeneratorPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

// Auto-captures SIGNED ?table=3&sig=... from scanned Table QR URLs on ANY route
function TableParamCapture() {
  const { search } = useLocation();
  const { applySignedTableFromUrl } = useCart();

  useEffect(() => {
    if (!search) return;
    const params = new URLSearchParams(search);
    const tbl = params.get('table') || params.get('t');
    const sig = params.get('sig') || '';
    if (tbl) applySignedTableFromUrl(tbl, sig);
  }, [search, applySignedTableFromUrl]);

  return null;
}

function AppShell() {
  const [footerHeight, setFooterHeight] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1065 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1065);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <Preloader />
      <ScrollToTop />
      <TableParamCapture />
      <Header />
      <main
        className="has-curtain-footer paper-surface"
        style={{ marginBottom: isDesktop ? `${footerHeight}px` : '0px' }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/our-promise" element={<HighlightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/qr" element={<QRGeneratorPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer onHeightChange={setFooterHeight} />
      <CartDrawer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </BrowserRouter>
  );
}
