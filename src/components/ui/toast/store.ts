import React from 'react';

export type ToastVariant = 'default' | 'destructive' | 'success' | 'info' | 'warning';
export type ToastPosition = 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';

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

type Listener = (state: State) => void;

const listeners = new Set<Listener>();

const broadcast = () => {
  for (const listener of listeners) {
    listener(memoryState);
  }
};

const reducer = (state: State, action: ToastAction): State => {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [{ ...action.toast, open: true }, ...state.toasts],
      };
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
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return state;
};
