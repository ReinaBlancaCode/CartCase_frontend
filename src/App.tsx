
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'

import { Footer } from "./components/layout/Footer/Footer";
import { Header } from "./components/layout/Header/Header";
import { lazy, useState } from 'react';
import { BasketPage } from './pages/BasketPage/BasketPage';
import { ProductDetails } from './components/ProductDetails/ProductDetails';

import  products from './data/products.json';
import { IconComponent } from './components/ui/iconComponent';
import IconLike from '@assets/icons/icon-like.svg?react';
import IconLikeFilled from '@assets/icons/icon-like-filled.svg?react';
import IconDelete from '@assets/icons/icon-basket-delete.svg?react'
import IconDeleteFilled from '@assets/icons/icon-basket-delete-filled.svg?react';
import IconLikeDisabled from '@assets/icons/icon-like-disabled.svg?react';
import ShareDefault from '@assets/icons/icon-share-default.svg?react';
import ShareHover from '@assets/icons/icon-share-hover.svg?react';
import SharePressed from '@assets/icons/icon-share-pressed.svg?react';
import { CustomButton } from './components/ui/button/Button';
import { ProductCardShort } from './components/Poducts/ProductCardShort';
import { Counter } from './components/ui/counter';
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
  const [isChosen, seIsChosen] = useState(false);
  const [isShared, seIsShared] = useState(false);
  const [currentValue, setCurrentValue] = useState(1);
  return (
    <BrowserRouter>
      {/* <Suspense fallback={<LoadingFallback />}> */}
      <Header />

<div style={{width: '100%', maxWidth: '1168px', margin: '0 auto', marginBlock: '50px'}}>

  <CustomButton 
    element={'button'} 
    height={'default'} 
    width={'default'}
  >
    Я -кнопка
  </CustomButton>

  <CustomButton 
    asChild
    element={'link'}
    height={'default'} 
    width={'full'}
  >
    <Link to={'/link'}>
      Я - ссылка по ширине родителя
    </Link>
  </CustomButton>

  <CustomButton
  element={'promoCode'}
  >
    Я - промокод
  </CustomButton>

  <CustomButton
  element={'promoCode'}
  codeSuccess
  >
    Я - активный промокод
  </CustomButton>

  <CustomButton 
    asChild
    element={'counter'}
    width={'large'}
    height={'large'}
  >
    <Counter 
      value={currentValue} 
      maxValue={products[0].stock} 
      onIncrement={() => {
        if(currentValue === products[0].stock) {
          return;
        }
        setCurrentValue(prev => Math.min(prev+1, products[0].stock));
      }}
      
      onDecrement={() => {
        if(currentValue === 1) {
          return;
        }
        setCurrentValue(prev => Math.max(1, prev-1));
      }}/>

  </CustomButton>





<ProductCardShort 
  product={products[0]} 
  value={0} 
  onDelete={() => {}} 
  onClick={() => {}} />
 

</div>

      <main>
        <div style={{display: 'flex', gap: '15px', height: '50px', alignItems: 'center'}}>
          <IconComponent 
            defaultImage={IconLike} 
            pressedImage={IconLikeFilled} 
            disabledImage={IconLikeDisabled}
            isChosen={isChosen}
            onClick={() => seIsChosen(!isChosen)} 
            disabled={true} 
            style={{width: '32px', height: '32px'}}
          />
          <IconComponent 
            defaultImage={IconDelete} 
            pressedImage={IconDeleteFilled}
            onClick={() => alert('delete')} 
            disabled={false} 
            style={{width: '32px', height: '32px'}}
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
        <ProductDetails productId="1" products={products} />
        <Routes>


           <Route index element={<LazyCatalogPage />} />

        </Routes>
      </main>
      
      {/* </Suspense> */}
    </BrowserRouter>
  );
}

export default App;
