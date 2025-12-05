import React from 'react';

export type ToastVariant = 'default' | 'destructive' | 'success' | 'info' | 'warning';
export type ToastPosition = 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';
export type ToastSpawnDirection = 'top' | 'bottom';

export interface ToastProps {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  jsx?: React.ReactNode;
  variant?: ToastVariant;
  duration?: number;
  open?: boolean;
  onDismiss?: () => void;
  position?: ToastPosition;
  action?: React.ReactNode; // Added support for action buttons
  spawnDirection?: ToastSpawnDirection; // 'top' = spawn from top pushing down, 'bottom' = spawn from bottom pushing up
}

type ToastAction =
  | { type: 'ADD_TOAST'; toast: ToastProps }
  | { type: 'UPDATE_TOAST'; toast: Partial<ToastProps> & { id: string } }
  | { type: 'CLOSE_TOAST'; toastId: string }
  | { type: 'DISMISS_TOAST'; toastId: string };

interface State {
  toasts: ToastProps[];
}

let memoryState: State = { toasts: [] };
const listeners = new Set<(state: State) => void>();

const broadcast = () => {
  listeners.forEach((listener) => listener(memoryState));
};

const reducer = (state: State, action: ToastAction): State => {
  switch (action.type) {
    case 'ADD_TOAST':
      // limit total toasts in memory to 20 to prevent leaks, but UI will limit view
      return { ...state, toasts: [action.toast, ...state.toasts].slice(0, 20) };
    case 'UPDATE_TOAST':
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      };
    case 'CLOSE_TOAST':
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toastId ? { ...t, open: false } : t
        ),
      };
    case 'DISMISS_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
    default:
      return state;
  }
};

export const dispatch = (action: ToastAction) => {
  memoryState = reducer(memoryState, action);
  broadcast();
};

export const useToastStore = () => {
  const [state, setState] = React.useState(memoryState);
  React.useEffect(() => {
    listeners.add(setState);
    return () => { listeners.delete(setState); };
  }, []);
  return state;
};
