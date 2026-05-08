import { createContext, useContext, useReducer,useEffect } from 'react';

// ─── Initial State ───────────────────────────────────────────────────────────

const initialState = {
  bookings: [],
  loadingState: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  error: null,
  filters: {
    status: 'all',
    roomType: 'all',
    source: 'all',
  },
  selection: null, // { start: Date, end: Date } | null
  currentMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  dragState: {
    isDragging: false,
    dragStart: null,
    dragCurrent: null,
  },
};

// ─── Reducer ─────────────────────────────────────────────────────────────────

function appReducer(state, action) {
  switch (action.type) {

    case 'SET_LOADING':
      return { ...state, loadingState: action.payload };

    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload, loadingState: 'success' };

    case 'SET_ERROR':
      return { ...state, error: action.payload, loadingState: 'error' };

    case 'NAVIGATE_MONTH': {
      const current = state.currentMonth;
      let next;
      if (action.payload === 'prev') {
        next = new Date(current.getFullYear(), current.getMonth() - 1, 1);
      } else if (action.payload === 'next') {
        next = new Date(current.getFullYear(), current.getMonth() + 1, 1);
      } else if (action.payload === 'today') {
        next = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      }
      return { ...state, currentMonth: next, selection: null };
    }

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
      };

    case 'DRAG_START':
      return {
        ...state,
        dragState: { isDragging: true, dragStart: action.payload, dragCurrent: action.payload },
        selection: null,
      };

    case 'DRAG_MOVE':
      return {
        ...state,
        dragState: { ...state.dragState, dragCurrent: action.payload },
      };

    case 'DRAG_END': {
      const { dragStart, dragCurrent } = state.dragState;
      if (!dragStart || !dragCurrent) return state;
      const start = dragStart < dragCurrent ? dragStart : dragCurrent;
      const end = dragStart < dragCurrent ? dragCurrent : dragStart;
      return {
        ...state,
        selection: { start, end },
        dragState: { isDragging: false, dragStart: null, dragCurrent: null },
      };
    }

    case 'CLEAR_SELECTION':
      return { ...state, selection: null };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AppProvider({ children }) {
      const [state, dispatch] = useReducer(appReducer, initialState);
    useEffect(() => {
      async function loadBookings() {
        dispatch({ type: 'SET_LOADING', payload: 'loading' });

        try {
          const response = await fetch('/bookings.json');

          if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);

          const data = await response.json();
          
          dispatch({ type: 'SET_BOOKINGS', payload: data });
        } catch (err) {
          dispatch({ type: 'SET_ERROR', payload: err.message });
        }
      }

      loadBookings();
    }, []);
    
    
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used inside AppProvider');
  return context;
}