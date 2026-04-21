import { FC } from "react";
import { CustomButton } from "../ui/button/Button";
import styles from './emptyState.module.scss'
import { Link } from "react-router";
import { cn } from "@/utils";

interface EmptyStateProps {
  title: string;
  text: string;
  btnText: string;
  link?: string;
  className: string
}

export const EmptyState: FC<EmptyStateProps> = ({
  title,
  text,
  btnText,
  link='/',
  className
}) => {
  return (
    <article className={cn(styles.emptyState, className)}>
      <div className={styles.emptyStateContent}> 
        <h3 className={styles.emptyStateTitle}>{title}</h3>
        <p className={styles.emptyStateText}>{text}</p>
      </div>
      <Link to={link} className={styles.emptyStateLink}>
        <CustomButton 
          mode='button'
          text={btnText}
          className={styles.emptyStateButton}
        />
      </Link>
    </article>
  )
}