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

export function ToastContainer() {
  const { state, dispatch } = useStore();
  if (state.toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[70] flex flex-col gap-2 max-w-[calc(100vw-2rem)] sm:max-w-sm"
    >
      {state.toasts.map((t) => (
        <div
          key={t.id}
          className={`toast-enter relative overflow-hidden flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-xl border backdrop-blur-md ${
            t.variant === 'error'
              ? 'bg-[#2C1A18]/95 text-rose-100 border-rose-500/30'
              : 'bg-[#1F1A17]/95 text-[#FAF8F5] border-[#8A5A36]/40'
          }`}
        >
          <span className="toast-progress" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            {t.variant === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#D4B483] shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
          <button
            onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: t.id })}
            className="text-white/60 hover:text-white p-1"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
