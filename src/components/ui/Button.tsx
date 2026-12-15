import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-display font-bold uppercase tracking-[0.08em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px',
  {
    variants: {
      variant: {
        gold: 'bg-navy-950 text-white hover:bg-gold focus-visible:ring-gold focus-visible:ring-offset-white',
        outline: 'border border-white/35 text-white hover:border-white hover:bg-white hover:text-navy-950 focus-visible:ring-white focus-visible:ring-offset-navy-950',
        navy: 'bg-navy-900 text-white hover:bg-navy-700 focus-visible:ring-royal',
        'outline-dark': 'border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white focus-visible:ring-royal',
      },
      size: {
        md: 'h-11 px-5 text-[12px]',
        lg: 'h-[52px] px-7 text-[13px]',
      },
    },
    defaultVariants: { variant: 'gold', size: 'md' },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = 'Button';

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn('h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-1', className)} aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
