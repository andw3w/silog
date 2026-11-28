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

import { useStore } from '../../context/StoreContext';
import { SecurityService } from '../../lib/security';
import { Reveal } from '../../lib/Reveal';

export function MenuPage() {
  const { state, addToCart } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'SILOG', 'COFFEE', 'NON-COFFEE', 'SNACKS'];

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'ALL') return state.menuItems;
    return state.menuItems.filter((item) => item.category === selectedCategory);
  }, [state.menuItems, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Reveal className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8A5A36] mb-1.5">
          ORDER ONLINE
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1916] tracking-tight">
          Our Menu
        </h1>
      </Reveal>

      {/* Filter Pills */}
      <Reveal
        delay={80}
        className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-8 no-scrollbar"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap active:scale-95 ${
                active
                  ? 'bg-[#8A5A36] text-white shadow-sm'
                  : 'bg-white text-[#5C534B] border border-[#EBE4DC] hover:border-[#8A5A36]/40 hover:shadow-sm'
              } transition-all duration-300`}
            >
              {cat}
            </button>
          );
        })}
      </Reveal>

      {/* 3-Column Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredItems.map((item, index) => (
          <Reveal
            as="article"
            key={item.id}
            delay={(index % 6) * 65}
            className="subtle-card spotlight-card group bg-white rounded-3xl overflow-hidden border border-[#EBE4DC] shadow-2xs flex flex-col"
          >
            <div className="relative h-52 sm:h-56 bg-[#F2ECE4] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                  !item.available ? 'grayscale opacity-60' : ''
                }`}
              />
              <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-extrabold uppercase tracking-wider text-[#5C534B] shadow-2xs">
                {item.category}
              </span>
              {!item.available && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-bold text-xs uppercase tracking-widest">
                  Sold Out
                </span>
              )}
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-bold text-base sm:text-lg text-[#1E1916]">{item.name}</h2>
                  <span className="font-extrabold text-sm sm:text-base text-[#8A5A36]">
                    {SecurityService.formatCurrency(item.price)}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#6E645C] mt-1">{item.description}</p>
              </div>

              <button
                onClick={() => addToCart(item)}
                disabled={!item.available}
                className={`btn-sheen mt-5 w-full py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 ${
                  item.available
                    ? 'bg-[#8A5A36] hover:bg-[#73492A] active:scale-[0.98] text-white shadow-xs'
                    : 'bg-[#EBE4DC] text-[#9A8F86] cursor-not-allowed'
                }`}
              >
                <Plus className="w-3.5 h-3.5 icon-pop" />
                <span>{item.available ? 'ADD' : 'UNAVAILABLE'}</span>
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 8. PAGE 3: STUDY SPACE PAGE (src/pages/StudySpacePage.jsx)
 * ============================================================================
 */
