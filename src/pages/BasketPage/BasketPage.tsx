import { useState } from 'react';
import styles from './BasketPage.module.scss';
import { ModalWindow } from '@/components/ModalWindow/ModalWindow';

export const BasketPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

    return (
        <section  className={styles.basketPage}>
            <button
              className={styles.basketPage__button}
              type="button"
              onClick={openModal}
            >
              Открыть модальное окно
            </button>
            {isModalOpen && <ModalWindow onClose={closeModal} />}
        </section>
        
    )
}