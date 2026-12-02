const GEO_CACHE_KEY = 'ancorar_geo_country';

/**
 * Fetches the user's country code (e.g. "BR") from the Netlify Edge Function (/api/geo).
 * Caches the result in sessionStorage so it only runs once per visit, and fails silently
 * (returning null) when offline or running outside Netlify.
 */
export async function getCountryCode(): Promise<string | null> {
  try {
    const cached = sessionStorage.getItem(GEO_CACHE_KEY);
    if (cached) {
      return cached === 'null' ? null : cached;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);

    const res = await fetch('/api/geo', { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) return null;

    const data = await res.json();
    const country = typeof data?.country === 'string' && data.country.length > 0 ? data.country : null;

    sessionStorage.setItem(GEO_CACHE_KEY, country ?? 'null');
    return country;
  } catch {
    return null;
  }
}
