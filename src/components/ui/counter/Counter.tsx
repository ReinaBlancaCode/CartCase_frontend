import styles from './counter.module.scss'
import IconMinus from '@assets/icons/icon-minus.svg?react'
import IconPlus from '@assets/icons/icon-plus.svg?react'
import clsx from 'clsx'

type CounterProps = {
  value: number,
  maxValue: number,
  className?: string,
  style?: React.CSSProperties,
  onIncrement: () => void,
  onDecrement: () => void,
  handleKeyDownIncrement?: (e: React.KeyboardEvent) => void,
  handleKeyDownDecrement?: (e: React.KeyboardEvent) => void,
}

export const Counter = ({
  value,
  maxValue,
  className,
  onIncrement,
  onDecrement,
  handleKeyDownIncrement,
  handleKeyDownDecrement
}: CounterProps) => {
 
  return (    
    <div className={clsx(
      styles.counter, 
      className
    )}>
      <span 
        className={clsx(
          styles.counterButton,
          value===1 && styles.disabled
        )} 
        onClick={onDecrement}
        role='button'
        tabIndex={0}
        onKeyDown={handleKeyDownDecrement}
        title='Уменьшить количество товара'
        aria-label='Уменьшить количество товара'
        aria-disabled={value===1}>
          <IconMinus />
      </span>
      <span 
        className={styles.counterValue}
        aria-label={`Количество товара ${value}`}
        aria-live='polite'
          >
          {value}
      </span>
      <span 
        className={clsx(
          styles.counterButton,

          value===maxValue && styles.disabled
        )} 
        onClick={onIncrement}
        role='batton'
        tabIndex={0}
        onKeyDown={handleKeyDownIncrement}
        title='Увеличить количество товара'
        aria-label='Увеличить количество товара'>
        <IconPlus />
      </span>
    </div>
  )
}