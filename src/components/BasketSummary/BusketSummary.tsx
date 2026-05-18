import { cn } from '@/utils';
import styles from './basketSummary.module.scss';
import { useRef, useState } from 'react';
import { CustomInput } from '../ui/Input/Input';
import IconPromo from '@assets/icons/icon promo code.svg?react';
import CaretDown from '@assets/icons/CaretDown.svg?react';
import CaretRight from '@assets/icons/CaretRight.svg?react';
import DeletePromo from '@assets/icons/Cross.svg?react';
import { CustomButton } from '../ui/button/Button';
import Line from '@assets/icons/Line 17.svg?react';
import { modifyItemsWord } from '@/utils/modifyItemsWord';

export const BusketSummary = ({
  items,
  sum,
  discount,
  promos,
}: {
  items: number;
  sum: number;
  discount: number;
  promos: {
    name: string;
    discription: string;
    promoDiscount: number;
  }[]
}) => {
  //const [promoDiscountSum, setPromoDiscountSum] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [isPromoShown, setIsPromoShown] = useState(false);
  const [promoInputValue, setPromoInputValue] = useState('');

  const promoInputRef = useRef<HTMLInputElement>(null);

  const currentPromoData = promos.find((p) => p.name === appliedPromo);

  const setInputPromo = (name: string) => {
    setPromoInputValue(name);
  };

  const handleTogglePromo = (code: string) => {
    if (appliedPromo === code) {
      setAppliedPromo(null);
      setInputPromo('');
      setAppliedPromo(null);
    } else {
      setAppliedPromo(code);
      setInputPromo(code);
    }
  };

  const discountedSum = sum - discount;

  const promoDiscountSum = currentPromoData
    ? Math.round((currentPromoData.promoDiscount * discountedSum) / 100)
    : 0;

  const finalSum = discountedSum - promoDiscountSum;

  return (
    <div className={cn(styles.basketSummary)}>
      <div className={cn(styles.heading, styles.flexSpaceBetween)}>
        <h3 className={cn(styles.headingTitle)}>Ваш заказ</h3>
        <span className={cn(styles.headingItems)}>
          {items} {modifyItemsWord(items)}
        </span>
      </div>

      <div className={cn(styles.info)}>
        <div className={cn(styles.infoSum, styles.flexSpaceBetween)}>
          <span>
            {items} {modifyItemsWord(items)}
          </span>
          <span>{sum.toLocaleString()}₽</span>
        </div>
        <div className={cn(styles.infoDiscount, styles.flexSpaceBetween)}>
          <span>Скидка</span>
          <span>-{discount.toLocaleString()}₽</span>
        </div>
        <div className={cn(styles.infoPromo, styles.flexSpaceBetween)}>
          <span>Промокод</span>
          <span>{appliedPromo ? `-${promoDiscountSum.toLocaleString()}₽` : 'не применен'}</span>
        </div>
      </div>

      <div className={cn(styles.promoCodeInput, appliedPromo && styles.success)}>
        <CustomInput
          ref={promoInputRef}
          value={promoInputValue}
          onChange={setPromoInputValue}
          type={'text'}
          placeholder="введите промокод"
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
                      {promo.discription}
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
        <span>{finalSum.toLocaleString()}₽</span>
      </div>

      <CustomButton element={'button'} className={cn(styles.submitButton)} onSubmit={() => {}}>
        Оформить заказ
      </CustomButton>
    </div>
  );
};
