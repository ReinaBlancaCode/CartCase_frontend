import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';

import z from 'zod';

import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

import { ROUTES } from '@/shared/config';
import { RootClassManager } from '@/shared/lib';
import { ActionToastProvider } from '@/shared/ui/action-toast';
import { PagePreloader } from '@/shared/ui/page-preloader';

//import { lazy, useState } from 'react';
// import { BasketPage } from './pages/BasketPage/BasketPage';
// import { ProductDetails } from './components/ProductDetails/ProductDetails';

// import products from './data/products.json';
// import { ProductCardShort } from './components/Poducts/ProductCardShort';
// import { IconComponent } from './components/ui/iconComponent';
// import IconLike from '@assets/icons/icon-like.svg?react';
// import IconLikeFilled from '@assets/icons/icon-like-filled.svg?react';
// import IconDelete from '@assets/icons/icon-basket-delete.svg?react';
// import IconDeleteFilled from '@assets/icons/icon-basket-delete-filled.svg?react';
// import IconLikeDisabled from '@assets/icons/icon-like-disabled.svg?react';
// import ShareDefault from '@assets/icons/icon-share-default.svg?react';
// import ShareHover from '@assets/icons/icon-share-hover.svg?react';
// import SharePressed from '@assets/icons/icon-share-pressed.svg?react';
// import { BasketStatus } from './components/BasketStatus/BasketStatus';
// import IconBasketStatus from '@assets/icons/basket-good-status-desctop.svg?react';
// import type { Product } from "./data/types.ts";

// const LazyCatalogPage = lazy(() => import('./pages/CatalogPage/CatalogPage'));
// const LazyProductDetailPage = lazy(() => import('./pages/ProductDetailPage/ProductDetailPage'));
// const LazyBasketPage = lazy(() => import('./pages/BasketPage/BasketPage'));

const LazyCatalogPage = lazy(() => import('@/pages/catalog'));
const LazyProductDetailPage = lazy(() => import('@/pages/product-detail'));
const LazyBasketPage = lazy(() => import('@/pages/basket'));
const LazyFavoritesPage = lazy(() => import('@/pages/favorites'));
const LazyOrderSuccessPage = lazy(() => import('@/pages/order-success'));

function App() {
  z.config(z.locales.ru()); // русуфикация для вывода ошибка Zodа

  return (
    <BrowserRouter>
      <RootClassManager />
      <Header />
      <main>
        <Suspense fallback={<PagePreloader />}>
          <Routes>
            <Route path='/' element={<Navigate to={ROUTES.catalog} replace />} />
            <Route path={ROUTES.catalog} element={<LazyCatalogPage />} />
            <Route path={`${ROUTES.productDetail}/:id`} element={<LazyProductDetailPage />} />
            <Route
              element={
                <ActionToastProvider>
                  <Outlet />
                </ActionToastProvider>
              }
            >
              <Route path={ROUTES.basket} element={<LazyBasketPage />} />
              <Route path={`${ROUTES.orderStatus}/:id`} element={<LazyOrderSuccessPage />} />
              {/* <Route path={ROUTES.orderStatus} element={<LazyOrderStatusPage />} /> */}
              <Route path={ROUTES.favorites} element={<LazyFavoritesPage />} />
            </Route>
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
