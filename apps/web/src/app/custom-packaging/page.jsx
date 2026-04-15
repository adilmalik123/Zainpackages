import JsonLd from '@/components/JsonLd';
import { buildMetadata, buildServiceSchema } from '@/lib/seo';
import CustomPackagingPage from '@/views/CustomPackagingPage';

export const metadata = buildMetadata({
  title: 'Custom Packaging Boxes in Lahore',
  description:
    'Get custom packaging boxes for retail, food, gifting, and branded products with design and printing support from Zain Packages.',
  path: '/custom-packaging',
  keywords: ['custom packaging Lahore', 'product packaging boxes', 'retail packaging Pakistan'],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: 'Custom Packaging Boxes',
          description:
            'Custom packaging design, printing, and box production for retail, food, and branded business products.',
          path: '/custom-packaging',
        })}
      />
      <CustomPackagingPage />
    </>
  );
}
