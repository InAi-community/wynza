import { useState, useCallback } from 'react';
import { contactForm } from '@/data/siteData';
import { Button, Input, TextArea } from '@/components/ui';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const update = useCallback((field: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field as keyof FormErrors];
      return next;
    });
  }, []);

  const validate = useCallback((): boolean => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Name is required';
    if (!values.email.trim()) next.email = 'Email is required';
    else if (!EMAIL_REGEX.test(values.email)) next.email = 'Please enter a valid email';
    if (!values.message.trim()) next.message = 'Message is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [values.name, values.email, values.message]);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (status === 'submitting') return;
      if (!validate()) return;
      setStatus('submitting');
      // Local-only: simulate submit then show success
      const email = values.email;
      setTimeout(() => {
        setSubmittedEmail(email);
        setStatus('success');
        setValues({ name: '', email: '', phone: '', message: '' });
        setErrors({});
      }, 600);
    },
    [status, validate]
  );

  const c = contactForm;

  if (status === 'success') {
    return (
      <div
        className="glass-yellow rounded-2xl p-8 md:p-10 text-center border-glow"
        role="status"
        aria-live="polite"
      >
        <p className="font-raleway font-semibold text-wynza-yellow text-lg mb-2">{c.successMessage}</p>
        <p className="font-inter text-sm text-white/60">
          We’ll reply to <strong className="text-white/80">{submittedEmail || 'your email'}</strong>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-yellow rounded-2xl p-6 md:p-8 border-glow glow-yellow"
      noValidate
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <Input
          id="contact-name"
          type="text"
          label={c.fields.name.label}
          placeholder={c.fields.name.placeholder}
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
          error={errors.name}
          required
          autoComplete="name"
          disabled={status === 'submitting'}
        />
        <Input
          id="contact-email"
          type="email"
          label={c.fields.email.label}
          placeholder={c.fields.email.placeholder}
          value={values.email}
          onChange={(e) => update('email', e.target.value)}
          error={errors.email}
          required
          autoComplete="email"
          disabled={status === 'submitting'}
        />
      </div>
      <div className="mb-5">
        <Input
          id="contact-phone"
          type="tel"
          label={c.fields.phone.label}
          placeholder={c.fields.phone.placeholder}
          value={values.phone}
          onChange={(e) => update('phone', e.target.value)}
          autoComplete="tel"
          disabled={status === 'submitting'}
        />
      </div>
      <div className="mb-6">
        <TextArea
          id="contact-message"
          label={c.fields.message.label}
          placeholder={c.fields.message.placeholder}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          error={errors.message}
          required
          rows={4}
          disabled={status === 'submitting'}
        />
      </div>
      {status === 'error' && (
        <p className="mb-4 font-inter text-sm text-red-400" role="alert">
          {c.errorMessage}
        </p>
      )}
      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : c.submitLabel}
      </Button>
    </form>
  );
}
