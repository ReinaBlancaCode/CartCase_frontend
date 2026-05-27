import { useState } from 'react';
import styles from './Accordion.module.scss';
import clsx from 'clsx';


interface AccordionProps {
    title: string;
    items: Array<{ id: string; label: string }>;
}


export const Accordion = ({ title, items }: AccordionProps) => {

    const [isOpen, setisOpen] = useState(false)


    return (
        <div className={styles.accordion}>
            <button
                className={clsx(styles.accordion__btn, isOpen && styles.open)}
                onClick={() => setisOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                <span className={styles.accordion__title}>{title}</span>
                {isOpen ? (<svg
                    className={styles.accordion__arrow}
                     viewBox="0 0 17 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.281 1.28104L8.78104 8.78104C8.71139 8.85077 8.62867 8.90609 8.53762 8.94384C8.44657 8.98158 8.34898 9.00101 8.25042 9.00101C8.15186 9.00101 8.05426 8.98158 7.96321 8.94384C7.87216 8.90609 7.78945 8.85077 7.71979 8.78104L0.219792 1.28104C0.0790615 1.14031 0 0.94944 0 0.750417C0 0.551394 0.0790615 0.360522 0.219792 0.219792C0.360523 0.0790612 0.551394 0 0.750417 0C0.94944 0 1.14031 0.0790612 1.28104 0.219792L8.25042 7.1901L15.2198 0.219792C15.2895 0.150109 15.3722 0.0948337 15.4632 0.0571218C15.5543 0.0194098 15.6519 0 15.7504 0C15.849 0 15.9465 0.0194098 16.0376 0.0571218C16.1286 0.0948337 16.2114 0.150109 16.281 0.219792C16.3507 0.289474 16.406 0.3722 16.4437 0.463245C16.4814 0.554289 16.5008 0.651871 16.5008 0.750417C16.5008 0.848963 16.4814 0.946545 16.4437 1.03759C16.406 1.12863 16.3507 1.21136 16.281 1.28104Z" fill="currentColor" />
                </svg>
                ) : (<svg className={styles.accordion__arrow}
                 viewBox="0 0 17 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.281 8.78122C16.2114 8.85095 16.1287 8.90627 16.0376 8.94401C15.9466 8.98175 15.849 9.00118 15.7504 9.00118C15.6519 9.00118 15.5543 8.98175 15.4632 8.94401C15.3722 8.90627 15.2894 8.85095 15.2198 8.78122L8.25042 1.8109L1.28104 8.78122C1.14031 8.92195 0.94944 9.00101 0.750417 9.00101C0.551394 9.00101 0.360523 8.92195 0.219792 8.78122C0.0790615 8.64048 3.92322e-09 8.44961 0 8.25059C-3.92322e-09 8.05157 0.0790615 7.8607 0.219792 7.71996L7.71979 0.219965C7.78945 0.150232 7.87216 0.0949136 7.96321 0.0571704C8.05426 0.0194272 8.15186 0 8.25042 0C8.34898 0 8.44657 0.0194272 8.53762 0.0571704C8.62867 0.0949136 8.71139 0.150232 8.78104 0.219965L16.281 7.71996C16.3508 7.78962 16.4061 7.87234 16.4438 7.96338C16.4816 8.05443 16.501 8.15203 16.501 8.25059C16.501 8.34915 16.4816 8.44675 16.4438 8.5378C16.4061 8.62884 16.3508 8.71156 16.281 8.78122Z" fill="currentColor" />
                </svg>)
                }
            </button>
            <div className={clsx(
                styles.accordion__collapse,
                isOpen && styles.open
            )}>
                <ul className={styles.accordion__list}>
                    {items.map((item) => (
                        <li key={item.id}>

                            <input type="checkbox" className={styles.accordion__checkbox} id={item.id} />
                            <label htmlFor={item.id} className={styles.accordion__label}>

                                <svg className={styles.accordion__icon}  viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="16" height="16" rx="2" fill="#202020" />
                                </svg>
                                <span>{item.label}</span>
                            </label>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}