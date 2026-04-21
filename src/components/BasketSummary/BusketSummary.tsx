import { cn } from "@/utils"
import styles from './basketSummary.module.scss'
import { useState } from "react";
import { CustomInput } from "../ui/Input/Input";
import IconPromo from '@assets/icons/icon promo code.svg?react'
import CaretDown from '@assets/icons/CaretDown.svg?react'
import { CustomButton } from "../ui/button/Button";
import Line from '@assets/icons/Line 17.svg?react'

export const BusketSummary = ({
  items,
  oldSum,
  discount,
  promos,
}: {
  items: number;
  oldSum: number;
  discount: number;
  promos: {
    name: string,
    discription: string,
    promoDiscount: number
  },

}) => {
  const [ promoDiscountSum, setPromoDiscountSum ] = useState(0);
  const [ isPromoAdded, setIsPromoAdded ] = useState(false);

  const [totalSum, setTotalSum] = useState(0);

  return (
    <div className={cn(styles.basketSummary)}>
      <div className={cn(styles.heading, styles.flexSpaceBetween)}>
        <h3 className={cn(styles.headingTitle)}>Ваш заказ</h3>
        <span className={cn(styles.headingItems)}>{items} товаров</span>
      </div>

      <div className={cn(styles.info)}>
        <div className={cn(styles.infoSum, styles.flexSpaceBetween)}>
          <span>{items} товаров</span>
          <span>{oldSum}₽</span>
        </div>
        <div className={cn(styles.infoDiscount, styles.flexSpaceBetween)}>
          <span>Скидка</span>
          <span>-{discount}₽</span>
        </div>
        <div className={cn(styles.infoPromo, styles.flexSpaceBetween)}>
          <span>Промокод</span>
          <span>{isPromoAdded ? `-${promoDiscountSum}₽` : 'не применен'}</span>
        </div>
      </div>

      <div className={cn(styles.promoCodeInput)}>
        <CustomInput onChange={() => {}} type={'text'} />
        {isPromoAdded && <span>промокод применен</span>}
      </div>

      <div className={cn(styles.promoCodeList)}>
        <div className={cn(styles.flexSpaceBetween)}>
          <div className={cn(styles.promoCodeListHeader)}>
            <IconPromo />
            <span>Промокоды</span>
          </div>
          <CaretDown />
        </div>
        <div className={cn(styles.flexSpaceBetween)}>
          <div className={cn(styles.promoCodeListItem)}>
            <span className={cn(styles.promoCodeListItemName)}>{promos.name}</span>
            <span className={cn(styles.promoCodeListItemDiscription)}>{promos.discription}</span>
          </div>
          <CustomButton className={cn(styles.promoCodeListItemButton)}>Применить</CustomButton>
        </div>
      </div>

      <div className={cn(styles.basketSummaryMessage)}>
        доставим в течении 3-х дней после подтверждения оплаты
      </div>

      <Line />

      <div className={cn(styles.totalSum, styles.flexSpaceBetween)}>
        <span>Итог</span>
        <span>{totalSum}₽</span>
      </div>

      <button 
        className={cn(styles.submitButton)} 
        onSubmit={() => {}}>
        Оформить заказ
      </button>
    </div>
  );
};