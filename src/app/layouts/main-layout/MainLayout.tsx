import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

import { PagePreloader } from '@/shared/ui/page-preloader';

export const MainLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<PagePreloader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
};
