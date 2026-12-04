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
      return cached === 'null' ? null : cached.toUpperCase();
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);

    const res = await fetch('/api/geo', { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) return null;

    const data = await res.json();
    const country =
      typeof data?.country === 'string' && data.country.length > 0
        ? data.country.toUpperCase()
        : null;

    sessionStorage.setItem(GEO_CACHE_KEY, country ?? 'null');
    return country;
  } catch {
    return null;
  }
}

export interface SupportHelpline {
  countryCode: string;
  org: string;
  number: string;
  href: string;
  isExternalUrl?: boolean;
}

const HELPLINES_BY_COUNTRY: Record<string, SupportHelpline> = {
  BR: { countryCode: 'BR', org: 'CVV', number: '188', href: 'tel:188' },
  PT: { countryCode: 'PT', org: 'SNS 24', number: '808 24 24 24', href: 'tel:808242424' },
  US: { countryCode: 'US', org: '988 Lifeline', number: '988', href: 'tel:988' },
  CA: { countryCode: 'CA', org: '988 Lifeline', number: '988', href: 'tel:988' },
  GB: { countryCode: 'GB', org: 'Samaritans', number: '116 123', href: 'tel:116123' },
  UK: { countryCode: 'GB', org: 'Samaritans', number: '116 123', href: 'tel:116123' },
  IE: { countryCode: 'IE', org: 'Samaritans', number: '116 123', href: 'tel:116123' },
  AU: { countryCode: 'AU', org: 'Lifeline', number: '13 11 14', href: 'tel:131114' },
  NZ: { countryCode: 'NZ', org: '1737', number: '1737', href: 'tel:1737' },
  ES: { countryCode: 'ES', org: 'Línea 024', number: '024', href: 'tel:024' },
  MX: { countryCode: 'MX', org: 'Línea de la Vida', number: '800 911 2000', href: 'tel:8009112000' },
  AR: { countryCode: 'AR', org: 'CAS', number: '135', href: 'tel:135' },
  CO: { countryCode: 'CO', org: 'Línea 106', number: '106', href: 'tel:106' },
  CL: { countryCode: 'CL', org: 'Línea *4141', number: '*4141', href: 'tel:*4141' },
  PE: { countryCode: 'PE', org: 'Línea 113', number: '113', href: 'tel:113' },
  FR: { countryCode: 'FR', org: '3114', number: '3114', href: 'tel:3114' },
  BE: { countryCode: 'BE', org: 'Télé-Accueil', number: '107', href: 'tel:107' },
  CH: { countryCode: 'CH', org: 'La Main Tendue', number: '143', href: 'tel:143' },
  DE: { countryCode: 'DE', org: 'TelefonSeelsorge', number: '0800 111 0 111', href: 'tel:08001110111' },
  IN: { countryCode: 'IN', org: 'Tele-MANAS', number: '14416', href: 'tel:14416' },
  CN: { countryCode: 'CN', org: 'Hope 24', number: '400-161-9995', href: 'tel:4001619995' },
  TW: { countryCode: 'TW', org: '1925', number: '1925', href: 'tel:1925' },
  HK: { countryCode: 'HK', org: 'Samaritans HK', number: '2389 2222', href: 'tel:23892222' },
  RU: { countryCode: 'RU', org: 'EMERCOM', number: '+7 495 989-50-50', href: 'tel:+74959895050' },
  SA: { countryCode: 'SA', org: '937', number: '937', href: 'tel:937' },
  AE: { countryCode: 'AE', org: '800 1717', number: '800 1717', href: 'tel:8001717' },
  EG: { countryCode: 'EG', org: '16328', number: '16328', href: 'tel:16328' },
  JP: { countryCode: 'JP', org: 'TELL', number: '03-5774-0992', href: 'tel:0357740992' },
};

const TIMEZONE_TO_COUNTRY: Record<string, string> = {
  'America/Sao_Paulo': 'BR',
  'America/Fortaleza': 'BR',
  'America/Recife': 'BR',
  'America/Belem': 'BR',
  'America/Manaus': 'BR',
  'America/Bahia': 'BR',
  'America/Cuiaba': 'BR',
  'America/Porto_Velho': 'BR',
  'America/Campo_Grande': 'BR',
  'America/Maceio': 'BR',
  'America/Araguaina': 'BR',
  'America/Rio_Branco': 'BR',
  'America/Boa_Vista': 'BR',
  'America/Noronha': 'BR',
  'Europe/Lisbon': 'PT',
  'Atlantic/Azores': 'PT',
  'Atlantic/Madeira': 'PT',
  'America/New_York': 'US',
  'America/Chicago': 'US',
  'America/Denver': 'US',
  'America/Los_Angeles': 'US',
  'America/Phoenix': 'US',
  'America/Anchorage': 'US',
  'Pacific/Honolulu': 'US',
  'America/Toronto': 'CA',
  'America/Vancouver': 'CA',
  'Europe/London': 'GB',
  'Europe/Madrid': 'ES',
  'America/Mexico_City': 'MX',
  'America/Argentina/Buenos_Aires': 'AR',
  'America/Bogota': 'CO',
  'America/Santiago': 'CL',
  'America/Lima': 'PE',
  'Europe/Paris': 'FR',
  'Europe/Berlin': 'DE',
  'Asia/Kolkata': 'IN',
  'Asia/Calcutta': 'IN',
  'Asia/Shanghai': 'CN',
  'Asia/Taipei': 'TW',
  'Asia/Hong_Kong': 'HK',
  'Europe/Moscow': 'RU',
  'Asia/Riyadh': 'SA',
  'Asia/Dubai': 'AE',
  'Africa/Cairo': 'EG',
  'Australia/Sydney': 'AU',
  'Australia/Melbourne': 'AU',
  'Asia/Tokyo': 'JP',
};

function inferCountryFromEnvironment(lang?: string): string | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_TO_COUNTRY[tz]) {
      return TIMEZONE_TO_COUNTRY[tz];
    }
  } catch {
    // Ignore Intl errors
  }

  if (lang === 'pt-BR') return 'BR';
  if (lang === 'hi') return 'IN';
  if (lang === 'zh') return 'CN';
  if (lang === 'ru') return 'RU';
  if (lang === 'fr') return 'FR';
  if (lang === 'es') return 'ES';
  if (lang === 'ar') return 'SA';
  if (lang === 'en') return 'US';

  return null;
}

/**
 * Resolves the appropriate emotional support helpline based on Edge Geo country,
 * falling back to timezone/language inference and finally Find A Helpline (global directory).
 */
export function getSupportHelpline(edgeCountry: string | null, lang?: string): SupportHelpline {
  const code = edgeCountry?.toUpperCase() || inferCountryFromEnvironment(lang);
  if (code && HELPLINES_BY_COUNTRY[code]) {
    return HELPLINES_BY_COUNTRY[code];
  }
  return {
    countryCode: code || 'GLOBAL',
    org: 'Find A Helpline',
    number: 'findahelpline.com',
    href: 'https://findahelpline.com/',
    isExternalUrl: true,
  };
}
