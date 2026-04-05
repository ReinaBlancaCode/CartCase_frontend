import { FC } from "react";
import styles from "@/components/ModalWindow/ModalWindow.module.scss";
import { ModalUI } from "../ui/modal/Modal";


interface ModalWindowProps {
  onClose: () => void;
  isOpen: boolean;
}

export const ModalWindow: FC <ModalWindowProps> = ({ onClose, isOpen }) => {
  return (
    <ModalUI 
      variant='message' 
      isOpen={isOpen} 
      onClose={onClose}
    >
      <div className={styles.modal__inner}>
        <span className={styles.modal__innerTitle}>Важно!</span>  
        <span className={styles.modal__innerDescription}>
          Некоторые товары в&nbsp;вашей корзине закончились&nbsp;и&nbsp;не&nbsp;доступны для заказа
        </span>
        <span className={styles.modal__innerText}>
          Вы можете посмотреть похожие или&nbsp;удалить их
        </span>
        <button className={styles.modal__btnModal} onClick={onClose} type="button">Хорошо</button>
      </div>
    </ModalUI>
  );
};