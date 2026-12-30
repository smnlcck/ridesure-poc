// Business details and links used across the site.
export const site = {
  name: 'Ridesure',
  description: 'Insurance for taxi and food delivery drivers in Ireland.',
  phone: '01 553 1458',
  phoneHref: 'tel:+35315531458',
  claimsPhone: '053 916 7100',
  email: 'info@ridesure.ie',
  hours: 'Monday to Friday, 9am to 5pm',
  address: 'ReSure House, Steeple View Court, Church Road, Malahide, Dublin, K36\u00a0Y673',
  legal:
    'Margin Investments Ltd t/a NFP, Ridesure is authorised and regulated by the Central Bank of Ireland. Registered in Ireland No. 288386. Cover is underwritten by Wakam, which is authorised by the ACPR in France and regulated by the Central Bank of Ireland for conduct of business rules.',
};

// The homepage address, including the folder that GitHub Pages adds.
export const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');

// Links to pages that don't exist yet point to a section of the homepage or the taxi page.
// Swap each one for the real page address (like "taxi" below) once it is built.
export const links = {
  home,
  quote: `${home}#quote`,
  taxi: `${home}taxi-insurance/`,
  taxiQuote: `${home}#quote`,
  // The comparison table on the taxi page is where delivery cover is shown for now.
  delivery: `${home}taxi-insurance/#compare`,
  deliveryQuote: `${home}#quote`,
  claims: `${home}#faq`,
  about: `${home}#support`,
  contact: `${home}#footer`,
  account: `${home}#top`,
  glossary: `${home}#top`,
  news: `${home}#news`,
  terms: `${home}#top`,
  privacy: `${home}#top`,
};

// The drop-down menu in the header.
export const mainNav = [
  { label: 'Taxi insurance', href: links.taxi },
  { label: 'Delivery driver insurance', href: links.delivery },
  { label: 'Claims', href: links.claims },
  { label: 'About us', href: links.about },
  { label: 'Glossary of terms', href: links.glossary },
  { label: 'Contact', href: links.contact },
  { label: 'My account', href: links.account },
];

export const footerNav = [
  {
    title: 'Insurance',
    items: [
      { label: 'Taxi insurance', href: links.taxi },
      { label: 'Taxi quote', href: links.taxiQuote },
      { label: 'Delivery driver insurance', href: links.delivery },
      { label: 'Delivery driver quote', href: links.deliveryQuote },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Claims', href: links.claims },
      { label: 'Contact', href: links.contact },
      { label: 'Glossary of terms', href: links.glossary },
      { label: 'My account', href: links.account },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About us', href: links.about },
      { label: 'News', href: links.news },
      { label: 'Terms of business', href: links.terms },
      { label: 'Privacy policy', href: links.privacy },
    ],
  },
];
