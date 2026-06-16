import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import clsx from 'clsx';

import { СhevronDownIcon } from '@/shared/assets/icons';

import styles from './FilterAccordion.module.scss';
import { type FilterAccordionProps } from './FilterAccordion.props';

export const FilterAccordion = ({ title, items }: FilterAccordionProps) => {
  const [searchParams] = useSearchParams();
  const hasParams = items.some(({ queryParam }) => searchParams.has(queryParam));

  const [isOpen, setIsOpen] = useState(hasParams);

  return (
    <section className={clsx(styles.accordion, { [styles.open]: isOpen })}>
      <h3 className={styles.heading}>
        <button className={styles.trigger} onClick={() => setIsOpen(!isOpen)}>
          {title}
          <СhevronDownIcon className={styles.chevronIcon} width={24} height={24} />
        </button>
      </h3>
      <ul className={styles.list}>
        {items.map((item, index) => (
          <li className={styles.item} key={index}>
            {item.component}
          </li>
        ))}
      </ul>
    </section>
  );
};
