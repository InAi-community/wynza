import { type TextareaHTMLAttributes, forwardRef } from 'react';
import Label from './Label';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  wrapperClassName?: string;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  {
    id,
    label,
    error,
    hint,
    required,
    wrapperClassName = '',
    className = '',
    rows = 4,
    ...props
  },
  ref
) {
  const textareaStyles = [
    'w-full rounded-input px-4 py-3 font-inter text-sm text-white placeholder-white/30 resize-y min-h-[100px]',
    'transition-all duration-200',
    'bg-[var(--input-bg)] border border-[var(--input-border)]',
    'focus:outline-none focus:ring-2 focus:ring-[var(--input-focus-ring)] focus:border-wynza-yellow/30',
    'focus:shadow-[0_0_20px_rgba(56,189,248,0.08)]',
  ].join(' ');
  const errorStyles = error ? 'border-[var(--input-error-border)] focus:ring-red-500/50' : '';

  return (
    <div className={wrapperClassName}>
      {label && (
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
      )}
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${textareaStyles} ${errorStyles} ${className}`.trim()}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 font-inter text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 font-inter text-xs text-white/40">
          {hint}
        </p>
      )}
    </div>
  );
});

export default TextArea;
