import { useEffect, useRef, useState } from 'react';

import { useCart } from '@/entities/cart';

import { CaretDown, CaretRight, DeletePromo, IconPromo, Line } from '@/shared/assets/icons';
import { cn } from '@/shared/lib';
import { modifyItemsWord } from '@/shared/lib/utils/modifyItemsWord';
import { CustomInput } from '@/shared/ui/Input/Input';
import { CustomButton } from '@/shared/ui/button/Button';

import styles from './CartSummary.module.scss';

export const CartSummary = () => {
  const { cart, placeOrder, isPlacingOrder, promoCodes, removePromo, applyPromo } = useCart();
  // const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  //дублирует логику, делаем запрос на сервер и оттуда вытаскиваем текущий промокод
  const [isPromoShown, setIsPromoShown] = useState(false);
  const [promoInputValue, setPromoInputValue] = useState(cart.promo_code ?? '');
  const [isErrorPromo, setIsErrorPromo] = useState(false);
  const [isOrderSubmitting, setIsOrderSubmitting] = useState(false);

  const promoInputRef = useRef<HTMLInputElement>(null);
  const isOrderSubmittingRef = useRef(false);

  const currentAppliedPromo = cart.promo_code;

  //СИНХРОНИЗАЦИЯ: Чтобы инпут обновлялся, когда промокод применяется или удаляется
  useEffect(() => {
    setPromoInputValue(currentAppliedPromo ?? '');
  }, [currentAppliedPromo]);

  //применение промокода и отправка на бэк
  const handleApplyPromo = (code: string) => {
    applyPromo(code, {
      onSuccess: () => {
        setIsErrorPromo(false);
      },
      onError: (error) => {
        console.error('Поймали ошибку:', error);
        setIsErrorPromo(true);
      },
    });
  };

  //удаление промокода и отправка на бэк
  const handleRemovePromo = () => {
    removePromo();
    setPromoInputValue('');
  };

  // Переключение промокода из списка доступных
  const handleTogglePromo = (code: string) => {
    // 1. Если текущий промокод совпадает с выбранным, удаляем его
    if (currentAppliedPromo === code) {
      handleRemovePromo();
    } else {
      // 2. Иначе удаляем текущий промокод и применяем выбранный
      handleRemovePromo();
      handleApplyPromo(code);
    }
  };

  //проверка промокода
  const hasActivePromo = Boolean(cart?.promo_code);

  //ввод промокода input
  const handleChange = (value: string) => {
    const allowedChars = value.match(/[a-zA-Z0-9\p{P}\p{S}]/gu) || [];
    const cleanValue = allowedChars.join('');

    if (cleanValue.length <= 10) {
      setPromoInputValue(cleanValue);
    }
  };

  const promoDiscountSum = cart.promo_discount_amount;
  const finalSum = cart.total_amount ?? 0;

  const handlePlaceOrder = () => {
    if (isOrderSubmittingRef.current || isOrderSubmitting || isPlacingOrder) {
      return;
    }

    isOrderSubmittingRef.current = true;
    setIsOrderSubmitting(true);
    placeOrder();
  };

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

          <span>
            {cart.product_discount_amount !== 0
              ? `-${cart.product_discount_amount?.toLocaleString()} ₽`
              : '0 ₽'}
          </span>
        </div>
        <div className={cn(styles.infoPromo, styles.flexSpaceBetween)}>
          <span>Промокод</span>
          <span>
            {promoDiscountSum !== 0 ? `-${promoDiscountSum?.toLocaleString()} ₽` : 'не применен'}
          </span>
        </div>
      </div>

      <div
        className={cn(
          styles.promoCodeInput,
          currentAppliedPromo && styles.success,
          isErrorPromo && styles.error
        )}
      >
        <CustomInput
          ref={promoInputRef}
          value={promoInputValue}
          onChange={handleChange}
          type={'text'}
          placeholder='введите промокод'
        />
        {currentAppliedPromo ? (
          <DeletePromo
            width={24}
            height={24}
            className={cn(styles.promoCodeInputButton)}
            onClick={() => {
              handleRemovePromo();
            }}
          />
        ) : (
          <CaretRight
            width={24}
            height={24}
            className={cn(styles.promoCodeInputButton)}
            onClick={() => {
              handleApplyPromo(promoInputValue);
            }}
          />
        )}
        {currentAppliedPromo && <span className={styles.promoCodeConfirm}>промокод применен</span>}
        {isErrorPromo && <span className={styles.promoCodeError}>промокод недействителен</span>}
      </div>

      {/* отображаем список промокодов */}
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
            {promoCodes.map((promo) => {
              const isCurrentAdded = currentAppliedPromo === promo.code;
              return (
                <div key={promo.code} className={cn(styles.promoCodeRegisterItem)}>
                  <div className={cn(styles.promoCodeListItem)}>
                    <span className={cn(styles.promoCodeListItemName)}>{promo.code}</span>
                    <span className={cn(styles.promoCodeListItemDiscription)}>
                      {promo.discount_label}
                    </span>
                  </div>
                  <CustomButton
                    codeSuccess={isCurrentAdded}
                    element={'promoCode'}
                    className={cn(styles.promoCodeListItemButton)}
                    onClick={() => {
                      handleTogglePromo(promo.code);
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
        onClick={handlePlaceOrder}
        type='button'
        disabled={isOrderSubmitting || isPlacingOrder}
      >
        Оформить заказ
      </CustomButton>
    </div>
  );
};
