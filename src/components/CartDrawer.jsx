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
  CreditCard,
  Banknote,
  WalletCards,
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
import { SecurityService } from '../lib/security';

function DemoQrCode({ method }) {
  const activeCells = new Set();

  for (let row = 0; row < 21; row += 1) {
    for (let column = 0; column < 21; column += 1) {
      const seed = (row * 17 + column * 31 + method.length * 13) % 29;
      if (seed < 12) activeCells.add(`${row}-${column}`);
    }
  }

  const isFinderCell = (row, column) => {
    const blocks = [
      [2, 2],
      [2, 18],
      [18, 2],
    ];
    return blocks.some(([centerRow, centerColumn]) => (
      Math.abs(row - centerRow) <= 3 &&
      Math.abs(column - centerColumn) <= 3 &&
      (Math.abs(row - centerRow) === 3 ||
        Math.abs(column - centerColumn) === 3 ||
        (Math.abs(row - centerRow) <= 1 && Math.abs(column - centerColumn) <= 1))
    ));
  };

  return (
    <div className="mt-3 rounded-2xl border border-[#EBE4DC] bg-white p-3 text-center">
      <div className="mx-auto rounded-xl bg-white p-2 shadow-sm" style={{ width: 184 }}>
        <svg
          viewBox="0 0 21 21"
          width="168"
          height="168"
          role="img"
          aria-label={`Demo QR code for ${method}`}
          className="block"
        >
          <rect width="21" height="21" fill="#fff" />
          {Array.from({ length: 21 * 21 }).map((_, index) => {
            const row = Math.floor(index / 21);
            const column = index % 21;
            const filled = isFinderCell(row, column) || activeCells.has(`${row}-${column}`);
            return filled ? (
              <rect key={index} x={column} y={row} width="1" height="1" fill="#1E1916" />
            ) : null;
          })}
        </svg>
      </div>
      <p className="mt-2 text-xs font-bold text-[#1E1916]">{method} QR demo</p>
      <p className="mt-0.5 text-[11px] text-[#8C8076]">
        Display only — this QR code does not process payments
      </p>
    </div>
  );
}

export function CartDrawer() {
  const { state, dispatch, notify } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [diningOption, setDiningOption] = useState('Counter Pickup');
  const [paymentType, setPaymentType] = useState('counter');
  const [onlineMethod, setOnlineMethod] = useState('GCash');
  const [formError, setFormError] = useState('');

  const subtotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.cart]
  );

  if (!state.isCartOpen) return null;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const validation = SecurityService.validateGuestName(customerName || 'Walk-in Guest');
    if (!validation.valid) {
      setFormError(validation.error);
      return;
    }
    setFormError('');

    const orderNumber = `#${Math.floor(1025 + Math.random() * 900)}`;
    const itemsSummary = state.cart
      .map((i) => (i.quantity > 1 ? `${i.name} × ${i.quantity}` : i.name))
      .join(', ');

    const newOrder = {
      id: orderNumber,
      customer: validation.value,
      itemsSummary,
      total: subtotal,
      status: 'Preparing',
      table: SecurityService.sanitizeText(diningOption, 30),
      paymentType: paymentType === 'online' ? 'Online Payment' : 'Over the Counter',
      paymentMethod: paymentType === 'online' ? onlineMethod : 'Pay at Counter',
      paymentStatus: paymentType === 'online' ? 'Awaiting Confirmation' : 'Unpaid',
      time: 'Just now',
    };

    dispatch({ type: 'PLACE_ORDER', payload: { order: newOrder } });
    setCustomerName('');
    notify(`Order ${orderNumber} placed! Sent to kitchen.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => dispatch({ type: 'TOGGLE_CART', payload: false })}
        className="backdrop-enter fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Your Order Bag"
        className="drawer-enter relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col shadow-2xl border-l border-[#EBE4DC]"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#EBE4DC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F2ECE4] text-[#8A5A36] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base text-[#1E1916]">Your Order Bag</h2>
              <p className="text-xs text-[#6E645C]">Freshly cooked to order</p>
            </div>
          </div>
          <button
            onClick={() => dispatch({ type: 'TOGGLE_CART', payload: false })}
            className="w-9 h-9 rounded-full hover:bg-[#F2ECE4] flex items-center justify-center text-[#5C534B]"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {state.cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-[#F2ECE4] text-[#8A5A36] flex items-center justify-center mb-4">
                <Coffee className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-[#1E1916] text-base">Your bag is empty</h3>
              <p className="text-sm text-[#6E645C] mt-1 max-w-xs">
                Add a hot Silog meal or freshly brewed coffee to fuel your study session.
              </p>
            </div>
          ) : (
            state.cart.map((item, index) => (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 45}ms` }}
                className="item-enter bg-white rounded-2xl p-3.5 border border-[#EBE4DC] shadow-2xs flex items-center gap-3.5 hover:border-[#8A5A36]/25 hover:shadow-sm transition-[border-color,box-shadow] duration-300"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#F2ECE4]"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-[#1E1916] truncate">{item.name}</h4>
                  <p className="text-xs text-[#8A5A36] font-semibold mt-0.5">
                    {SecurityService.formatCurrency(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_CART_QTY',
                          payload: { id: item.id, delta: -1 },
                        })
                      }
                      className="w-7 h-7 rounded-lg bg-[#F2ECE4] hover:bg-[#E5DCD0] flex items-center justify-center text-[#1E1916]"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_CART_QTY',
                          payload: { id: item.id, delta: 1 },
                        })
                      }
                      className="w-7 h-7 rounded-lg bg-[#F2ECE4] hover:bg-[#E5DCD0] flex items-center justify-center text-[#1E1916]"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between self-stretch">
                  <button
                    onClick={() => dispatch({ type: 'REMOVE_CART_ITEM', payload: item.id })}
                    className="text-[#9A8F86] hover:text-rose-600 p-1"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-sm text-[#1E1916]">
                    {SecurityService.formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Checkout Footer */}
        {state.cart.length > 0 && (
          <form
            onSubmit={handlePlaceOrder}
            className="p-6 bg-white border-t border-[#EBE4DC] space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6E645C] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Maria Santos"
                  className="w-full rounded-xl border border-[#EBE4DC] bg-[#FAF8F5] px-3 py-2 text-sm text-[#1E1916] focus:outline-none focus:border-[#8A5A36]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6E645C] mb-1">
                  Serving Option
                </label>
                <select
                  value={diningOption}
                  onChange={(e) => setDiningOption(e.target.value)}
                  className="w-full rounded-xl border border-[#EBE4DC] bg-[#FAF8F5] px-3 py-2 text-sm text-[#1E1916] focus:outline-none focus:border-[#8A5A36]"
                >
                  <option value="Counter Pickup">Counter Pickup</option>
                  {state.tables.map((t) => (
                    <option key={t.id} value={`Table ${t.id}`}>
                      Table {t.id} ({t.capacity}p)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset>
              <legend className="block text-[11px] font-bold uppercase tracking-wider text-[#6E645C] mb-2">
                Payment
              </legend>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentType('online')}
                  aria-pressed={paymentType === 'online'}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-bold transition-all ${
                    paymentType === 'online'
                      ? 'border-[#8A5A36] bg-[#F2ECE4] text-[#8A5A36]'
                      : 'border-[#EBE4DC] bg-[#FAF8F5] text-[#5C534B] hover:border-[#CDBDAA]'
                  }`}
                >
                  <WalletCards className="w-4 h-4" />
                  Online
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentType('counter')}
                  aria-pressed={paymentType === 'counter'}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-bold transition-all ${
                    paymentType === 'counter'
                      ? 'border-[#8A5A36] bg-[#F2ECE4] text-[#8A5A36]'
                      : 'border-[#EBE4DC] bg-[#FAF8F5] text-[#5C534B] hover:border-[#CDBDAA]'
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  Over the Counter
                </button>
              </div>

              {paymentType === 'online' ? (
                <>
                  <div className="mt-3">
                    <p className="text-xs text-[#6E645C] mb-2">Choose an online payment method</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'GCash', icon: WalletCards },
                        { label: 'Maya', icon: CreditCard },
                        { label: 'Card', icon: CreditCard },
                      ].map(({ label, icon: Icon }) => (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setOnlineMethod(label)}
                          aria-pressed={onlineMethod === label}
                          className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-bold ${
                            onlineMethod === label
                              ? 'border-[#8A5A36] bg-white text-[#8A5A36]'
                              : 'border-[#EBE4DC] bg-[#FAF8F5] text-[#6E645C]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <DemoQrCode method={onlineMethod} />
                </>
              ) : (
                <p className="mt-3 rounded-xl bg-[#FAF8F5] border border-[#EBE4DC] px-3 py-2.5 text-xs text-[#6E645C]">
                  Pay in cash or by card when you collect your order.
                </p>
              )}
            </fieldset>

            {formError && (
              <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {formError}
              </p>
            )}

            <div className="flex items-center justify-between pt-1">
              <span className="text-sm text-[#6E645C]">Total Amount</span>
              <span className="text-xl font-extrabold text-[#1E1916]">
                {SecurityService.formatCurrency(subtotal)}
              </span>
            </div>

            <button
              type="submit"
              className="btn-sheen w-full py-3.5 rounded-xl bg-[#8A5A36] hover:bg-[#73492A] active:scale-[0.99] text-white font-bold text-xs uppercase tracking-widest shadow-md hover:shadow-lg"
            >
              Place Order • {SecurityService.formatCurrency(subtotal)}
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}

/**
 * ============================================================================
 * 6. PAGE 1: HOME PAGE (src/pages/HomePage.jsx)
 * ============================================================================
 */
