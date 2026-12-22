// Business details shown across the site. Keep these identical to the Stripe account.
export const BUSINESS = {
  legalName: "Ronzo Marketing Group Inc",
  street: "2869 Historic Decatur Rd",
  city: "San Diego",
  region: "CA",
  postalCode: "92106",
  country: "US",
  email: "rj@ronjames.app",
  phoneDisplay: "310.748.8758",
  phoneHref: "tel:+13107488758",
};

export const ADDRESS_LINE = `${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.region} ${BUSINESS.postalCode}`;

export const SOFTWARE_SERVICES = [
  {
    title: "Custom software development",
    body: "Web and iPhone apps designed around how your team already works, so scheduling, reports and records live in one place.",
  },
  {
    title: "Monthly support and maintenance",
    body: "Bug fixes, security patches, app store updates and changes based on feedback from the people using the app.",
  },
  {
    title: "Hosting and managed platform",
    body: "Hosting, database, storage, backups and text message notifications, run and monitored for you.",
  },
  {
    title: "AI and workflow automation",
    body: "Automations and AI tools that connect to your existing systems and take repetitive work off your team.",
  },
];
