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

export function AdminPinGate() {
  const { state, dispatch, notify } = useStore();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const isLockedOut = state.lockoutUntil && Date.now() < state.lockoutUntil;

  const verifyPin = (candidatePin) => {
    if (isLockedOut) {
      setError('Too many failed attempts. Please wait 30 seconds.');
      return;
    }
    if (candidatePin === '1234') {
      dispatch({ type: 'AUTH_SUCCESS' });
      notify('Staff session unlocked');
    } else {
      dispatch({ type: 'AUTH_FAIL' });
      setError(`Invalid Staff PIN (${state.pinAttempts + 1}/5 attempts)`);
      setPin('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyPin(pin.trim());
  };

  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center px-4 py-12 bg-[#FAF8F5]">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#EBE4DC] shadow-lg text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F2ECE4] text-[#8A5A36] flex items-center justify-center mx-auto mb-5">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#8A5A36]">
          STAFF ACCESS CONTROL
        </p>
        <h1 className="text-2xl font-extrabold text-[#1E1916] mt-1">Admin Portal Locked</h1>
        <p className="text-sm text-[#6E645C] mt-2">
          Enter your 4-digit staff PIN to manage orders, study tables, and daily sales.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            placeholder="••••"
            aria-label="4-digit staff PIN"
            className="w-full text-center text-2xl tracking-[0.6em] font-extrabold rounded-2xl border border-[#EBE4DC] bg-[#FAF8F5] py-3.5 text-[#1E1916] focus:outline-none focus:border-[#8A5A36]"
          />

          {error && (
            <p className="text-xs font-semibold text-rose-600 flex items-center justify-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLockedOut}
            className="w-full py-3.5 rounded-xl bg-[#8A5A36] hover:bg-[#73492A] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-widest shadow-sm transition-all"
          >
            Unlock Dashboard
          </button>
        </form>

        <div className="mt-5 pt-5 border-t border-[#EBE4DC]">
          <button
            type="button"
            onClick={() => verifyPin('1234')}
            className="w-full py-3 rounded-xl bg-[#F2ECE4] hover:bg-[#E6DDD0] text-[#8A5A36] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Demo Staff Login (PIN: 1234)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
