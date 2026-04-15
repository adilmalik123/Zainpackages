import { buildMetadata } from '@/lib/seo';
import OrderConfirmationPage from '@/views/OrderConfirmationPage';

export const metadata = buildMetadata({
  title: 'Order Confirmation',
  description: 'Order confirmation details for Zain Packages.',
  path: '/order-confirmation',
  noIndex: true,
});

export default function Page() {
  return <OrderConfirmationPage />;
}
