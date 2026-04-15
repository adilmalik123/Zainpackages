import { buildMetadata } from '@/lib/seo';
import OrderingPage from '@/views/OrderingPage';

export const metadata = buildMetadata({
  title: 'Request a Packaging or Printing Quote',
  description:
    'Request a quote for custom tissue boxes, packaging, printing, and branding services from Zain Packages.',
  path: '/quote',
  keywords: ['packaging quote Lahore', 'printing quote Pakistan', 'custom tissue box pricing'],
});

export default function Page() {
  return <OrderingPage />;
}
