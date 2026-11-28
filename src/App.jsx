import { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/home/HomePage';
import { MenuPage } from './pages/menu/MenuPage';
import { StudySpacePage } from './pages/study-space/StudySpacePage';
import { ReservePage } from './pages/reserve/ReservePage';
import { AdminPage } from './pages/admin/AdminPage';

function MainRouter() {
  const { state } = useStore();
  let page;

  switch (state.activePage) {
    case 'menu':
      page = <MenuPage />;
      break;
    case 'study-space':
      page = <StudySpacePage />;
      break;
    case 'reserve':
      page = <ReservePage />;
      break;
    case 'admin':
      page = <AdminPage />;
      break;
    case 'home':
    default:
      page = <HomePage />;
  }

  return (
    <div key={state.activePage} className="page-enter">
      {page}
    </div>
  );
}

export default function App() {
  useEffect(() => {
    document.title = 'SILOG & BREW — Good food. Good coffee. Good place to study.';
  }, []);

  // Feed the cursor position to cards so their soft highlight can follow it.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const onPointerMove = (event) => {
      const card = event.target instanceof Element ? event.target.closest('.spotlight-card') : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <StoreProvider>
      <div className="app-shell min-h-screen flex flex-col text-[#1E1916] font-sans antialiased selection:bg-[#8A5A36] selection:text-white">
        <Navbar />
        <div className="flex-1">
          <MainRouter />
        </div>
        <Footer />
        <CartDrawer />
        <ToastContainer />
        <div className="grain-overlay" aria-hidden="true" />
      </div>
    </StoreProvider>
  );
}

