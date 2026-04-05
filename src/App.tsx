
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Footer } from "./components/layout/Footer/Footer";
import { Header } from "./components/layout/Header/Header";
import { lazy, useState } from 'react';
import { BasketPage } from './pages/BasketPage/BasketPage';
import { ProductDetails } from './components/ProductDetails/ProductDetails';

import  products from './data/products.json';
import { ProductCardShort } from './components/Poducts/ProductCardShort';
import { ModalWindow } from './components/ModalWindow/ModalWindow';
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
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <BrowserRouter>
      {/* <Suspense fallback={<LoadingFallback />}> */}
      <Header />

<div style={{width: '100%', maxWidth: '1168px', margin: '0 auto', marginBlock: '50px'}}>

  <ProductCardShort 
    product={products[0]} 
    value={1} 
    onDelete={() => alert('удалено')}
    onClick={() => alert('смотреть похожие')}
    />

<span style={{display: 'block', height: '50px'}} />

  <ProductCardShort 
    product={products[1]} 
    value={0} 
    onDelete={() => alert('удалено')}
    onClick={() => setIsModalOpen(true)} />

</div>

      <main>
        <ModalWindow 
          onClose={() => setIsModalOpen(false)}
          isOpen= {isModalOpen} />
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
