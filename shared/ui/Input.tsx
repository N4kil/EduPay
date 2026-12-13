'use client'

import { ComponentPropsWithRef, ReactNode } from "react";
import { Text } from "./Text";

interface InputProps extends ComponentPropsWithRef<'input'> {
  label?: string;
  error?: string;
  rightSlot?: ReactNode;
}

export function Input({ label, error, rightSlot, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label><Text variant="caption">{label}</Text></label>}

      <div className="relative flex items-center">
        <input
          className={`w-full rounded-md border px-3 py-2 text-sm outline-none ${
            rightSlot ? 'pr-9' : ''
          } ${error ? 'border-red-500' : 'border-gray-300 focus:border-blue-500'} ${className}`}
          {...props}
        />
        {rightSlot && <div className="absolute right-3">{rightSlot}</div>}
      </div>

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
