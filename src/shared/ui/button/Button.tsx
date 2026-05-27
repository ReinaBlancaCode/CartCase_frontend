import React from 'react';
import clsx from 'clsx';
import styles from './CustomButton.module.scss'; 
import { Slot } from '@radix-ui/react-slot'
import { cva, VariantProps } from 'class-variance-authority'


const buttonVariants = cva(
  styles.component,
  {
    variants: {
      element: {
        button: styles.button,
        link: styles.link,
        counter: styles.counter,
        promoCode: styles.promo,
      },
      codeSuccess: {
        true: styles.promoCodeSuccess,
      },
      width: {
        full: styles.fullWidth,
        promo: styles.width150,
        default: styles.width183,
        large: styles.width240
        
      },
      height: {
        small: styles.height30,
        default: styles.height35,
        large: styles.height44
      }
    }
  }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants>{
  asChild?: boolean
}


export const CustomButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    element, 
    codeSuccess,
    width, 
    height, 
    asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={clsx(buttonVariants({ element, codeSuccess, width, height, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)


