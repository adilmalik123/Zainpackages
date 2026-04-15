import { buildMetadata } from '@/lib/seo';
import CheckoutPage from '@/views/CheckoutPage';

export const metadata = buildMetadata({
  title: 'Checkout',
  description: 'Checkout for custom tissue box and packaging orders.',
  path: '/checkout',
  noIndex: true,
});

export default function Page() {
  return <CheckoutPage />;
}
