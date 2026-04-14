import { useState } from 'react';
import styles from './BasketPage.module.scss';
import { ModalWindow } from '@/components/ModalWindow/ModalWindow';
//import { IconComponent } from '@/components/ui/iconComponent';
import { IconComponent } from '../../components/ui/iconComponent/IconComponent';
import IconLike from '@assets/icons/icon-like.svg?react';
import IconLikeFilled from '@assets/icons/icon-like-filled.svg?react';
import IconDelete from '@assets/icons/icon-basket-delete.svg?react'
import IconDeleteFilled from '@assets/icons/icon-basket-delete-filled.svg?react';
import IconLikeDisabled from '@assets/icons/icon-like-disabled.svg?react';
import ShareDefault from '@assets/icons/icon-share-default.svg?react';
import ShareHover from '@assets/icons/icon-share-hover.svg?react';
import SharePressed from '@assets/icons/icon-share-pressed.svg?react';
import { ProductCardShort } from '@/components/Poducts/ProductCardShort';
import products from '@/data/products.json';

const BasketPage = () => {


  const [isChosen, setIsChosen] = useState(false);
  const [isShared, setIsShared] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Функции для ProductCardShort
  const handleDelete = (itemId: number) => {
    console.log('Удаляем товар:', itemId);
    // Логика удаления
  };

  const handleSimilarClick = () => {
    console.log('Показать похожие');
    // Логика показа похожих
  };


  return (
    <section className={styles.basketPage}>
      <ProductCardShort
      product={products[0]}  // ← первый товар из данных
        value={1}              // ← количество
        onDelete={handleDelete}
        onClick={handleSimilarClick}
      />
      <div style={{ display: 'flex', gap: '15px', height: '50px', alignItems: 'center' }}>
        <IconComponent
          defaultImage={IconLike}
          pressedImage={IconLikeFilled}
          disabledImage={IconLikeDisabled}
          isChosen={isChosen}
          onClick={() => setIsChosen(!isChosen)}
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
          onClick={() => setIsShared(!isShared)}
          disabled={false}
          isChosen={isShared}
        />
      </div>
      <button
        className={styles.basketPage__button}
        type="button"
        onClick={openModal}
      >
        Открыть модальное окно
      </button>
      {isModalOpen && <ModalWindow onClose={closeModal} isOpen={isModalOpen} />}
    </section>

  )
}

export default BasketPage