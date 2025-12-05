"use client";

import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { ToastProps as ToastData, ToastPosition } from './store';
import { dispatch } from './store';
import { FaCircleExclamation, FaCircleCheck, FaCircleInfo, FaTriangleExclamation } from 'react-icons/fa6';
import { HiX } from 'react-icons/hi';

const toastVariants = cva(
  'w-full max-w-sm overflow-hidden border rounded-lg shadow-lg flex items-start gap-3 pointer-events-auto p-3',
  {
    variants: {
      variant: {
        default: 'bg-background-900 border-background-600 text-foreground-200',
        destructive: 'bg-danger-50 border-danger-500/50 text-danger-900',
        success: 'bg-success-50 border-success-500/50 text-success-900',
        info: 'bg-info-50 border-info-500/50 text-info-900',
        warning: 'bg-warning-50 border-warning-500/50 text-warning-900',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const titleVariants = cva('font-semibold', {
  variants: {
    variant: {
      default: 'text-foreground-50',
      destructive: 'text-danger-950',
      success: 'text-success-950',
      info: 'text-info-950',
      warning: 'text-warning-950',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const descriptionVariants = cva('text-sm mt-1', {
  variants: {
    variant: {
      default: 'text-foreground-300',
      destructive: 'text-danger-950',
      success: 'text-success-950',
      info: 'text-info-950',
      warning: 'text-warning-950',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const closeButtonVariants = cva('p-2 cursor-pointer rounded-md flex-shrink-0 transition-colors focus:outline-none -mr-2 -mt-2', {
  variants: {
    variant: {
      default: 'hover:bg-background-700 text-foreground-300 hover:text-foreground-50',
      destructive: 'hover:bg-danger-500/30 text-danger-900 hover:text-danger-950',
      success: 'hover:bg-success-500/30 text-success-900 hover:text-success-950',
      info: 'hover:bg-info-500/30 text-info-900 hover:text-info-950',
      warning: 'hover:bg-warning-500/30 text-warning-600 hover:text-warning-950',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const toastIcons = {
  destructive: <FaCircleExclamation className="w-5 h-5 text-danger-800 flex-shrink-0" />,
  success: <FaCircleCheck className="w-5 h-5 text-success-800 flex-shrink-0" />,
  info: <FaCircleInfo className="w-5 h-5 text-info-800 flex-shrink-0" />,
  warning: <FaTriangleExclamation className="w-5 h-5 text-warning-800 flex-shrink-0" />,
  default: null,
};

interface ToastComponentProps {
  toast: ToastData;
}

export const Toast = forwardRef<HTMLLIElement, ToastComponentProps>(function Toast({ toast }, ref) {
  const innerRef = useRef<HTMLLIElement>(null);
  useImperativeHandle(ref, () => innerRef.current!);

  const { id, title, description, jsx, variant = 'default', duration = 5000, onDismiss, position = 'bottom-left' } = toast;
  const isTop = position.startsWith('top');

  const handleDismiss = () => {
    if (!innerRef.current) return;

    gsap.to(innerRef.current, {
      opacity: 0,
      y: isTop ? -40 : 40,
      height: 0,
      marginTop: 0,
      marginBottom: 0,
      padding: 0,
      duration: 0.4,
      ease: 'power3.in',
      onComplete: () => {
        onDismiss?.();
        dispatch({ type: 'DISMISS_TOAST', toastId: id });
      },
    });
  };

  // Auto dismiss
  React.useEffect(() => {
    if (duration === Infinity) return;
    const t = setTimeout(handleDismiss, duration);
    return () => clearTimeout(t);
  }, [duration]);

  // Note: Entry animation is coordinated with layout system in toaster.tsx
  // The layout system handles the spawn animation (fromTo with direction-aware positioning)
  // This fade-in provides initial opacity before layout animation takes over

  const icon = toastIcons[variant as keyof typeof toastIcons];

  return (
    <li
      ref={innerRef}
      className={cn(toastVariants({ variant }), 'origin-center')}
      style={{ willChange: 'transform, opacity, height' }}
    >
      {icon && <div className="flex-shrink-0 mt-0.5">{icon}</div>}
      <div className="flex-1 min-w-0">
        {jsx || (
          <>
            {title && <h4 className={titleVariants({ variant })}>{title}</h4>}
            {description && <p className={descriptionVariants({ variant })}>{description}</p>}
          </>
        )}
      </div>
      <button
        onClick={handleDismiss}
        className={closeButtonVariants({ variant })}
        aria-label="Dismiss"
      >
        <HiX className="w-4 h-4" />
      </button>
    </li>
  );
});


