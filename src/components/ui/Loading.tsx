import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <Loader2 className={`animate-spin text-primary-600 ${sizes[size]} ${className}`} />
  );
}

export function LoadingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white dark:bg-secondary-950">
      <div className="text-center">
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-secondary-600 dark:text-secondary-400">Loading...</p>
      </div>
    </div>
  );
}

export function LoadingCard() {
  return (
    <div className="animate-pulse bg-white dark:bg-secondary-900 rounded-2xl border border-secondary-200 dark:border-secondary-800 p-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-secondary-200 dark:bg-secondary-800 rounded-xl" />
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-secondary-200 dark:bg-secondary-800 rounded w-3/4" />
          <div className="h-3 bg-secondary-200 dark:bg-secondary-800 rounded w-1/2" />
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <div className="h-3 bg-secondary-200 dark:bg-secondary-800 rounded" />
        <div className="h-3 bg-secondary-200 dark:bg-secondary-800 rounded w-5/6" />
        <div className="h-3 bg-secondary-200 dark:bg-secondary-800 rounded w-4/6" />
      </div>
    </div>
  );
}
