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
import { WEEKLY_SALES_DATA } from '../../data/catalog';
import { AdminPinGate } from './AdminPinGate';
import { Reveal } from '../../lib/Reveal';

export function AdminPage() {
  const { state, dispatch, notify } = useStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!state.isAdminAuthenticated) {
    return <AdminPinGate />;
  }

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ClipboardList },
    { id: 'menu', label: 'Menu', icon: BookOpen },
    { id: 'reservations', label: 'Reservations', icon: Calendar },
    { id: 'tables', label: 'Study Tables', icon: Armchair },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'sales', label: 'Sales', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const availableTablesCount = state.tables.filter((t) => t.status === 'available').length;
  const occupiedOrReservedCount = state.tables.length - availableTablesCount;
  const pendingOrdersCount = state.orders.filter((o) => o.status !== 'Completed').length;

  const statusBadgeClass = (status) => {
    if (status === 'Preparing') return 'text-[#8A5A36] bg-[#F2ECE4]';
    if (status === 'Ready') return 'text-emerald-700 bg-emerald-50';
    return 'text-[#6E645C] bg-[#F4F1ED]';
  };

  return (
    <div className="min-h-[calc(100vh-72px)] flex flex-col lg:flex-row bg-[#FAF8F5]">
      {/* Mobile Admin Sub-header */}
      <div className="lg:hidden bg-white border-b border-[#EBE4DC] px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1E1916]"
        >
          <MenuIcon className="w-4 h-4 text-[#8A5A36]" />
          <span>Admin • {sidebarItems.find((i) => i.id === activeTab)?.label}</span>
        </button>
        <button
          onClick={() => {
            dispatch({ type: 'AUTH_LOCK' });
            notify('Admin session locked');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F2ECE4] text-[#8A5A36] text-xs font-bold"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Lock</span>
        </button>
      </div>

      {/* Left Sidebar */}
      <aside
        className={`${
          mobileSidebarOpen ? 'block' : 'hidden'
        } lg:flex lg:w-64 lg:flex-col lg:justify-between bg-white border-b lg:border-b-0 lg:border-r border-[#EBE4DC] p-4 shrink-0`}
      >
        <div>
          <div className="px-3 py-2 flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#8C8076]">
              ADMIN
            </span>
            <MenuIcon className="w-4 h-4 text-[#8C8076] hidden lg:block" />
          </div>

          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F2ECE4] text-[#8A5A36] font-bold'
                      : 'text-[#5C534B] hover:bg-[#FAF8F5] hover:text-[#1E1916]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 pt-4 border-t border-[#EBE4DC] hidden lg:block">
          <button
            onClick={() => {
              dispatch({ type: 'AUTH_LOCK' });
              notify('Admin session locked');
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F2ECE4] border border-[#EBE4DC] text-xs font-bold text-[#5C534B] transition-colors"
          >
            <Lock className="w-3.5 h-3.5 text-[#8A5A36]" />
            <span>Lock Session</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1916] capitalize">
              {sidebarItems.find((i) => i.id === activeTab)?.label}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E645C] mt-0.5">
              Saturday, November 28, 2026
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <Unlock className="w-3.5 h-3.5" />
            <span>Staff Authenticated</span>
          </div>
        </div>

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <Reveal className="space-y-6">
            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              <div className="subtle-card bg-white rounded-2xl p-5 border border-[#EBE4DC] shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6E645C]">
                  <span>TODAY&apos;S SALES</span>
                  <BadgeDollarSign className="w-4 h-4 text-amber-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1E1916] mt-3">
                  {SecurityService.formatCurrency(state.todaySales)}
                </p>
                <p className="text-xs text-[#6E645C] mt-1">+12% vs yesterday</p>
              </div>

              <div className="subtle-card bg-white rounded-2xl p-5 border border-[#EBE4DC] shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6E645C]">
                  <span>ORDERS TODAY</span>
                  <ClipboardList className="w-4 h-4 text-[#5C534B]" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1E1916] mt-3">
                  {state.ordersCountToday}
                </p>
                <p className="text-xs text-[#6E645C] mt-1">{pendingOrdersCount} active in queue</p>
              </div>

              <div className="subtle-card bg-white rounded-2xl p-5 border border-[#EBE4DC] shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6E645C]">
                  <span>STUDY TABLES</span>
                  <Armchair className="w-4 h-4 text-sky-600" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1E1916] mt-3">
                  {occupiedOrReservedCount} / {state.tables.length}
                </p>
                <p className="text-xs text-[#6E645C] mt-1">{availableTablesCount} available</p>
              </div>

              <div className="subtle-card bg-white rounded-2xl p-5 border border-[#EBE4DC] shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6E645C]">
                  <span>POPULAR ITEM</span>
                  <Trophy className="w-4 h-4 text-amber-500" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1E1916] mt-3">Tapsilog</p>
                <p className="text-xs text-[#6E645C] mt-1">34 orders today</p>
              </div>
            </div>

            {/* Bottom 2-Column Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Weekly Sales Bar Chart */}
              <div className="subtle-card lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-[#EBE4DC] shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-base sm:text-lg text-[#1E1916]">Weekly Sales</h2>
                  <span className="text-xs text-[#6E645C]">Peak: Saturday</span>
                </div>

                <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-60 pt-6">
                  {WEEKLY_SALES_DATA.map((bar) => {
                    const heightPct = Math.round((bar.amount / 9000) * 100);
                    return (
                      <div key={bar.day} className="flex flex-col items-center h-full justify-end">
                        <span className="text-[10px] sm:text-xs font-semibold text-[#6E645C] mb-2">
                          {bar.label}
                        </span>
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t-xl transition-all duration-500 ${
                            bar.highlight
                              ? 'bg-[#8A5A36] shadow-sm'
                              : 'bg-[#D8CCC0] hover:bg-[#C6B7A8]'
                          }`}
                        />
                        <span className="text-[11px] font-medium text-[#6E645C] mt-2.5">
                          {bar.day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Orders */}
              <div className="subtle-card lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#EBE4DC] shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-base sm:text-lg text-[#1E1916]">Recent Orders</h2>
                  <span className="text-[11px] text-[#8A5A36] font-semibold">
                    Tap badge to update
                  </span>
                </div>

                <div className="space-y-3">
                  {state.orders.slice(0, 5).map((order) => (
                    <div
                      key={order.id}
                      className="rounded-2xl border border-[#EBE4DC] bg-[#FAF8F5]/60 p-4 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#8C8076]">{order.id}</p>
                        <p className="font-bold text-sm text-[#1E1916] mt-0.5 truncate">
                          {order.customer}
                        </p>
                        <p className="text-xs text-[#6E645C] truncate">{order.itemsSummary}</p>
                        {order.paymentMethod && (
                          <p className="text-xs text-[#8A5A36] mt-1">
                            {order.paymentMethod} • {order.paymentStatus}
                          </p>
                        )}
                        <p className="font-extrabold text-sm text-[#1E1916] mt-1.5">
                          {SecurityService.formatCurrency(order.total)}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          dispatch({ type: 'CYCLE_ORDER_STATUS', payload: order.id });
                          notify(`Order ${order.id} status updated`);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-transform active:scale-95 ${statusBadgeClass(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl border border-[#EBE4DC] overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EBE4DC] bg-[#FAF8F5] text-[11px] font-bold uppercase tracking-wider text-[#6E645C]">
                    <th className="py-3.5 px-5">Order ID</th>
                    <th className="py-3.5 px-5">Customer</th>
                    <th className="py-3.5 px-5">Items</th>
                    <th className="py-3.5 px-5">Location</th>
                    <th className="py-3.5 px-5">Total</th>
                    <th className="py-3.5 px-5">Payment</th>
                    <th className="py-3.5 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBE4DC] text-sm">
                  {state.orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-[#FAF8F5]/70">
                      <td className="py-4 px-5 font-bold text-[#8A5A36]">{ord.id}</td>
                      <td className="py-4 px-5 font-semibold text-[#1E1916]">{ord.customer}</td>
                      <td className="py-4 px-5 text-[#5C534B]">{ord.itemsSummary}</td>
                      <td className="py-4 px-5 text-xs font-medium text-[#6E645C]">{ord.table}</td>
                      <td className="py-4 px-5 font-extrabold text-[#1E1916]">
                        {SecurityService.formatCurrency(ord.total)}
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-semibold text-[#5C534B]">{ord.paymentMethod || 'Pay at Counter'}</p>
                        
                      </td>
                      <td className="py-4 px-5">
                        <button
                          onClick={() => dispatch({ type: 'CYCLE_ORDER_STATUS', payload: ord.id })}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${statusBadgeClass(
                            ord.status
                          )}`}
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>{ord.status}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MENU MANAGEMENT TAB */}
        {activeTab === 'menu' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 border border-[#EBE4DC] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-[#1E1916] truncate">{item.name}</p>
                    <p className="text-xs text-[#8A5A36] font-semibold">
                      {SecurityService.formatCurrency(item.price)} • {item.category}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    dispatch({ type: 'TOGGLE_MENU_AVAILABILITY', payload: item.id });
                    notify(`${item.name} marked ${item.available ? 'Sold Out' : 'Available'}`);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${
                    item.available
                      ? 'bg-[#9DB59B]/25 text-emerald-900'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {item.available ? 'In Stock' : 'Sold Out'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* RESERVATIONS TAB */}
        {activeTab === 'reservations' && (
          <div className="bg-white rounded-3xl p-6 border border-[#EBE4DC] space-y-4">
            <h2 className="font-bold text-lg text-[#1E1916]">Active Table Reservations</h2>
            <div className="divide-y divide-[#EBE4DC]">
              {state.reservations.map((res) => (
                <div
                  key={res.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-extrabold text-[#8A5A36]">{res.id}</span>
                    <h3 className="font-bold text-base text-[#1E1916]">
                      {res.guestName} — Table {res.tableId}
                    </h3>
                    <p className="text-xs text-[#6E645C]">
                      {res.date} at {res.time} • {res.guests} guest(s)
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#D5B68A]/30 text-[#73492A] text-xs font-bold">
                    {res.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STUDY TABLES TAB */}
        {activeTab === 'tables' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.tables.map((table) => (
              <div
                key={table.id}
                className="bg-white rounded-2xl p-5 border border-[#EBE4DC] flex items-center justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8076]">
                    {table.zoneLabel}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#1E1916]">
                    Table {table.id} ({table.capacity}p)
                  </h3>
                </div>
                <select
                  value={table.status}
                  onChange={(e) => {
                    dispatch({
                      type: 'UPDATE_TABLE_STATUS',
                      payload: { tableId: table.id, status: e.target.value },
                    });
                    notify(`Table ${table.id} updated to ${e.target.value}`);
                  }}
                  className="rounded-xl border border-[#EBE4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-bold capitalize text-[#1E1916]"
                >
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="occupied">Occupied</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* CUSTOMERS / SALES / SETTINGS SUMMARY TABS */}
        {(activeTab === 'customers' || activeTab === 'sales' || activeTab === 'settings') && (
          <div className="bg-white rounded-3xl p-8 border border-[#EBE4DC] text-center max-w-xl">
            <ShieldCheck className="w-10 h-10 text-[#8A5A36] mx-auto mb-3" />
            <h2 className="font-bold text-lg text-[#1E1916] capitalize">
              {activeTab} Module Active
            </h2>
            <p className="text-sm text-[#6E645C] mt-1">
              All client inputs are sanitized against XSS injection, session RBAC lock is enabled,
              and live POS orders sync directly with your dashboard metrics.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

/**
 * ============================================================================
 * 11. FOOTER & ROOT APPLICATION SHELL (src/App.jsx)
 * ============================================================================
 */
