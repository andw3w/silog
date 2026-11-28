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

export function ReservePage() {
  const { state, dispatch, notify } = useStore();
  const [selectedTableId, setSelectedTableId] = useState(null);
  const [date, setDate] = useState('2026-11-28');
  const [time, setTime] = useState('09:00');
  const [guests, setGuests] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const selectedTable = useMemo(
    () => state.tables.find((t) => t.id === selectedTableId) || null,
    [state.tables, selectedTableId]
  );

  const handleSelectTable = (table) => {
    if (table.status !== 'available') {
      notify(`Table ${table.id} is currently ${table.status}.`, 'error');
      return;
    }
    setSelectedTableId(table.id);
    setGuests((prev) => Math.min(Math.max(1, prev), table.capacity));
    setErrorMsg('');
  };

  const handleSubmitReservation = (e) => {
    e.preventDefault();
    if (!selectedTable) {
      setErrorMsg('Please tap an available table on the floor plan first.');
      return;
    }
    if (!SecurityService.validateDate(date)) {
      setErrorMsg('Please select a valid reservation date.');
      return;
    }
    const nameCheck = SecurityService.validateGuestName(guestName || 'Study Guest');
    if (!nameCheck.valid) {
      setErrorMsg(nameCheck.error);
      return;
    }
    setErrorMsg('');

    const newRes = {
      id: `RES-${Math.floor(803 + Math.random() * 190)}`,
      tableId: selectedTable.id,
      guestName: nameCheck.value,
      date,
      time,
      guests,
      status: 'Confirmed',
    };

    dispatch({ type: 'CREATE_RESERVATION', payload: { reservation: newRes } });
    notify(`Table ${selectedTable.id} reserved for ${nameCheck.value} at ${time}!`);
    setSelectedTableId(null);
    setGuestName('');
  };

  const zoneA = state.tables.filter((t) => t.zone === 'A');
  const zoneB = state.tables.filter((t) => t.zone === 'B');
  const zoneC = state.tables.filter((t) => t.zone === 'C');
  const zoneD = state.tables.filter((t) => t.zone === 'D');

  const renderSeatButton = (table, sizeClass = 'w-14 h-11') => {
    const isSelected = selectedTableId === table.id;
    const statusStyles = {
      available:
        'bg-[#9DB59B] text-white hover:brightness-95 cursor-pointer active:scale-95',
      reserved: 'bg-[#D5B68A] text-white cursor-not-allowed opacity-90',
      occupied: 'bg-[#C08E8E] text-white cursor-not-allowed opacity-90',
    };

    return (
      <button
        key={table.id}
        type="button"
        onClick={() => handleSelectTable(table)}
        aria-label={`Table ${table.id}, ${table.capacity} person, ${table.status}`}
        className={`${sizeClass} rounded-xl flex flex-col items-center justify-center transition-all shadow-2xs ${
          statusStyles[table.status]
        } ${isSelected ? 'table-selected ring-4 ring-[#8A5A36] ring-offset-2 scale-105' : ''}`}
      >
        <span className="text-xs font-extrabold leading-none">{table.id}</span>
        <span className="text-[10px] opacity-90 mt-0.5">{table.capacity}p</span>
      </button>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Reveal className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8A5A36] mb-1.5">
          TABLE RESERVATION
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1916] tracking-tight">
          Find Your Study Spot
        </h1>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Card: Interactive Café Floor Plan */}
        <Reveal className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#EBE4DC] shadow-2xs">
          <h2 className="font-bold text-lg text-[#1E1916]">Café Floor Plan</h2>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-5 mt-3 mb-6 text-xs font-medium text-[#5C534B]">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#9DB59B]" />
              Available
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#D5B68A]" />
              Reserved
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#C08E8E]" />
              Occupied
            </span>
          </div>

          {/* Floor Plan Canvas (Horizontally scrollable on ultra-narrow screens, responsive grid otherwise) */}
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[460px] rounded-2xl bg-[#F4EFE8] border border-[#E6DDD1] p-5 sm:p-6">
              <div className="grid grid-cols-4 gap-4 items-start text-center">
                {/* Col 1: Individual Desks (A) */}
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#7A6F66] mb-4">
                    INDIVIDUAL DESKS (A)
                  </p>
                  <div className="flex flex-col items-center gap-5">
                    {zoneA.map((t) => renderSeatButton(t, 'w-14 h-11'))}
                  </div>
                </div>

                {/* Col 2: Shared (B) */}
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#7A6F66] mb-4">
                    SHARED (B)
                  </p>
                  <div className="flex flex-col items-center gap-12 pt-3">
                    {zoneB.map((t) => renderSeatButton(t, 'w-20 h-14'))}
                  </div>
                </div>

                {/* Col 3: Shared Table (C) */}
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#7A6F66] mb-4">
                    SHARED TABLE (C)
                  </p>
                  <div className="flex flex-col items-center gap-10 pt-5">
                    {zoneC.map((t) => renderSeatButton(t, 'w-24 h-16'))}
                  </div>
                </div>

                {/* Col 4: Desks (D) */}
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#7A6F66] mb-4">
                    DESKS (D)
                  </p>
                  <div className="flex flex-col items-center gap-8">
                    {zoneD.map((t) => renderSeatButton(t, 'w-14 h-11'))}
                  </div>
                </div>
              </div>

              {/* Order Counter */}
              <div className="mt-7 flex justify-center">
                <div className="px-10 py-2.5 rounded-xl bg-[#EAE2D6] border border-[#DDD2C3] text-[10px] font-extrabold uppercase tracking-widest text-[#7A6F66]">
                  ORDER COUNTER
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-[#6E645C] mt-4">
            Tap an available table to select it
          </p>
        </Reveal>

        {/* Right Card: Reservation Details */}
        <Reveal
          as="form"
          delay={90}
          onSubmit={handleSubmitReservation}
          className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#EBE4DC] shadow-2xs space-y-5"
        >
          <h2 className="font-bold text-lg text-[#1E1916]">Reservation Details</h2>

          {/* Date */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C534B] mb-1.5">
              DATE
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-[#EBE4DC] bg-white px-4 py-3 text-sm text-[#1E1916] focus:outline-none focus:border-[#8A5A36]"
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C534B] mb-1.5">
              TIME
            </label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border border-[#EBE4DC] bg-white px-4 py-3 text-sm text-[#1E1916] focus:outline-none focus:border-[#8A5A36]"
            >
              <option value="07:00">07:00</option>
              <option value="08:00">08:00</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              <option value="13:00">13:00</option>
              <option value="15:00">15:00</option>
              <option value="18:00">18:00</option>
            </select>
          </div>

          {/* Number of People */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C534B] mb-1.5">
              NUMBER OF PEOPLE
            </label>
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                className="w-10 h-10 rounded-xl bg-[#F2ECE4] hover:bg-[#E5DCD0] flex items-center justify-center text-[#1E1916] font-bold"
                aria-label="Decrease guests"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-extrabold text-base text-[#1E1916]">{guests}</span>
              <button
                type="button"
                onClick={() =>
                  setGuests((g) => Math.min(selectedTable ? selectedTable.capacity : 4, g + 1))
                }
                className="w-10 h-10 rounded-xl bg-[#F2ECE4] hover:bg-[#E5DCD0] flex items-center justify-center text-[#1E1916] font-bold"
                aria-label="Increase guests"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Guest Name */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C534B] mb-1.5">
              GUEST NAME
            </label>
            <input
              type="text"
              maxLength={50}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-[#EBE4DC] bg-white px-4 py-3 text-sm text-[#1E1916] focus:outline-none focus:border-[#8A5A36]"
            />
          </div>

          {/* Selected Table */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C534B] mb-1.5">
              SELECTED TABLE
            </label>
            <div className="w-full rounded-xl border border-[#EBE4DC] bg-[#FAF8F5] px-4 py-3 text-sm text-[#5C534B] font-medium">
              {selectedTable
                ? `Table ${selectedTable.id} • ${selectedTable.zoneLabel} (${selectedTable.capacity}p max)`
                : 'Select a table from the floor plan'}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className={`btn-sheen w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest ${
              selectedTable
                ? 'bg-[#8A5A36] hover:bg-[#73492A] text-white shadow-md hover:shadow-lg active:scale-[0.99]'
                : 'bg-[#C4B2A2] text-white cursor-pointer'
            }`}
          >
            RESERVE TABLE
          </button>
        </Reveal>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 10. PAGE 5: ADMIN DASHBOARD WITH RBAC PIN LOCK (src/pages/AdminPage.jsx)
 * ============================================================================
 */
