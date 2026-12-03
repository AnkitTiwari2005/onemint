/**
 * Authoritative Google AdSense configuration for OneMint.
 *
 * Hardcoding the publisher ID guarantees layout.tsx, ads.txt verification,
 * and client <ins> ad slots stay synchronized even if build-time host
 * environment variables lag behind a publisher migration.
 */
export const ADSENSE_SELLER_ID = 'pub-5062258510836143';
export const ADSENSE_PUB_ID = 'ca-pub-5062258510836143';
export const ADSENSE_SCRIPT_SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5062258510836143';
export const ADSENSE_TXT_LINE =
  'google.com, pub-5062258510836143, DIRECT, f08c47fec0942fa0';

const DEPRECATED_SLOTS = new Set([
  '1992171265',
  '7583555087',
  '2315604893',
  '4187235558',
  '4594163739',
  '4003402725',
]);

/**
 * Normalizes an ad slot env var and rejects deprecated slot IDs from the
 * retired AdSense account so cross-account TagErrors cannot happen.
 */
export function sanitizeAdSlotId(slotId?: string): string | undefined {
  const trimmed = slotId?.trim();
  if (!trimmed || DEPRECATED_SLOTS.has(trimmed)) return undefined;
  return trimmed;
}
