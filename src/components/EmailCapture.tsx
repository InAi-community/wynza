import { useState, useCallback } from 'react';
import { emailCapture } from '@/data/siteData';
import { Button, Input } from '@/components/ui';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailCapture() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError('');
      if (!email.trim()) {
        setError('Email is required');
        return;
      }
      if (!EMAIL_REGEX.test(email)) {
        setError('Please enter a valid email');
        return;
      }
      setStatus('submitting');
      setTimeout(() => {
        setStatus('success');
        setEmail('');
      }, 500);
    },
    [email]
  );

  const c = emailCapture;

  if (status === 'success') {
    return (
      <p className="font-inter text-sm text-wynza-yellow/90 mt-4" role="status" aria-live="polite">
        {c.successMessage}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-8">
      <div className="flex-1 min-w-0">
        <Input
          id="email-capture"
          type="email"
          placeholder={c.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          error={error}
          disabled={status === 'submitting'}
          wrapperClassName="mb-0"
          className="w-full"
          aria-label={c.placeholder}
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        disabled={status === 'submitting'}
        className="sm:self-end shrink-0"
      >
        {status === 'submitting' ? '…' : c.buttonLabel}
      </Button>
    </form>
  );
}
