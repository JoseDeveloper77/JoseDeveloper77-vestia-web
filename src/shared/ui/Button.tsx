import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'ghost' | 'link';

const BASE = 'flex w-full items-center justify-center gap-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50';
const STYLES: Record<Variant, string> = {
  primary: 'min-h-[52px] rounded-full bg-btn text-base font-bold text-plum shadow-btn',
  ghost: 'min-h-[48px] rounded-full border-[1.5px] border-pink-soft bg-card text-sm text-pink',
  link: 'min-h-[44px] text-sm text-purple',
};

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={`${BASE} ${STYLES[variant]} ${className}`} {...props} />;
}
