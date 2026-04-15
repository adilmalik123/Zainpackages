import JsonLd from '@/components/JsonLd';
import { buildMetadata, buildServiceSchema } from '@/lib/seo';
import TissueBoxProductionPage from '@/views/TissueBoxProductionPage';

export const metadata = buildMetadata({
  title: 'Custom Tissue Box Production',
  description:
    'Custom tissue box production for offices, restaurants, clinics, hotels, and retail businesses with design, printing, and delivery.',
  path: '/tissue-box-production',
  keywords: ['tissue box production Lahore', 'custom tissue boxes Pakistan', 'branded tissue box manufacturer'],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: 'Custom Tissue Box Production',
          description:
            'Design, printing, box manufacturing, tissue filling, and delivery for custom branded tissue boxes.',
          path: '/tissue-box-production',
        })}
      />
      <TissueBoxProductionPage />
    </>
  );
}
