import { cn } from '../lib/utils';

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="skeleton" className={cn('bg-accent h-8 w-full animate-pulse rounded-control', className)} {...props} />;
}

export { Skeleton };
