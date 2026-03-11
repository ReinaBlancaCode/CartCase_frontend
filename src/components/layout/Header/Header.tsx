import styles from '@/components/layout/Header/Header.module.scss';

//странный импорт - можно обойтись без дополнительного импорта
// сейчас сложно отследить - какие именно стили надо подклчать в компонент

// убрать нижнее подчеркивание перед стилем надо(все стили в папке globals)
// я бы пересмотрела архитектуру папки СТИЛИ:
// -что за global.css?
// -что за index.scss?

import IconLogo from "../../../assets/icons/icon-logo-descktop.svg?react";
import IconBurgerMenu from "../../../assets/icons/icon-burger-menu.svg?react";
import IconLike from "../../../assets/icons/icon-like.svg?react";
import IconBasket from "../../../assets/icons/icon-basket.svg?react";
import IconUser from "../../../assets/icons/icon-user.svg?react";
import IconSearch from "../../../assets/icons/icon-search.svg?react";
import { CustomInput } from "@/components/ui/Input/Input";
import { useState } from "react";

export const Header = () => {
  const [search, setSearch] = useState("");

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.header__wrapper}>
          {/* лого */}
          <IconLogo
            width={155}
            height={32}
            className={styles.header__logo}
          />

          {/* инпут + меню */}
          <div className={styles.header__centerBlock}>
            <button type="button" className={styles.header__btnBurger}>
              <IconBurgerMenu
                width={32}
                height={30}
                className={styles.header__iconBurger}
              />
            </button>

            <CustomInput
              placeholder="хочу найти"
              type="search"
              value={search}
              onChange={setSearch}
              className={styles.header__input}
              icon={
                <IconSearch
                  width={24}
                  height={24}
                  className={styles.header__iconSearchInput}
                />
              }
            />
          </div>

          {/* иконки */}
          <div className={styles.header__buttonsBlock}>
            <a
              className={styles.header__link}
              href="#"
              aria-label="Перейти на страницу Поиск"
            >
              <IconSearch
                width={32}
                height={32}
                className={styles.header__iconSearch}
              />
            </a>
            <a
              className={styles.header__link}
              href="#"
              aria-label="Перейти на страницу Избранное"
            >
              <IconLike
                width={24}
                height={24}
                className={styles.header__iconLike}
              />
            </a>
            <a
              className={styles.header__link}
              href="#"
              aria-label="Перейти на страницу В корзине"
            >
              <IconBasket
                width={24}
                height={24}
                className={styles.header__iconBasket}
              />
            </a>
            <a
              className={styles.header__link}
              href="#"
              aria-label="Перейти на страницу Личный кабинет"
            >
              <IconUser
                width={24}
                height={24}
                className={styles.header__iconUser}
              />
            </a>
          </div>
        </div>
      </div>
    </header>

  );
};
