import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Footer } from './components/layout/Footer/Footer';
import { Header } from './components/layout/Header/Header';
import { lazy, useEffect } from 'react';
import BasketPage from './pages/BasketPage/BasketPage';
import { RootClassManager } from './utils/RootClassManager';
import { useProductState } from './store/useProductsState';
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

const LazyCatalogPage = lazy(() => import('./pages/CatalogPage/CatalogPage'));
const LazyProductDetailPage = lazy(() => import('./pages/ProductDetailPage/ProductDetailPage'));
const LazyBasketPage = lazy(() => import('./pages/BasketPage/BasketPage'));


//Заготовка под лоадер
// const LoadingFallback = () => (
// 	<div className="loading-container">
// 		<div className="loading-spinner"></div>
// 		<p>Загрузка...</p>
// 	</div>
// );


type TProductResponse = {
  id: number,
  name: string,
  price: number,
  old_price: number | null,
  currency: 'RUB',
  image: string,
  stock: number,
  is_available: boolean,
  is_critical_stock: boolean,
  category_id: number
}

export type TProductsResponse = TProductResponse[];



function App() {
  const fetchProducts = useProductState((state) => state.fetchProducts)
  //const isLoading = useProductStore((state) => state.isLoading)


  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  
  
  return (
    <BrowserRouter>
      <RootClassManager/>
      {/* <Suspense fallback={<LoadingFallback />}> */}
      <Header />

      <main>
        <Routes>
          <Route index element={<LazyCatalogPage />} />
          <Route path="/basket" element={<BasketPage />} />
        </Routes>
      </main>
      
      <Footer />

      {/* <div style={{ width: '100%', maxWidth: '1168px', margin: '0 auto', marginBlock: '50px' }}>
        <ProductCardShort
          product={products[0]}
          value={1}
          onDelete={() => alert('удалено')}
          onClick={() => alert('смотреть похожие')}
        />

        <span style={{ display: 'block', height: '50px' }} />

        <ProductCardShort
          product={products[1]}
          value={0}
          onDelete={() => alert('удалено')}
          onClick={() => setIsModalOpen(true)}
        />
      </div> */}

      <main>
        {/* <div style={{ display: 'flex', gap: '15px', height: '50px', alignItems: 'center' }}>
          <IconComponent
            defaultImage={IconLike}
            pressedImage={IconLikeFilled}
            disabledImage={IconLikeDisabled}
            isChosen={isChosen}
            onClick={() => seIsChosen(!isChosen)}
            disabled={true}
            style={{ width: '32px', height: '32px' }}
          />
          <IconComponent
            defaultImage={IconDelete}
            pressedImage={IconDeleteFilled}
            onClick={() => alert('delete')}
            disabled={false}
            style={{ width: '32px', height: '32px' }}
          />
          <IconComponent
            defaultImage={ShareDefault}
            pressedImage={SharePressed}
            hoverImage={ShareHover}
            onClick={() => seIsShared(!isShared)}
            disabled={false}
            isChosen={isShared}
          />
        </div>
        <BasketPage />
        <ProductDetails productId="1" products={products} /> */}
        {/* Успешный заказ */}
        {/* <BasketStatus
          icon={<IconBasketStatus />}
          orderTitle="Ваш заказ K-0001 оформлен"
          linkText="На главную"
          linkUrl="/"
        />
        {/* Корзина пуста */}
        {/* <BasketStatus
          title="Ваша корзина пуста"
          message="Пока пусто… Но идеальные средства уже ждут вас в каталоге!"
          linkText="Начать покупки"
          linkUrl="#"
        /> */} 
        <Routes>
             <Route index element={<LazyCatalogPage />} />
          <Route path="/product/:id" element={<LazyProductDetailPage />} />
                    <Route path="/basket" element={<LazyBasketPage />} />

        </Routes>
      </main>
      
      {/* </Suspense> */}
    </BrowserRouter>
  );
}

export default App;
