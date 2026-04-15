import JsonLd from '@/components/JsonLd';
import { buildMetadata, buildServiceSchema } from '@/lib/seo';
import HomePage from '@/views/HomePage';

export const metadata = buildMetadata({
  title: 'Custom Tissue Boxes, Printing & Packaging in Lahore',
  description:
    'Order custom tissue boxes, packaging, graphic design, and professional printing services from Zain Packages in Lahore, Pakistan.',
  path: '/',
  keywords: [
    'custom tissue boxes Lahore',
    'tissue box manufacturer Pakistan',
    'packaging company Lahore',
    'branding and printing services',
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: 'Custom Tissue Boxes, Printing and Packaging',
          description:
            'Custom tissue boxes, packaging, printing, branding, and delivery services for businesses in Lahore and across Pakistan.',
          path: '/',
        })}
      />
      <HomePage />
    </>
  );
}
