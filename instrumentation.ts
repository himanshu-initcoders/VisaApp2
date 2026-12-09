export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  if (process.env.NODE_ENV !== 'production') return;

  // Each deploy boots a fresh container; warm the image optimizer cache before
  // real visitors pay the cold AVIF encode. Loopback avoids the Caddy/TLS hop.
  const { scheduleWarmPublicVisaCatalog } = await import('@/lib/warm-public-catalog');
  scheduleWarmPublicVisaCatalog({
    origin: `http://127.0.0.1:${process.env.PORT || 3000}`,
    delayMs: 15_000,
  });
}
