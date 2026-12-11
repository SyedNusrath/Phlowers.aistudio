import { StoreProvider, useStore } from './context/StoreContext';
import { PetalShower } from './components/PetalShower';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScheduleModal } from './components/ScheduleModal';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { PartnersPage } from './pages/PartnersPage';
import { ContactPage } from './pages/ContactPage';
import { AccountPage } from './pages/AccountPage';

function StorefrontShell() {
  const { currentPage, petalsEnabled, toastMessage } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-rice-canvas text-plum-ink relative overflow-x-hidden">
      {/* Interactive pointer-repelled purple petals layer (non-blocking) */}
      <PetalShower enabled={petalsEnabled} />

      <Header />

      <main className="flex-1 relative z-10">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'products' && <ProductsPage />}
        {currentPage === 'partners' && <PartnersPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'account' && <AccountPage />}
      </main>

      <Footer />

      <ScheduleModal />
      <CartDrawer />

      {/* Accessible toast feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-plum-ink text-rice-paper text-xs sm:text-sm font-medium shadow-lg border border-lavender-soft/30"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
