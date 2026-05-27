import React, { FC, useState } from "react";
import styles from './iconComponent.module.scss';
import clsx from "clsx";

interface IconComponentProps {
  defaultImage: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  hoverImage?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  pressedImage: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  disabledImage?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  isChosen?: boolean;
  className?: string;
  style?: React.CSSProperties;
  disabled: boolean;
  onClick: () => void; 
}

export const IconComponent: FC<IconComponentProps> =  ({
  defaultImage: DefaultImage,
  hoverImage: HoverImage,
  pressedImage: PressedImage,
  disabledImage: DisabledImage,
  isChosen,
  className,
  style,
  onClick,
  disabled = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick();
    }
  };

  const getCurrentImage = () => {
    return (isHovered && HoverImage) 
    ? <HoverImage /> 
    : (isChosen || isHovered)  ? <PressedImage /> 
    : (disabled && DisabledImage) ? <DisabledImage />
    : <>
        <DefaultImage className={styles.default}/>
        <PressedImage className={styles.filled}/>
      </>
  }

  return(
  <div 
    onClick={!disabled ? onClick : undefined} 
    onKeyDown={handleKeyDown}
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
    className={clsx(
      styles.iconComponent,
      isChosen && styles.isChosen,
      disabled && styles.disabled,
      className)} 
    role='button'
    tabIndex={disabled ? -1 : 0}
    aria-disabled={disabled}
    style={style}
    >
      {getCurrentImage()}
  </div>
  )
}