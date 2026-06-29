import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { type ReactNode, type HTMLAttributes } from 'react';

export interface PromoBannerProps extends HTMLAttributes<HTMLDivElement> {
  message: ReactNode;
  onDismiss?: () => void;
}

export function PromoBanner({
  message,
  onDismiss,
  className,
  ...props
}: PromoBannerProps) {
  return (
    <div className={clsx('bg-indigo-600 py-2', className)} {...props}>
      <div className="container mx-auto px-4 flex items-center justify-center relative">
        <p className="text-white text-center text-sm">{message}</p>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss promotion"
            className="absolute right-4 text-white/80 transition-colors hover:text-white"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

export default PromoBanner;
