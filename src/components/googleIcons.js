// Official Google Cloud, Gemini & Google Product SVG Icons (4-Color Google Palette)
// Generous Google brand craft without external CDN dependency

export function geminiSparkleSvg(size = 20) {
  const uid = `gem-${Math.random().toString(36).slice(2, 8)}`;
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;">
      <defs>
        <linearGradient id="${uid}" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#EA4335"/>
          <stop offset="33%" stop-color="#FBBC04"/>
          <stop offset="66%" stop-color="#34A853"/>
          <stop offset="100%" stop-color="#4285F4"/>
        </linearGradient>
      </defs>
      <path d="M14 1.5C14.7 8.4 19.6 13.3 26.5 14C19.6 14.7 14.7 19.6 14 26.5C13.3 19.6 8.4 14.7 1.5 14C8.4 13.3 13.3 8.4 14 1.5Z" fill="url(#${uid})"/>
    </svg>
  `;
}

export function googleCloudLogoSvg(size = 24) {
  const h = Math.round((size * 20) / 24);
  return `
    <svg width="${size}" height="${h}" viewBox="0 0 24 20" fill="none" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;">
      <path d="M19.3 8.7A6.5 6.5 0 0 0 6.8 6.4 4.8 4.8 0 0 0 2.5 11.2c0 2.7 2.2 4.8 4.9 4.8h11.3a4.1 4.1 0 0 0 .6-8.1z" stroke="#4285F4" stroke-width="2.1" fill="none"/>
      <path d="M6.8 6.4A6.5 6.5 0 0 1 16.5 4.2" stroke="#EA4335" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M2.5 11.2a4.8 4.8 0 0 1 4.3-4.8" stroke="#FBBC04" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M7.4 16h7.2" stroke="#34A853" stroke-width="2.1" stroke-linecap="round"/>
    </svg>
  `;
}

export function googleProductIconSvg(name = '', size = 16) {
  const n = name.toLowerCase();
  if (n.includes('gemini') || n.includes('gecx') || n.includes('genui') || n.includes('imagen') || n.includes('veo')) {
    return geminiSparkleSvg(size);
  }
  if (n.includes('bigquery') || n.includes('data') || n.includes('analytics')) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0;"><circle cx="10.5" cy="10.5" r="7.5" stroke="#4285F4" stroke-width="2.2"/><rect x="7" y="10" width="2" height="4.5" rx="1" fill="#669DF6"/><rect x="10" y="7.5" width="2" height="7" rx="1" fill="#4285F4"/><rect x="13" y="11" width="2" height="3.5" rx="1" fill="#1967D2"/><path d="M16.2 16.2L21 21" stroke="#4285F4" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  }
  if (n.includes('vertex') || n.includes('adk') || n.includes('agent')) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0;"><polygon points="12,2.5 20.5,7.5 20.5,16.5 12,21.5 3.5,16.5 3.5,7.5" stroke="#4285F4" stroke-width="2" fill="rgba(66,133,244,0.12)"/><circle cx="12" cy="12" r="3" fill="#34A853"/><circle cx="12" cy="4.5" r="1.8" fill="#EA4335"/><circle cx="18.5" cy="15.5" r="1.8" fill="#FBBC04"/><circle cx="5.5" cy="15.5" r="1.8" fill="#4285F4"/></svg>`;
  }
  if (n.includes('spanner') || n.includes('firestore') || n.includes('ledger') || n.includes('graph') || n.includes('memory')) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0;"><ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#1A73E8" stroke-width="2"/><path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#4285F4" stroke-width="2"/><path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" stroke="#34A853" stroke-width="2"/></svg>`;
  }
  if (n.includes('armor') || n.includes('security') || n.includes('dpdp') || n.includes('fraud') || n.includes('cmek') || n.includes('vpc')) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0;"><path d="M12 2.5L4.5 5.8v5.8c0 5 3.2 9.4 7.5 10.9 4.3-1.5 7.5-5.9 7.5-10.9V5.8L12 2.5z" stroke="#34A853" stroke-width="2" fill="rgba(52,168,83,0.12)"/><path d="M9 12l2 2 4.2-4.2" stroke="#1E8E3E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (n.includes('maps') || n.includes('earth') || n.includes('geo')) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0;"><path d="M12 2.5c-3.9 0-7 3.1-7 7 0 5.2 7 12 7 12s7-6.8 7-12c0-3.9-3.1-7-7-7z" stroke="#EA4335" stroke-width="2" fill="rgba(234,67,53,0.12)"/><circle cx="12" cy="9.5" r="2.5" fill="#4285F4"/></svg>`;
  }
  if (n.includes('apigee') || n.includes('mcp') || n.includes('ucp') || n.includes('api') || n.includes('pub/sub') || n.includes('event') || n.includes('cloud run')) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0;"><path d="M7 8l-4 4 4 4M17 8l4 4-4 4M13.5 5.5l-3 13" stroke="#FBBC04" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  return googleCloudLogoSvg(size + 2);
}

export function googleChipHtml(label) {
  return `
    <span class="google-sku-chip">
      ${googleProductIconSvg(label, 15)}
      <span>${label}</span>
    </span>
  `;
}

export function googleColorBarHtml() {
  return `
    <span class="google-four-dots" aria-hidden="true">
      <i style="background:#4285F4"></i>
      <i style="background:#EA4335"></i>
      <i style="background:#FBBC04"></i>
      <i style="background:#34A853"></i>
    </span>
  `;
}
