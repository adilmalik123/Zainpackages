'use client';

import React from 'react';
import NextLink from 'next/link';
import { useParams as useNextParams, usePathname, useRouter } from 'next/navigation';

export const Link = React.forwardRef(function Link({ to, href, replace, scroll, prefetch, children, ...props }, ref) {
  const finalHref = href ?? to ?? '#';

  return (
    <NextLink ref={ref} href={finalHref} replace={replace} scroll={scroll} prefetch={prefetch} {...props}>
      {children}
    </NextLink>
  );
});

export const useLocation = () => {
  const pathname = usePathname() || '/';
  const [browserLocation, setBrowserLocation] = React.useState({ search: '', hash: '' });

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    setBrowserLocation({
      search: window.location.search || '',
      hash: window.location.hash || '',
    });
  }, [pathname]);

  return {
    pathname,
    search: browserLocation.search,
    hash: browserLocation.hash,
    state: null,
    key: pathname,
  };
};

export const useNavigate = () => {
  const router = useRouter();

  return (to, options = {}) => {
    if (typeof to === 'number') {
      if (to < 0) {
        router.back();
      }
      return;
    }

    if (options.replace) {
      router.replace(to);
      return;
    }

    router.push(to);
  };
};

export const useParams = () => useNextParams();

export const BrowserRouter = ({ children }) => <>{children}</>;
export const Routes = ({ children }) => <>{children}</>;
export const Route = () => null;
