import '../index.css';
import JsonLd from '@/components/JsonLd';
import { buildLocalBusinessSchema, buildOrganizationSchema, defaultDescription, defaultTitle, siteName, siteUrl } from '@/lib/seo';
import Providers from './providers';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | ${defaultTitle}`,
    template: `%s`,
  },
  description: defaultDescription,
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  keywords: [
    'custom tissue boxes',
    'tissue box printing',
    'packaging company Lahore',
    'graphic design Lahore',
    'printing services Pakistan',
    'custom packaging',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${siteName} | ${defaultTitle}`,
    description: defaultDescription,
    url: siteUrl,
    siteName,
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} | ${defaultTitle}`,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B3C5D',
};

const RootLayout = ({ children }) => (
  <html lang="en" suppressHydrationWarning>
    <body suppressHydrationWarning>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildLocalBusinessSchema()} />
      <Providers>{children}</Providers>
    </body>
  </html>
);

export default RootLayout;
