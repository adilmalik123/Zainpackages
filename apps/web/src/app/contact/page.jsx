import JsonLd from '@/components/JsonLd';
import { buildLocalBusinessSchema, buildMetadata } from '@/lib/seo';
import ContactPage from '@/views/ContactPage';

export const metadata = buildMetadata({
  title: 'Contact Zain Packages',
  description:
    'Contact Zain Packages by phone, email, or WhatsApp for custom tissue boxes, printing, packaging, and branding services in Lahore.',
  path: '/contact',
  keywords: ['contact Zain Packages', 'packaging company contact Lahore', 'tissue box supplier contact'],
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildLocalBusinessSchema()} />
      <ContactPage />
    </>
  );
}
