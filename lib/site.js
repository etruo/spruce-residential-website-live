// One place for every fact the site repeats. Header, contact, footer, privacy page
// and the LocalBusiness markup all read from here, so the name, address and phone
// match the Google Business Profile with one spelling.

export const site = {
  name: 'Spruce Residential',
  legalName: 'Spruce Residential LLC',
  url: 'https://spruceresidential.com',
  tagline: 'A place to call home, not just a place to live.',
  description:
    'Residential property management across the Wichita, Kansas metro. A place to call home, not just a place to live.',
  address: {
    street: '604 W Texas Ave',
    city: 'Wichita',
    region: 'KS',
    postalCode: '67213',
    country: 'US',
  },
  phone: {
    display: '(316) 444-4365',
    e164: '+13164444365',
    tel: 'tel:+13164444365',
  },
  email: 'hello@spruceresidential.com',
  hours: {
    display: 'Mon-Fri 9 AM-5 PM',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
  // Grasshopper extensions on the main line (Ethan, 2026-12-10). The numbers each one
  // forwards to are private and never appear on the site.
  extensions: [
    { key: '1', label: 'Leasing', hours: '24/7' },
    { key: '2', label: 'Maintenance', hours: 'Mon-Fri 9 AM-5 PM' },
    { key: '3', label: 'Account and billing', hours: 'Mon-Fri 9 AM-5 PM' },
    { key: '4', label: 'Emergencies', hours: '24/7' },
    { key: '5', label: 'Español', hours: '24/7' },
  ],
  appfolio: {
    portal: 'https://spruceresidential.appfolio.com/connect/users/sign_in',
    listings: 'https://spruceresidential.appfolio.com/listings',
  },
  social: {},
};

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(addressLine)}`;

// Links that every "resident tools" surface shares. Pay rent, maintenance and the
// portal all open the same AppFolio sign-in today; Apply opens the listings page,
// where each home carries AppFolio's own Apply Now (Ethan, 2026-12-09).
export const residentLinks = [
  { key: 'pay', label: 'Pay rent', blurb: 'Securely, on your schedule.', href: site.appfolio.portal },
  { key: 'maintenance', label: 'Request maintenance', blurb: 'Add photos. Emergencies: call, press 4, any hour.', href: site.appfolio.portal },
  { key: 'portal', label: 'Resident portal', blurb: 'Lease, documents, account.', href: site.appfolio.portal },
  { key: 'apply', label: 'Apply', blurb: 'Pick a home, apply on its listing.', href: site.appfolio.listings },
];

export const navLinks = [
  { label: 'Listings', href: '/#listings' },
  { label: 'Residents', href: '/#residents' },
  { label: 'About', href: '/#about' },
  { label: 'Owners', href: '/owners' },
  { label: 'Contact', href: '/#contact' },
];
