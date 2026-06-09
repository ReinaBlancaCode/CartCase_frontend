import { useRef, useState } from 'react';
import { modifyItemsWord } from '@/shared/lib/utils/modifyItemsWord';
import { cn } from '@/shared/lib';
import { CaretDown, CaretRight, DeletePromo, IconPromo, Line } from '@/shared/assets/icons';
import { CustomButton } from '@/shared/ui/button/Button';
import { CustomInput } from '@/shared/ui/Input/Input';

import styles from './CartSummary.module.scss';
import { useCart } from '@/entities/cart/api/useCart';

//моковые данные промокодов
const promos = [
  {
    name: 'PROMO12345',
    description: 'Скидка 15% при заказе от 2000 руб.',
  },
  {
    name: 'ProMoCa25%',
    description: 'Скидка 25% при заказе от 5000 руб.',
  },
  {
    name: 'DCANDEL30%',
    description: 'Скидка 30% при заказе товаров определенной категории',
  },
];

export const CartSummary = () => {
  const { cart, placeOrder } = useCart();
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [isPromoShown, setIsPromoShown] = useState(false);
  const [promoInputValue, setPromoInputValue] = useState('');

  const promoInputRef = useRef<HTMLInputElement>(null);

  //const currentPromoData = promos.find((p) => p.name === appliedPromo);

  const setInputPromo = (name: string) => {
    setPromoInputValue(name);
  };

  const handleTogglePromo = (code: string) => {
    if (appliedPromo === code) {
      setAppliedPromo(null);
      setInputPromo('');
    } else {
      setAppliedPromo(code);
      setInputPromo(code);
    }
  };

  const handleChange = (value: string) => {
    const allowedChars = value.match(/[a-zA-Z0-9\p{P}\p{S}]/gu) || [];
    const cleanValue = allowedChars.join('');
    
    if (cleanValue.length <= 10) {
      setPromoInputValue(cleanValue);
    }
  };

  const promoDiscountSum = cart.promo_discount_amount;
  const finalSum = cart.total_amount ?? 0;

  return (
    <div className={cn(styles.basketSummary)}>
      <div className={cn(styles.heading, styles.flexSpaceBetween)}>
        <h3 className={cn(styles.headingTitle)}>Ваш заказ</h3>
        <span className={cn(styles.headingItems)}>
          {cart.total_items} {modifyItemsWord(cart.total_items ?? 0)}
        </span>
      </div>

      <div className={cn(styles.info)}>
        <div className={cn(styles.infoSum, styles.flexSpaceBetween)}>
          <span>
            {cart.total_items} {modifyItemsWord(cart.total_items ?? 0)}
          </span>
          <span>{cart?.base_subtotal_amount?.toLocaleString() ?? 0} ₽</span>
        </div>
        <div className={cn(styles.infoDiscount, styles.flexSpaceBetween)}>
          <span>Скидка</span>

          <span> {(cart.product_discount_amount?.toLocaleString() ?? 0) + ' ₽'}</span>
        </div>
        <div className={cn(styles.infoPromo, styles.flexSpaceBetween)}>
          <span>Промокод</span>
          <span>{appliedPromo ? `-${promoDiscountSum?.toLocaleString()} ₽` : 'не применен'}</span>
        </div>
      </div>

      <div className={cn(styles.promoCodeInput, appliedPromo && styles.success)}>
        <CustomInput
          ref={promoInputRef}
          value={promoInputValue}
          onChange={handleChange}
          type={'text'}
          placeholder='введите промокод'
        />
        {appliedPromo ? (
          <DeletePromo
            width={24}
            height={24}
            className={cn(styles.promoCodeInputButton)}
            onClick={() => {
              setInputPromo('');
              setAppliedPromo(null);
            }}
          />
        ) : (
          <CaretRight
            width={24}
            height={24}
            className={cn(styles.promoCodeInputButton)}
            onClick={() => {}}
          />
        )}
        {appliedPromo && <span className={styles.promoCodeConfirm}>промокод применен</span>}
      </div>

{/* отображаем список промокодов из моковых данных */}
      <div className={cn(styles.promoCodeList)}>
        <div className={cn(styles.flexSpaceBetween)}>
          <div className={cn(styles.promoCodeListHeader)}>
            <IconPromo />
            <span>Промокоды</span>
          </div>
          <CaretDown
            className={cn(styles.promoCodeShown, !isPromoShown && styles.promoCodeHidden)}
            onClick={() => setIsPromoShown(!isPromoShown)}
          />
        </div>
        {isPromoShown && (
          <div className={cn(styles.promoCodeRegister)}>
            {promos.map((promo) => {
              const isCurrentAdded = appliedPromo === promo.name;
              return (
                <div key={promo.name} className={cn(styles.promoCodeRegisterItem)}>
                  <div className={cn(styles.promoCodeListItem)}>
                    <span className={cn(styles.promoCodeListItemName)}>{promo.name}</span>
                    <span className={cn(styles.promoCodeListItemDiscription)}>
                      {promo.description}
                    </span>
                  </div>
                  <CustomButton
                    codeSuccess={isCurrentAdded}
                    element={'promoCode'}
                    className={cn(styles.promoCodeListItemButton)}
                    onClick={() => {
                      handleTogglePromo(promo.name);
                    }}
                  >
                    {isCurrentAdded ? 'Применен' : 'Применить'}
                  </CustomButton>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className={cn(styles.basketSummaryMessage)}>
        доставим в течении 3-х дней после подтверждения оплаты
      </div>

      <Line />

      <div className={cn(styles.totalSum, styles.flexSpaceBetween)}>
        <span>Итог</span>
        <span>{finalSum.toLocaleString()} ₽</span>
      </div>

      <CustomButton
        element={'button'}
        className={cn(styles.submitButton)}
        onClick={() => placeOrder()}
      >
        Оформить заказ
      </CustomButton>
    </div>
  );
};
