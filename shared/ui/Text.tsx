import type { ReactNode } from 'react';

const variants = {
  h1: 'text-[32px] font-bold leading-tight text-neutral-900',
  h2: 'text-[22px] font-semibold leading-snug text-neutral-900',
  h3: 'text-[18px] font-semibold leading-snug text-neutral-900',
  body: 'text-[16px] font-normal leading-normal text-neutral-700',
  menu: 'text-[16px] font-semibold text-white',
  metric: 'text-[28px] font-bold leading-none tabular-nums text-white',
  caption: 'text-[14px] font-normal text-neutral-500',
  not_found: 'text-[72px] font-bold leading-tight text-neutral-900',
};

interface TextProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  className?: string;
}

export function Text({
  children,
  variant = 'body',
  as: Component = 'span',
  className = '',
}: TextProps) {
  return <Component className={`${variants[variant]} ${className}`}>{children}</Component>;
}
