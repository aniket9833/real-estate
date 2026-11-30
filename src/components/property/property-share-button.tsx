'use client';

import { useState } from 'react';
import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildWhatsAppLink } from '@/lib/utils';

export function PropertyShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState<string | null>(null);

  async function shareProperty() {
    const url = window.location.href;
    const message = `Check out this property: ${title}\n${url}`;

    window.open(
      buildWhatsAppLink('', message),
      '_blank',
      'noopener,noreferrer',
    );

    try {
      await navigator.clipboard.writeText(url);
      setStatus('Property link copied.');
    } catch {
      setStatus(
        'WhatsApp opened, but the link could not be copied. Copy it from your browser address bar.',
      );
    }
  }

  return (
    <div>
      <Button variant="outline" onClick={shareProperty}>
        <Share2 className="h-4 w-4" />
        Share
      </Button>
      {status && (
        <p className="mt-1 text-xs text-muted" role="status" aria-live="polite">
          {status}
        </p>
      )}
    </div>
  );
}
