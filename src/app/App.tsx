import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import z from 'zod';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { lazy, useEffect } from 'react';
import { RootClassManager } from '../shared/hooks/RootClassManager';
import { useProductsState } from '../store/useProductsState';
import { useCategoriesState } from '../store/useCategoryState';
import CatalogPage from '../pages/CatalogPage/CatalogPage';
import { ROUTES } from '../shared/config';
import { ActionToastProvider } from '../shared/contexts/ActionToast';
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

const LazyProductDetailPage = lazy(() => import('../pages/ProductDetailPage/ProductDetailPage'));
const LazyBasketPage = lazy(() => import('../pages/BasketPage/BasketPage'));
const LazyFavoritesPage = lazy(() => import('../pages/FavoritesPage/FavoritesPage'));

function App() {
  z.config(z.locales.ru());
  const fetchProducts = useProductsState((state) => state.fetchProducts);
  const fetchCategories = useCategoriesState((state) => state.fetchCategories);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  return (
    <BrowserRouter>
      <RootClassManager />
      {/* <Suspense fallback={<LoadingFallback />}> */}
      <Header />

      <main>
        <Routes>
          <Route path='/' element={<Navigate to={ROUTES.Catalog} replace />} />
          <Route path={ROUTES.Catalog} element={<CatalogPage />} />
          <Route path={`${ROUTES.ProductDetail}/:id`} element={<LazyProductDetailPage />} />
          <Route
            path={ROUTES.Basket}
            element={
              <ActionToastProvider>
                <LazyBasketPage />
              </ActionToastProvider>
            }
          />
          <Route
            path={ROUTES.Favorites}
            element={
              <ActionToastProvider>
                <LazyFavoritesPage />
              </ActionToastProvider>
            }
          />
        </Routes>
      </main>
      <Footer />

      {/* </Suspense> */}
    </BrowserRouter>
  );
}

export default App;
