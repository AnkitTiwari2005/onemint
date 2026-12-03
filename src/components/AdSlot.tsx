'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_PUB_ID, sanitizeAdSlotId } from '@/lib/adsense';

interface AdSlotProps {
  /** Unique ad slot ID from your AdSense account e.g. "1234567890" */
  slotId?: string;
  /**
   * Layout format:
   *  auto        — responsive display (default)
   *  fluid       — in-article / native
   *  rectangle   — fixed rectangle
   *  autorelaxed — multiplex / content recommendation grid
   *  infeed      — in-feed native (requires layout="in-article" sibling)
   */
  format?: 'auto' | 'fluid' | 'rectangle' | 'autorelaxed' | 'infeed';
  /** Optional label shown above ad */
  label?: string;
  className?: string;
  /** Constrains the max vertical space the ad can claim (AdSense supported) */
  maxHeight?: string | number;
}

const PUB_ID = ADSENSE_PUB_ID;

/**
 * AdSlot — renders a Google AdSense ad unit.
 *
 * Supports Display, In-article, In-feed, and Multiplex (autorelaxed) formats.
 * In development: renders a labelled placeholder box — no real ads shown.
 * In production without PUB_ID or slotId: renders nothing (fail-safe).
 */
export function AdSlot({ slotId, format = 'auto', label = 'Advertisement', className = '', maxHeight }: AdSlotProps) {
  const cleanSlotId = sanitizeAdSlotId(slotId);
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!PUB_ID || !cleanSlotId || pushed.current) return;
    pushed.current = true;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch { /* AdSense not loaded yet */ }
  }, [cleanSlotId]);

  // Development mode — placeholder so layout can be validated without real ads
  if (process.env.NODE_ENV !== 'production') {
    const formatLabel: Record<string, string> = {
      auto:        'Display',
      fluid:       'In-article / Fluid',
      rectangle:   'Rectangle',
      autorelaxed: 'Multiplex',
      infeed:      'In-feed',
    };
    return (
      <div
        className={className}
        style={{
          border: '2px dashed #D97706',
          borderRadius: 8,
          padding: '16px',
          textAlign: 'center',
          background: '#FFFBEB',
          margin: '24px 0',
          minHeight: format === 'autorelaxed' ? 280 : 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
        }}
      >
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 700, color: '#92400E', margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Ad Placeholder
        </p>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: '#B45309', margin: 0 }}>
          {label} · {formatLabel[format] ?? format} · slot: {cleanSlotId ?? 'not set'}
        </p>
      </div>
    );
  }

  // No pub ID or slot configured — render nothing
  if (!PUB_ID || !cleanSlotId) return null;

const MIN_HEIGHTS: Record<string, number> = {
  auto: 250,
  fluid: 250,
  rectangle: 250,
  autorelaxed: 280,
  infeed: 120,
};

  // Multiplex (autorelaxed) — uses data-ad-format="autorelaxed", no responsive attr
  if (format === 'autorelaxed') {
    return (
      <div className={`ad-slot-container ${className}`} style={{ margin: '32px 0', minHeight: 280 }} aria-label="Advertisement">
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--color-ink-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, textAlign: 'center' }}>
          Advertisement
        </p>
        <ins
          ref={ref}
          className="adsbygoogle"
          style={{ display: 'block', maxHeight: maxHeight ?? 480 }}
          data-ad-client={PUB_ID}
          data-ad-slot={cleanSlotId}
          data-ad-format="autorelaxed"
        />
      </div>
    );
  }

  // Standard display / fluid / rectangle / infeed
  return (
    <div className={`ad-slot-container ${className}`} style={{ margin: '24px 0', minHeight: MIN_HEIGHTS[format] ?? 90, textAlign: 'center' }} aria-label="Advertisement">
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--color-ink-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
        Advertisement
      </p>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: 'block', maxHeight: maxHeight ?? (format === 'auto' ? 280 : undefined) }}
        data-ad-client={PUB_ID}
        data-ad-slot={cleanSlotId}
        data-ad-format={format === 'infeed' ? 'fluid' : format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
