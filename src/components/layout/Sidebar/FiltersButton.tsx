import styles from './Filters.module.scss';
import '../../../styles/globals/_container.scss';
import clsx from 'clsx';


interface FiltersButtonProps {
    onClick: () => void;
     isOpen: boolean;
}

export const FiltersButton = ({ onClick,isOpen }: FiltersButtonProps) => {
    return (
            <div className={clsx(styles.filters__iconWrapper, {
                [styles['filters__iconWrapper--open']]: isOpen // Добавляем класс при открытом состоянии
            })} onClick={onClick}>
                <svg className={styles.filters__icon} viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M13.4714 4.66667H1C0.447715 4.66667 0 4.21895 0 3.66667C0 3.11438 0.447715 2.66667 1 2.66667H13.4714C13.9066 1.12766 15.3216 0 17 0C18.6784 0 20.0934 1.12766 20.5286 2.66667H22.3333C22.8856 2.66667 23.3333 3.11438 23.3333 3.66667C23.3333 4.21895 22.8856 4.66667 22.3333 4.66667H20.5286C20.0934 6.20567 18.6784 7.33333 17 7.33333C15.3216 7.33333 13.9066 6.20567 13.4714 4.66667ZM15.3333 3.66667C15.3333 2.74619 16.0795 2 17 2C17.9205 2 18.6667 2.74619 18.6667 3.66667C18.6667 4.58714 17.9205 5.33333 17 5.33333C16.0795 5.33333 15.3333 4.58714 15.3333 3.66667Z" fill="currentColor" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M9.86198 15.3333H22.3333C22.8856 15.3333 23.3333 14.8856 23.3333 14.3333C23.3333 13.781 22.8856 13.3333 22.3333 13.3333H9.86198C9.42669 11.7943 8.0117 10.6667 6.33333 10.6667C4.65496 10.6667 3.23997 11.7943 2.80469 13.3333H1C0.447716 13.3333 0 13.781 0 14.3333C0 14.8856 0.447716 15.3333 1 15.3333H2.80469C3.23997 16.8723 4.65496 18 6.33333 18C8.0117 18 9.42669 16.8723 9.86198 15.3333ZM4.66667 14.3333C4.66667 13.4129 5.41286 12.6667 6.33333 12.6667C7.25381 12.6667 8 13.4129 8 14.3333C8 15.2538 7.25381 16 6.33333 16C5.41286 16 4.66667 15.2538 4.66667 14.3333Z" fill="currentColor" />
                </svg>

                <button
                    className={styles.filters__btn}
                >
                    <span className={styles.filters__title}>Фильтры</span>
                </button>
            </div>
        )
}