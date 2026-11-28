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
  INITIAL_MENU_ITEMS,
  INITIAL_TABLES,
  INITIAL_ORDERS,
  INITIAL_RESERVATIONS,
} from '../data/catalog';

export const StoreContext = createContext(null);

const initialState = {
  activePage: 'home',
  isMobileNavOpen: false,
  isCartOpen: false,
  cart: [],
  menuItems: INITIAL_MENU_ITEMS,
  tables: INITIAL_TABLES,
  orders: INITIAL_ORDERS,
  reservations: INITIAL_RESERVATIONS,
  todaySales: 8450,
  ordersCountToday: 126,
  isAdminAuthenticated: false,
  pinAttempts: 0,
  lockoutUntil: null,
  toasts: [],
};

function storeReducer(state, action) {
  switch (action.type) {
    case 'NAVIGATE':
      return {
        ...state,
        activePage: action.payload,
        isMobileNavOpen: false,
      };
    case 'TOGGLE_MOBILE_NAV':
      return {
        ...state,
        isMobileNavOpen: action.payload ?? !state.isMobileNavOpen,
      };
    case 'TOGGLE_CART':
      return {
        ...state,
        isCartOpen: action.payload ?? !state.isCartOpen,
      };
    case 'ADD_TO_CART': {
      const existing = state.cart.find((i) => i.id === action.payload.id);
      const updatedCart = existing
        ? state.cart.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...state.cart, { ...action.payload, quantity: 1 }];
      return { ...state, cart: updatedCart };
    }
    case 'UPDATE_CART_QTY': {
      const updatedCart = state.cart
        .map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + action.payload.delta }
            : item
        )
        .filter((item) => item.quantity > 0);
      return { ...state, cart: updatedCart };
    }
    case 'REMOVE_CART_ITEM':
      return {
        ...state,
        cart: state.cart.filter((i) => i.id !== action.payload),
      };
    case 'PLACE_ORDER': {
      const { order } = action.payload;
      return {
        ...state,
        cart: [],
        isCartOpen: false,
        orders: [order, ...state.orders],
        todaySales: state.todaySales + order.total,
        ordersCountToday: state.ordersCountToday + 1,
      };
    }
    case 'CYCLE_ORDER_STATUS': {
      const flow = ['Preparing', 'Ready', 'Completed'];
      const updatedOrders = state.orders.map((ord) => {
        if (ord.id !== action.payload) return ord;
        const nextIdx = (flow.indexOf(ord.status) + 1) % flow.length;
        return { ...ord, status: flow[nextIdx] };
      });
      return { ...state, orders: updatedOrders };
    }
    case 'CREATE_RESERVATION': {
      const { reservation } = action.payload;
      const updatedTables = state.tables.map((t) =>
        t.id === reservation.tableId ? { ...t, status: 'reserved' } : t
      );
      return {
        ...state,
        tables: updatedTables,
        reservations: [reservation, ...state.reservations],
      };
    }
    case 'UPDATE_TABLE_STATUS': {
      const { tableId, status } = action.payload;
      return {
        ...state,
        tables: state.tables.map((t) => (t.id === tableId ? { ...t, status } : t)),
      };
    }
    case 'TOGGLE_MENU_AVAILABILITY': {
      return {
        ...state,
        menuItems: state.menuItems.map((m) =>
          m.id === action.payload ? { ...m, available: !m.available } : m
        ),
      };
    }
    case 'AUTH_SUCCESS':
      return {
        ...state,
        isAdminAuthenticated: true,
        pinAttempts: 0,
        lockoutUntil: null,
      };
    case 'AUTH_FAIL': {
      const attempts = state.pinAttempts + 1;
      const lockoutUntil = attempts >= 5 ? Date.now() + 30000 : null;
      return {
        ...state,
        pinAttempts: attempts,
        lockoutUntil,
      };
    }
    case 'AUTH_LOCK':
      return {
        ...state,
        isAdminAuthenticated: false,
      };
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [...state.toasts.slice(-2), action.payload],
      };
    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.payload),
      };
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState);

  const notify = useCallback((message, variant = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    dispatch({ type: 'ADD_TOAST', payload: { id, message, variant } });
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: id });
    }, 3200);
  }, []);

  const navigate = useCallback((page) => {
    dispatch({ type: 'NAVIGATE', payload: page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addToCart = useCallback(
    (item) => {
      if (!item.available) {
        notify(`${item.name} is currently sold out.`, 'error');
        return;
      }
      dispatch({ type: 'ADD_TO_CART', payload: item });
      notify(`Added ${item.name} to your bag`);
    },
    [notify]
  );

  const value = useMemo(
    () => ({
      state,
      dispatch,
      notify,
      navigate,
      addToCart,
    }),
    [state, notify, navigate, addToCart]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

/**
 * ============================================================================
 * 4. SHARED UI COMPONENTS (src/components/...)
 * ============================================================================
 */
