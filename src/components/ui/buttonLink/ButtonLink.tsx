import { Link } from 'react-router-dom';
import styles from './ButtonLink.module.scss';

interface ButtonLinkProps extends React.ComponentPropsWithRef<'a'> {
  to: string;
}

export const ButtonLink = ({ to, children, className, ...props }: ButtonLinkProps) => {
  return (
    <Link className={`${styles.buttonLink} ${className ? className : ''}`} to={to} {...props}>
      {children}
    </Link>
  );
};
