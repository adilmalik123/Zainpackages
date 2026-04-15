import JsonLd from '@/components/JsonLd';
import { buildMetadata, buildServiceSchema } from '@/lib/seo';
import PrintingServicesPage from '@/views/PrintingServicesPage';

export const metadata = buildMetadata({
  title: 'Printing Services in Lahore',
  description:
    'Explore brochure printing, menu printing, branded stationery, and commercial print solutions from Zain Packages.',
  path: '/printing-services',
  keywords: ['printing services Lahore', 'brochure printing Pakistan', 'menu printing', 'commercial printing'],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: 'Commercial Printing Services',
          description:
            'Brochure printing, menu printing, stationery, and branded commercial print services for businesses.',
          path: '/printing-services',
        })}
      />
      <PrintingServicesPage />
    </>
  );
}
