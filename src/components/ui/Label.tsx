import { type LabelHTMLAttributes } from 'react';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export default function Label({
  htmlFor,
  required,
  children,
  className = '',
  ...props
}: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`font-raleway font-semibold text-sm text-white/90 block mb-1.5 ${className}`.trim()}
      {...props}
    >
      {children}
      {required && <span className="text-wynza-yellow/80 ml-0.5" aria-hidden>*</span>}
    </label>
  );
}
