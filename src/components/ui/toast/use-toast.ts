import { dispatch, ToastProps } from './store';

type ToastOptions = Omit<ToastProps, 'id' | 'open'>;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return `toast-${Date.now()}-${count}`;
}

const toast = (options: ToastOptions) => {
  const id = genId();
  dispatch({ type: 'ADD_TOAST', toast: { ...options, id } });
  return {
    id,
    dismiss: () => dispatch({ type: 'CLOSE_TOAST', toastId: id }),
    update: (props: Partial<ToastProps>) =>
      dispatch({ type: 'UPDATE_TOAST', toast: { ...props, id } }),
  };
};

export { toast };
