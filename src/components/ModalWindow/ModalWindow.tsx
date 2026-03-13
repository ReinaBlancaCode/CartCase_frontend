import { FC } from "react";
import styles from "@/components/ModalWindow/ModalWindow.module.scss";
import IconCloseModal from "../../assets/icons/icon-close-modal.svg?react";


interface ModalWindowProps {
  onClose?: () => void;
}

export const ModalWindow: FC <ModalWindowProps> = ({ onClose }) => {
  return (
    <div className={styles.modal}>
      <div className={styles.modal__content}>
        <button className={styles.modal__btnClose} onClick={onClose} type="button">
          <IconCloseModal
            className={styles.modal__iconClose}
            width={20}
            height={20}
          />
        </button>
        <div className={styles.modal__inner}>
          <span className={styles.modal__innerTitle}>Важно!</span>  
          <span className={styles.modal__innerDescription}>
           Некоторые товары в&nbsp;вашей корзине закончились и&nbsp;не&nbsp;доступны для заказа
          </span>
          <span className={styles.modal__innerText}>
           Вы&nbsp;можете посмотреть похожие или удалить&nbsp;их из&nbsp;корзины
          </span>
          <button className={styles.modal__btnModal} onClick={onClose} type="button">Хорошо</button>
        </div>
      </div>
    </div>
  );
};