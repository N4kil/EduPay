import type { ReactNode } from 'react';

const variants = {
  h1: 'text-[32px] font-bold leading-tight',
  h2: 'text-[22px] font-semibold leading-snug',
  h3: 'text-[18px] font-semibold leading-snug',
  body: 'text-[16px] font-normal leading-normal',
  menu: 'text-[16px] font-semibold',
  metric: 'text-[28px] font-bold leading-none tabular-nums',
  caption: 'text-[14px] font-normal',
  not_found: 'text-[72px] font-bold leading-tight',
};

const tones = {
  light: {
    primary: 'text-white',
    secondary: 'text-white/80',
    muted: 'text-white/65',
  },
  dark: {
    primary: 'text-neutral-900',
    secondary: 'text-neutral-700',
    muted: 'text-neutral-500',
  },
};

type Variant = keyof typeof variants;
type Tone = keyof typeof tones;

const defaultToneByVariant: Record<Variant, Tone> = {
  h1: 'light',
  h2: 'light',
  h3: 'light',
  body: 'light',
  menu: 'light',
  metric: 'dark',
  caption: 'light',
  not_found: 'light',
};

function getToneLevel(variant: Variant): keyof (typeof tones)['light'] {
  if (variant === 'body') return 'secondary';
  if (variant === 'caption') return 'muted';
  return 'primary';
}

interface TextProps {
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  className?: string;
}

export function Text({
  children,
  variant = 'body',
  tone = defaultToneByVariant[variant],
  as: Component = 'span',
  className = '',
}: TextProps) {
  const color = tones[tone][getToneLevel(variant)];

  return <Component className={`${variants[variant]} ${color} ${className}`}>{children}</Component>;
}
