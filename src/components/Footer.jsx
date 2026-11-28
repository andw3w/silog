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
import { Reveal } from '../lib/Reveal';

export function Footer() {
  const { navigate } = useStore();
  return (
    <footer className="bg-white border-t border-[#EBE4DC] text-[#5C534B]">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#8A5A36]/30 to-transparent" />
      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[#8A5A36] text-white font-bold text-xs flex items-center justify-center">
            S&amp;B
          </span>
          <span className="font-extrabold text-sm text-[#1E1916]">SILOG &amp; BREW</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold">
          <button onClick={() => navigate('home')} className="hover:text-[#8A5A36]">
            Home
          </button>
          <button onClick={() => navigate('menu')} className="hover:text-[#8A5A36]">
            Menu
          </button>
          <button onClick={() => navigate('study-space')} className="hover:text-[#8A5A36]">
            Study Space
          </button>
          <button onClick={() => navigate('reserve')} className="hover:text-[#8A5A36]">
            Reserve
          </button>
        </div>
        <p className="text-xs text-[#8C8076]">© 2026 Silog &amp; Brew. Good food, coffee &amp; study.</p>
      </Reveal>
    </footer>
  );
}
