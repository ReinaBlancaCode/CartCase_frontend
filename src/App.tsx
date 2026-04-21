import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Footer } from './components/layout/Footer/Footer';
import { Header } from './components/layout/Header/Header';
import { lazy, useEffect } from 'react';
import BasketPage from './pages/BasketPage/BasketPage';
import { RootClassManager } from './utils/RootClassManager';
import { useProductState } from './store/useProductsState';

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

      {/* </Suspense> */}
    </BrowserRouter>
  );
}

export default App;
