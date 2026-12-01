function parseOrigin(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be an HTTPS origin with no path, query or credentials.');
  }
  return url.origin;
}

export function getSettings(env = {}) {
  const cloudflareProduction = env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH === env.TIMRA_PRODUCTION_BRANCH
    ? env.CF_PAGES_URL : '';
  const official = (env.SITE_URL || cloudflareProduction || '').trim();
  const previewBranch = env.CF_PAGES === '1' &&
    (!env.TIMRA_PRODUCTION_BRANCH || env.CF_PAGES_BRANCH !== env.TIMRA_PRODUCTION_BRANCH);
  const origin = parseOrigin(official || 'https://timra.invalid');
  const email = (env.PUBLIC_CONTACT_EMAIL || '').trim();
  const booking = (env.PUBLIC_BOOKING_URL || '').trim();

  if (email && !/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i.test(email)) {
    throw new Error('PUBLIC_CONTACT_EMAIL must be a public email address.');
  }
  if (booking) {
    const url = new URL(booking);
    if (url.protocol !== 'https:' || url.username || url.password) {
      throw new Error('PUBLIC_BOOKING_URL must be an HTTPS link.');
    }
  }
  return {
    origin,
    hasOfficialOrigin: Boolean(official),
    indexable: Boolean(official) && env.SITE_INDEXABLE === 'true' && !previewBranch,
    verification: previewBranch ? '' : (env.GOOGLE_SITE_VERIFICATION || '').trim(),
    directEnquiry: env.PUBLIC_ENQUIRY_FORM === 'true',
    email,
    booking,
  };
}

export function getAstroSettings() {
  return __TIMRA_SETTINGS__;
}
