
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Footer } from "./components/layout/Footer/Footer";
import { Header } from "./components/layout/Header/Header";
import { lazy } from 'react';
import { BasketPage } from './pages/BasketPage/BasketPage';
import { ProductDetails } from './components/ProductDetails/ProductDetails';

import  products from './data/products.json';
import { ProductCardShort } from './components/Poducts/ProductCardShort';
import { EmptyState } from './components/EmptyState';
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
    onClick={() => alert('смотреть похожие')} />

</div>

      <main>
        <EmptyState 
          title='Ваша корзина пуста'
          text='Пока пусто… Но идеальные средства уже ждут вас в каталоге!'
          btnText='Начать покупки'
        />
        <span style={{display: 'block', height: '50px'}} />
        <EmptyState 
          title='В избранном пока пусто'
          text='Добавляйте товары, чтобы не потерять понравившиеся'
          btnText='Начать покупки'
        />
        <span style={{display: 'block', height: '50px'}} />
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
