'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { useState } from 'react';

const ENQUIRY_ENDPOINT = '/api/enquiry';

interface CtaInputFormProps {
  btnClass?: string;
  ctaBtnText?: string;
  inputFieldClass?: string;
  inputType?: 'email' | 'tel';
  inputPlaceholder?: string;
}

const CtaInputForm = ({
  btnClass,
  ctaBtnText = 'Get Started',
  inputFieldClass,
  inputType = 'email',
  inputPlaceholder = 'Enter your email address',
}: CtaInputFormProps) => {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: 'Website CTA enquiry',
          email: inputType === 'email' ? value : 'cta@digiinfusion.local',
          phone: inputType === 'tel' ? value : '',
          description: 'Enquiry submitted from a homepage call-to-action.',
        }),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) {
        setValue('');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <RevealAnimation delay={0.4}>
        <p className="text-primary-500 font-medium text-center">✓ Thanks! We&apos;ll be in touch shortly.</p>
      </RevealAnimation>
    );
  }

  return (
    <RevealAnimation delay={0.4}>
      <div className="flex flex-col items-center gap-2">
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-start gap-3 md:flex-row" aria-label="cta-form">
          <input
            type={inputType}
            name={inputType === 'tel' ? 'phone' : 'email'}
            id={inputType === 'tel' ? 'userPhone' : 'userEmail'}
            placeholder={inputPlaceholder}
            required
            value={value}
            onChange={e => setValue(e.target.value)}
            className={cn(
              'placeholder:text-muted-foreground text-secondary border-secondary  focus-visible:outline-stroke-7 focus:border-primary-400  h-12 w-[85%] rounded-full border bg-transparent px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none focus-visible:outline-1 md:w-[430px] lg:w-[340px]',
              inputFieldClass,
            )}
            aria-label="cta-input"
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className={cn('btn btn-md btn-primary hover:btn-secondary  h-12 w-[85%] md:w-auto disabled:opacity-60 disabled:cursor-not-allowed', btnClass)}
            aria-label="cta-button">
            <span>{status === 'submitting' ? 'Sending…' : ctaBtnText}</span>
          </button>
        </form>
        {status === 'error' && (
          <p className="text-red-700 text-sm text-center">
            Please email <a className="underline" href="mailto:hello@digiinfusion.com">hello@digiinfusion.com</a> or use <a className="underline" href="https://wa.me/918928166954">WhatsApp</a>.
          </p>
        )}
      </div>
    </RevealAnimation>
  );
};

CtaInputForm.displayName = 'CtaInputForm';
export default CtaInputForm;
