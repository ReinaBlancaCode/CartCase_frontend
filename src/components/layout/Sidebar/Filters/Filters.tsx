import styles from './Filters.module.scss';
import clsx from 'clsx';
import { Accordion } from '../Accordion';

const filtersData = {
    productTypes: [
        { id: 'perfume', label: 'парфюм' },
        { id: 'haircare', label: 'уход за волосами' },
        { id: 'facecare', label: 'уход за лицом' },
        { id: 'bodycare', label: 'уход за телом' },
        { id: 'makeup', label: 'декоративная косметика' },
    ],
    countries: [
        { id: 'russia', label: 'Россия' },
        { id: 'belarus', label: 'Белоруссия' },
        { id: 'korea', label: 'Корея' },
        { id: 'italy', label: 'Италия' },
    ],
    sortBy: [
        { id: 'popular', label: 'по популярности' },
        { id: 'hit', label: 'хит продаж' },
        { id: 'new', label: 'новинка' },
        { id: 'special', label: 'специальное предложение' },
    ],
    delivery: [
        { id: 'pickup', label: 'Самовывоз' },
        { id: 'free', label: 'Бесплатная' },
    ],
};

export const Filters = () => {
    return (

        <ul className={styles.filters__list}>
            <li>
                <span className={clsx(styles.filters__label, styles['filters__label--price'])}>Цена</span>

                <div className={styles.filters__priceRange}>
                    <div className={styles.filters__priceInput}>
                        <span className={styles.filters__priceLabelFrom}>от</span>
                        <input id="from" className={clsx(styles.filters__priceField, styles['filters__priceField--small'])} />
                    </div>
                    <svg className={styles.filters__stripe} viewBox="0 0 16 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 -0.000355244V1.24964H0V-0.000355244H16Z" fill="#202020" />
                    </svg>

                    <div className={styles.filters__priceInput}>
                        <span className={styles.filters__priceLabelTo}>до</span>
                        <input id="to" className={clsx(styles.filters__priceField, styles['filters__priceField--large'])} />
                    </div>
                </div>
            </li>

            <li>
                <label className={styles.filters__switch}>
                    <input className={styles.filters__checkbox} type="checkbox" />
                    <span className={styles.filters__labelSwitch}>В наличии</span>
                </label>
            </li>
            <li>
                <label className={styles.filters__switch}>
                    <input className={styles.filters__checkbox} type="checkbox" />
                    <span className={styles.filters__labelSwitch}>Рейтинг от 4.7</span>
                </label>
            </li>
            <li>
                <label className={styles.filters__switch}>
                    <input className={styles.filters__checkbox} type="checkbox" />
                    <span className={styles.filters__labelSwitch}>Со скидкой</span>
                </label>
            </li>
            <li>
                <Accordion title="Тип продукта" items={filtersData.productTypes} />
            </li>
            <li>
                <Accordion title="Страна" items={filtersData.countries} />
            </li>
            <li>
                <Accordion title="Сортировать" items={filtersData.sortBy} />
            </li>
            <li>
                <Accordion title="Доставка" items={filtersData.delivery} />
            </li>
        </ul>
    )
}