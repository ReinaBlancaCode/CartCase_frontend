
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Footer } from "./components/layout/Footer/Footer";
import { Header } from "./components/layout/Header/Header";
import { lazy } from 'react';
import { BasketPage } from './pages/BasketPage/BasketPage';
import { ProductDetails } from './components/ProductDetails/ProductDetails';

import  products from './data/products.json';
// import type { Product } from "./data/types.ts";

const LazyCatalogPage = lazy(() => import('./pages/CatalogPage/CatalogPage'));


//Заготовка под лоадер
// const LoadingFallback = () => (
// 	<div className="loading-container">
// 		<div className="loading-spinner"></div>
// 		<p>Загрузка...</p>
// 	</div>
// );

function App() {
  return (
    <BrowserRouter>
      {/* <Suspense fallback={<LoadingFallback />}> */}
      <Header />
      <main>
        
        <BasketPage />
        <ProductDetails productId="1" products={products} />
        <Routes>


           {/* <Route index element={<LazyCatalogPage />} /> */}

        </Routes>
      </main>
      <Footer />

      {/* </Suspense> */}
    </BrowserRouter>
  );
}

export default App;
