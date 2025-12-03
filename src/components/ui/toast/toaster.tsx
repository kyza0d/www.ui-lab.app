"use client";

import React from 'react';
import { useToastStore, ToastPosition } from './store';
import { Toast } from './toast';

const positionConfig: Record<ToastPosition, { top?: string; bottom?: string; left?: string; right?: string; alignItems: string }> = {
  'top-left': { top: '1.5rem', left: '1.5rem', alignItems: 'items-start' },
  'top': { top: '1.5rem', left: '50%', alignItems: 'items-center', right: '50%' },
  'top-right': { top: '1.5rem', right: '1.5rem', alignItems: 'items-end' },
  'bottom-left': { bottom: '1.5rem', left: '1.5rem', alignItems: 'items-start' },
  'bottom': { bottom: '1.5rem', left: '50%', alignItems: 'items-center', right: '50%' },
  'bottom-right': { bottom: '1.5rem', right: '1.5rem', alignItems: 'items-end' },
};

const ToastContainer: React.FC<{ position: ToastPosition; toasts: React.ComponentProps<typeof Toast>['toast'][] }> = ({ position, toasts }) => {
  const config = positionConfig[position];
  const style: React.CSSProperties = {
    position: 'fixed',
    zIndex: 200,
    pointerEvents: 'none',
    ...(config.top && { top: config.top }),
    ...(config.bottom && { bottom: config.bottom }),
    ...(config.left && { left: config.left }),
    ...(config.right && { right: config.right }),
    ...(position === 'top' && { transform: 'translateX(-50%)' }),
    ...(position === 'bottom' && { transform: 'translateX(-50%)' }),
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    maxWidth: '22rem',
    width: '100%',
  };

  const alignClass = config.alignItems;

  return (
    <ol className={`flex flex-col gap-2 ${alignClass}`} style={style}>
      {toasts.map((toast) => (
        <div key={toast.id} className="w-full">
          <Toast toast={toast} />
        </div>
      ))}
    </ol>
  );
};

export const Toaster = () => {
  const { toasts } = useToastStore();
  const positions: ToastPosition[] = ['top-left', 'top', 'top-right', 'bottom-left', 'bottom', 'bottom-right'];

  return (
    <>
      {positions.map((position) => {
        const positionToasts = toasts.filter((toast) => (toast.position || 'bottom-left') === position);
        if (positionToasts.length === 0) return null;
        return <ToastContainer key={position} position={position} toasts={positionToasts} />;
      })}
    </>
  );
};
