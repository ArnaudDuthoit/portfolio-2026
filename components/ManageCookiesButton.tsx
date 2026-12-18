'use client';

import { OPEN_CONSENT_EVENT } from './ConsentBanner';

// Rouvre le bandeau de consentement pour changer d'avis à tout moment
export default function ManageCookiesButton({ className = '' }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className={className}>
      gérer les cookies
    </button>
  );
}
