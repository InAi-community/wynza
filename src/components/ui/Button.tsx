import { type ButtonHTMLAttributes, type ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  asChild?: false;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-cloud-blue text-wynza-black font-bold hover:bg-cloud-blue-hover transition-all duration-200 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]',
  secondary:
    'glass border border-white/10 text-white font-semibold rounded-button hover:border-wynza-yellow/40 hover:bg-white/5 transition-all duration-200',
  ghost:
    'bg-transparent border border-transparent text-white font-semibold rounded-button hover:bg-white/5 hover:border-white/10 transition-all duration-200',
};

export default function Button({
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-raleway text-sm px-7 py-3.5 rounded-button disabled:opacity-50 disabled:pointer-events-none';
  const styles = variantStyles[variant];
  return (
    <button
      type={type}
      className={`${base} ${styles} ${className}`.trim()}
      disabled={disabled}
      {...props}
    />
  );
}
