
'use client';

import { GA_MEASUREMENT_ID } from '@/lib/seo';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type CookieConsent = {
  analytics: boolean;
};

declare global {
  interface Window {
    dataLayer?: Object[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = 'cookie-consent';
const measurementId = GA_MEASUREMENT_ID?.trim();

const hasValidMeasurementId = Boolean(
  measurementId && /^G-[A-Z0-9]+$/i.test(measurementId)
);

const CookieBanner = () => {
  const [consent, setConsent] = useState<CookieConsent | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const storedConsent = localStorage.getItem(CONSENT_STORAGE_KEY);

    if (storedConsent) {
      try {
        const parsed: unknown = JSON.parse(storedConsent);

        if (
          parsed &&
          typeof parsed === 'object' &&
          'analytics' in parsed &&
          typeof parsed.analytics === 'boolean'
        ) {
          setConsent({ analytics: parsed.analytics });
        } else {
          localStorage.removeItem(CONSENT_STORAGE_KEY);
        }
      } catch (error) {
        console.error('Could not read the stored cookie preference.', error);
        localStorage.removeItem(CONSENT_STORAGE_KEY);
      }
    }

    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!consent?.analytics || !hasValidMeasurementId || !measurementId) {
      return;
    }

    window.dataLayer = window.dataLayer || [];

    window.gtag =
      window.gtag ||
      function (...args: unknown[]) {
        window.dataLayer?.push(args);
      };

    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      anonymize_ip: true,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      measurementId
    )}`;
    script.dataset.analyticsConsent = 'granted';

    script.addEventListener('error', () => {
      console.error('Google Analytics failed to load after analytics consent.');
    });

    document.head.appendChild(script);

    const track = (
      eventName: string,
      parameters: Record<string, string>
    ) => {
      window.gtag?.('event', eventName, parameters);
    };

    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest<HTMLAnchorElement>('a[href]');

      if (!link) {
        return;
      }

      const href = link.getAttribute('href') ?? '';
      const label =
        link.textContent?.trim() ||
        link.getAttribute('aria-label') ||
        'Link';

      const parameters = {
        link_url: href,
        link_text: label,
      };

      if (href.startsWith('tel:')) {
        track('phone_click', parameters);
      } else if (href.startsWith('mailto:')) {
        track('email_click', parameters);
      } else if (href.includes('wa.me')) {
        track('whatsapp_click', parameters);
      } else if (link.matches('.btn, [data-analytics="cta"]')) {
        track('cta_click', parameters);
      }
    };

    const handleSubmit = (event: Event) => {
      if (!(event.target instanceof HTMLFormElement)) {
        return;
      }

      track('form_submit', {
        form_name:
          event.target.getAttribute('aria-label') ||
          event.target.id ||
          'form',
      });
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('submit', handleSubmit, true);

    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('submit', handleSubmit, true);
      script.remove();
    };
  }, [consent?.analytics]);

  const saveConsent = (analytics: boolean) => {
    const nextConsent = { analytics };

    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify(nextConsent)
    );

    setConsent(nextConsent);
  };

  if (!initialized || consent !== null || !hasValidMeasurementId) {
    return null;
  }

  return (
    <aside
      className="fixed inset-x-0 bottom-0 z-[60] flex flex-col gap-4 border-t border-stroke-1 bg-background-1 px-5 py-4 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-8"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
    >
      <div>
        <h2
          id="cookie-consent-title"
          className="mb-1 text-tagline-1 font-semibold text-secondary"
        >
          Analytics cookies
        </h2>

        <p
          id="cookie-consent-description"
          className="max-w-3xl text-sm text-muted-foreground"
        >
          Google Analytics loads only if you accept. You can reject and
          continue browsing. Read our{' '}
          <Link
            className="underline underline-offset-2"
            href="/privacy-policy"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <div className="flex shrink-0 gap-3">
        <button
          className="btn btn-md btn-white"
          type="button"
          onClick={() => saveConsent(false)}
        >
          Reject
        </button>

        <button
          className="btn btn-md btn-primary"
          type="button"
          onClick={() => saveConsent(true)}
        >
          Accept analytics
        </button>
      </div>
    </aside>
  );
};

CookieBanner.displayName = 'CookieBanner';

export default CookieBanner;
