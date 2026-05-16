import { CustomInput } from '@/components/ui/Input/Input';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import IconLogo from '../../../assets/icons/icon-logo-descktop.svg?react';
import IconBurgerMenu from '../../../assets/icons/icon-burger-menu.svg?react';
import IconLike from '../../../assets/icons/icon-like.svg?react';
import IconBasket from '../../../assets/icons/icon-basket.svg?react';
import IconUser from '../../../assets/icons/icon-user.svg?react';
import IconSearch from '../../../assets/icons/icon-search.svg?react';
import styles from '@/components/layout/Header/Header.module.scss';
import { cn } from '@/utils';
import { ROUTES } from '@/config';

export const Header = () => {
  const [search, setSearch] = useState('');

  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        {/* лого */}
        <Link to="/">
          <IconLogo height={32} className={styles.header__logo} />
        </Link>
        {/* инпут + меню */}
        <div className={styles.header__centerBlock}>
          <button type="button" className={styles.header__btnBurger}>
            <IconBurgerMenu width={32} height={30} className={styles.header__iconBurger} />
          </button>

          <CustomInput
            placeholder="хочу найти"
            type="search"
            value={search}
            onChange={setSearch}
            className={styles.header__input}
            icon={<IconSearch width={24} height={24} className={styles.header__iconSearchInput} />}
          />
        </div>

        {/* иконки */}
        <div className={styles.header__buttonsBlock}>
          <button type="button" className={cn(styles.header__btnBurger, styles.header__link)}>
            <IconBurgerMenu width={32} height={30} className={styles.header__iconMobile} />
          </button>
          <a className={styles.header__link} href="#" aria-label="Перейти на страницу Поиск">
            <IconSearch width={32} height={32} className={styles.header__iconMobile} />
          </a>
          <a
            className={styles.header__link}
            href={ROUTES.Favorites}
            aria-label="Перейти на страницу Избранное"
          >
            <IconLike width={24} height={24} className={styles.header__iconLike} />
          </a>
          <Link
            to={ROUTES.Basket}
            className={styles.header__link}
            aria-label="Перейти на страницу Корзины"
          >
            <IconBasket width={24} height={24} className={styles.header__iconBasket} />
          </Link>
          <a
            className={styles.header__link}
            href="#"
            aria-label="Перейти на страницу Личный кабинет"
          >
            <IconUser width={24} height={24} className={styles.header__iconUser} />
          </a>
        </div>
      </div>
    </header>
  );
};
