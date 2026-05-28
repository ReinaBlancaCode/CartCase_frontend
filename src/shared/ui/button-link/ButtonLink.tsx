import { Link, type LinkProps } from 'react-router-dom';
import styles from './ButtonLink.module.scss';

export const ButtonLink = ({ to, children, className, ...props }: LinkProps) => {
  return (
    <Link className={`${styles.buttonLink} ${className ? className : ''}`} to={to} {...props}>
      {children}
    </Link>
  );
};
