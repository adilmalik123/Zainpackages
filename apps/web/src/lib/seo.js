import { company } from '@/data/siteContent';

const fallbackSiteUrl = 'https://zainpackages.com';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || fallbackSiteUrl;
export const siteName = company.name;
export const defaultTitle = 'Custom Tissue Boxes, Printing & Packaging in Lahore';
export const defaultDescription =
  'Zain Packages provides custom tissue boxes, printing, packaging, branding, and delivery services for businesses in Lahore, Pakistan.';
export const defaultOgImage = '/zain-packages-logo.png';

export function absoluteUrl(path = '/') {
  return new URL(path, siteUrl).toString();
}

export function buildMetadata({
  title,
  description = defaultDescription,
  path = '/',
  keywords = [],
  noIndex = false,
}) {
  const canonical = absoluteUrl(path);
  const resolvedTitle = title ? `${title} | ${siteName}` : `${siteName} | ${defaultTitle}`;

  return {
    title: resolvedTitle,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonical,
      siteName,
      type: 'website',
      locale: 'en_PK',
      images: [
        {
          url: absoluteUrl(defaultOgImage),
          alt: `${siteName} logo`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: [absoluteUrl(defaultOgImage)],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
          },
        },
  };
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: siteUrl,
    logo: absoluteUrl('/zain-packages-logo.png'),
    email: company.email,
    telephone: company.phone,
    sameAs: Object.values(company.socials).filter((url) => url && url !== '#'),
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: company.name,
    image: absoluteUrl('/zain-packages-logo.png'),
    url: siteUrl,
    telephone: company.phone,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
      streetAddress: company.address,
    },
    areaServed: ['Lahore', 'Pakistan'],
    openingHours: 'Mo-Sa 09:00-18:00',
  };
}

export function buildServiceSchema({ name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: name,
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: company.name,
      url: siteUrl,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Pakistan',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: absoluteUrl(path),
    },
  };
}
