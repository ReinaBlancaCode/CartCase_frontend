import React from 'react';
import clsx from 'clsx';
import styles from './CustomButton.module.scss'; 

interface CustomButtonProps {
  children?: React.ReactNode;
  text?: string;
  variant?: 'add' | 'not-available'; 
    disabled?: boolean;
  onClick?: () => void;
  className?: string;

  count?: number; // Количество товара
  mode?: 'button' | 'counter'; // Режим: простая кнопка или счётчик
  onIncrement?: () => void; // +1
  onDecrement?: () => void; // -1
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  text,
  variant = 'add',
  disabled = false,
  onClick,
  className,
}) => {
  return (
    <button
      className={clsx(
        styles.button,
        styles[`button--${variant}`],
        disabled && styles['button--disabled'],
        className
      )}
      disabled={disabled}
      onClick={onClick}
      tabIndex={!children ? 0 : -1}
    >
      {children ? children : text}
    </button>
  );
};
