
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Footer } from "./components/layout/Footer/Footer";
import { Header } from "./components/layout/Header/Header";
import { lazy } from 'react';
//import { BasketPage } from './pages/BasketPage/BasketPage';

//import { ProductCardShort } from './components/Poducts/ProductCardShort';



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



function App() {
  
  return (
    <BrowserRouter>
      {/* <Suspense fallback={<LoadingFallback />}> */}
      <Header />



      <main>
    

        <Routes>


          <Route index element={<LazyCatalogPage />} />
          <Route path="/product/:id" element={<LazyProductDetailPage />} />
                    <Route path="/basket" element={<LazyBasketPage />} />

        </Routes>
      </main>
      <Footer />

      {/* </Suspense> */}
    </BrowserRouter>
  );
}

export default App;
