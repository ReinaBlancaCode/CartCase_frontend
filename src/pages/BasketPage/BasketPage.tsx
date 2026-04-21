import { useState } from 'react';
import styles from './BasketPage.module.scss';
import { ModalWindow } from '@/components/ModalWindow/ModalWindow';
//import { IconComponent } from '@/components/ui/iconComponent';
import { IconComponent } from '../../components/ui/iconComponent/IconComponent';
import IconLike from '@assets/icons/icon-like.svg?react';
import IconLikeFilled from '@assets/icons/icon-like-filled.svg?react';
import IconDelete from '@assets/icons/icon-basket-delete.svg?react';
import IconDeleteFilled from '@assets/icons/icon-basket-delete-filled.svg?react';
import IconLikeDisabled from '@assets/icons/icon-like-disabled.svg?react';
import ShareDefault from '@assets/icons/icon-share-default.svg?react';
import ShareHover from '@assets/icons/icon-share-hover.svg?react';
import SharePressed from '@assets/icons/icon-share-pressed.svg?react';
import { ProductCardShort } from '@/components/Poducts/ProductCardShort';
import products from '@/data/products.json';
import { BusketSummary } from '@/components/BasketSummary';
import { BasketItemsListUI } from '@/components/BasketItemsList';
import { EmptyState } from '@/components/EmptyState';

const BasketPage = () => {
  const [isChosen, setIsChosen] = useState(false);
  const [isShared, setIsShared] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const [basketProducts, setBasketProducts] = useState(products);

  // Функции для ProductCardShort
  const handleDelete = (itemId: number) => {
    console.log('Удаляем товар:', itemId);
    // Логика удаления
  };

  const handleSimilarClick = () => {
    console.log('Показать похожие');
    // Логика показа похожих
  };

  const basketItems = basketProducts.slice(0, 2);
  const basketUnavailableItems = basketProducts.slice(-2);

  if (!basketProducts || basketProducts.length === 0)
    return (
      <div className={styles.basketEmptyList}>
        <h2 className={styles.basketEmptyListTitle}>Корзина</h2>
        <EmptyState
          title={'Ваша корзина пуста'}
          text={'Пока пусто… Но идеальные средства уже ждут вас в каталоге!'}
          btnText={'Начать покупки'}
          className={styles.basketEmptyListContent}
        />
      </div>
    );

  return (
    <section className={styles.basketPageSection}>
      <div className={styles.basketListGroups}>
        <BasketItemsListUI items={basketItems} variant={'availableItems'} />
        <BasketItemsListUI items={basketUnavailableItems} variant={'unavailableItems'} />
      </div>

      <BusketSummary
        items={3}
        oldSum={1530}
        discount={432}
        promos={{
          name: 'PROMO2026',
          discription: 'PROMO2026_disc',
          promoDiscount: 15,
        }}
      />
    </section>
  );
};

export default BasketPage;
