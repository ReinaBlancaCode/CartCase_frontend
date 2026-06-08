import { lazy } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';

import { QueryErrorResetBoundary } from '@tanstack/react-query';
import z from 'zod';

import NotFoundPage from '@/pages/not-found';

import { AppError } from '@/widgets/app-error';

import { HttpError } from '@/shared/api';
import { ROUTES } from '@/shared/config';
import { RootClassManager } from '@/shared/lib';
import { ActionToastProvider } from '@/shared/ui/action-toast';
import { CustomButton } from '@/shared/ui/button';
import { ErrorTemplate } from '@/shared/ui/error-template';

import { MainLayout } from './layouts/main-layout';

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
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          fallbackRender={({ error, resetErrorBoundary }) => {
            if (error instanceof HttpError && error.status === 502) {
              return (
                <ErrorTemplate
                  title='502'
                  description='Сервер временно недоступен'
                  action={
                    <CustomButton element='button' onClick={resetErrorBoundary}>
                      Обновить страницу
                    </CustomButton>
                  }
                />
              );
            }
            return <AppError />;
          }}
          onReset={reset}
        >
          <BrowserRouter>
            <RootClassManager />

            <Routes>
              <Route path='/' element={<MainLayout />}>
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
              </Route>

              {/* // -------- страница 404 -------- // */}
              <Route path='*' element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}

export default App;
