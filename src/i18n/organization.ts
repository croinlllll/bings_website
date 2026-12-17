import { common, contactEmail } from './common';
import { pageUrl, siteOrigin, type Locale } from './routes';

export function organization(locale: Locale) {
  return {
    '@type': 'Organization', '@id': siteOrigin + '/#organization',
    name: common.en.name, legalName: common.en.name,
    url: siteOrigin + '/', email: contactEmail,
    publishingPrinciples: pageUrl(locale, 'about') + '#editorial',
    logo: siteOrigin + '/brand/bings.png', alternateName: 'Bings',
    address: { '@type': 'PostalAddress', addressLocality: 'Central', addressCountry: 'HK' },
  };
}
