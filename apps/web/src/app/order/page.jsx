import { buildMetadata } from '@/lib/seo';
import OrderingPage from '@/views/OrderingPage';

export const metadata = buildMetadata({
  title: 'Order Custom Tissue Boxes',
  description:
    'Place an order for custom tissue boxes or request packaging and printing details from Zain Packages.',
  path: '/order',
  keywords: ['order custom tissue boxes', 'tissue box quote Lahore', 'packaging order Pakistan'],
});

export default function Page() {
  return <OrderingPage />;
}
