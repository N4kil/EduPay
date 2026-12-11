import type { ComponentProps } from 'react';

const variants = {
  primary:'bg-white/92 text-[#065f46] shadow-[0_8px_24px_rgba(6,78,59,0.22),inset_0_1px_0_#fff] hover:bg-white',
  secondary: 'border border-white/28 bg-white/16 text-white hover:border-white/42 hover:bg-white/26',
  active: 'border border-white bg-white/85 text-[#0f172a]',
  danger: 'border border-red-300/45 bg-red-500/24 text-white hover:bg-red-500/34',
};

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants;
}

export function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
