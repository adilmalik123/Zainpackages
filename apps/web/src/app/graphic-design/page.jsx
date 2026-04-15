import JsonLd from '@/components/JsonLd';
import { buildMetadata, buildServiceSchema } from '@/lib/seo';
import GraphicDesignPage from '@/views/GraphicDesignPage';

export const metadata = buildMetadata({
  title: 'Graphic Design for Packaging & Printing',
  description:
    'Professional graphic design for tissue boxes, packaging, print materials, and brand identity by Zain Packages in Lahore.',
  path: '/graphic-design',
  keywords: ['graphic design Lahore', 'packaging design Pakistan', 'tissue box design'],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: 'Graphic Design for Packaging and Print',
          description:
            'Graphic design services for tissue boxes, packaging, branding, and print-ready business materials.',
          path: '/graphic-design',
        })}
      />
      <GraphicDesignPage />
    </>
  );
}
