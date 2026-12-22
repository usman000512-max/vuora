/**
 * Everything you are likely to change lives in this file.
 */
export const SITE = {
  name: 'VUORA Digital',
  shortName: 'VUORA',
  url: 'https://vuora.in',
  tagline: 'Build Digital. Create Impact.',
  description:
    'VUORA is a digital design and technology agency. We design and build websites, products and brand identities, and help the right people find them.',
  email: 'info@vuora.in',
  phoneDisplay: '+91 96279 95875',
  phoneLink: '+919627995875',

  /** true: pages open in a new browser tab. false: pages open in the same tab. */
  openPagesInNewTab: true,

  /**
   * Where the contact form sends its data.
   * '/__forms.html' works on Netlify with form detection switched on.
   * On any other host, use a form service address that accepts a normal POST.
   */
  formEndpoint: '/__forms.html',

  /** Add full links here and they appear in the footer. */
  social: [] as { label: string; href: string }[],
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'Contact', href: '/contact/' },
];
