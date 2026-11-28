import React, {
  useState,
  useEffect,
  useMemo,
  useReducer,
  createContext,
  useContext,
  useCallback,
} from 'react';
import {
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Clock,
  Wifi,
  Plug,
  Coffee,
  Utensils,
  Laptop,
  BadgeDollarSign,
  Check,
  ChevronRight,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  Lock,
  Unlock,
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  Calendar,
  Armchair,
  Users,
  TrendingUp,
  Settings,
  Trophy,
  VolumeX,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  RefreshCw,
} from 'lucide-react';

import { useStore } from '../context/StoreContext';

export function Navbar() {
  const { state, dispatch, navigate } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const totalCartItems = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'study-space', label: 'Study Space' },
    { id: 'reserve', label: 'Reserve' },
    { id: 'admin', label: 'Admin' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-xl border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 border-[#E3D9CC] shadow-[0_12px_32px_-20px_rgba(60,40,24,0.5)]'
          : 'bg-[#FAF8F5]/80 border-[#EBE4DC]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <img src="/logo.png" alt="Silog & Brew logo" className="w-9 h-9 object-contain" />
          <span className="font-extrabold text-[15px] sm:text-base tracking-tight text-[#1E1916]">
            SILOG &amp; BREW
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = state.activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => navigate(link.id)}
                className={`group relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#8A5A36] font-semibold'
                    : 'text-[#5C534B] hover:text-[#1E1916]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#8A5A36] origin-left transition-[transform,opacity] duration-300 ${
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-35'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Cart + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_CART', payload: true })}
            aria-label="Open order bag"
            className="relative w-10 h-10 rounded-full bg-white border border-[#EBE4DC] flex items-center justify-center text-[#8A5A36] shadow-sm hover:border-[#8A5A36]/40 hover:bg-[#FAF8F5] active:scale-95 transition-all"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {totalCartItems > 0 && (
              <span
                key={totalCartItems}
                className="badge-pop absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#8A5A36] text-white text-[11px] font-bold flex items-center justify-center shadow"
              >
                {totalCartItems}
              </span>
            )}
          </button>

          <button
            onClick={() => dispatch({ type: 'TOGGLE_MOBILE_NAV' })}
            aria-label="Toggle navigation menu"
            className="md:hidden w-10 h-10 rounded-full bg-white border border-[#EBE4DC] flex items-center justify-center text-[#1E1916] hover:bg-[#F2ECE4] active:scale-95 transition-all"
          >
            {state.isMobileNavOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <MenuIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {state.isMobileNavOpen && (
        <div className="md:hidden nav-enter border-t border-[#EBE4DC] bg-[#FAF8F5] px-4 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = state.activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => navigate(link.id)}
                  className={`flex items-center justify-between w-full px-4 py-3.5 rounded-xl text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#8A5A36] text-white font-semibold'
                      : 'text-[#2B241F] hover:bg-[#F2ECE4]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#8C8076]'}`}
                  />
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-[#EBE4DC] flex items-center justify-between text-xs text-[#6E645C] px-2">
            <span>Open Daily • 6:00 AM – 10:00 PM</span>
            <span className="font-semibold text-[#8A5A36]">Free Study Wi-Fi</span>
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * ============================================================================
 * 5. SLIDE-OVER CART DRAWER (src/components/CartDrawer.jsx)
 * ============================================================================
 */
