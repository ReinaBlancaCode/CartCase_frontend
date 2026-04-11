import styles from '@/components/layout/Footer/Footer.module.scss';
import IconLogo from "../../../assets/icons/icon-logo-descktop.svg?react";
import IconVk from "../../../assets/icons/icon-link-Vk.svg?react";
import IconTg from "../../../assets/icons/icon-link-Tg.svg?react";


export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footer__wrapper}>
                    <div className={styles.footer__x}>
                        <a href="#" className={styles.footer__logoLink}>
                            <IconLogo
                                width={155}
                                height={32}
                                className={styles.footer__logo}
                            />
                        </a>
                        <div className={styles.footer__social}>
                            <p className={styles.footer__socialText}>
                                Подписывайтесь на&nbsp;наши социальные сети
                            </p>
                            <p className={styles.footer__socialTextTablet}>
                                Подписывайтесь на наши соц. сети
                            </p>
                            <ul className={styles.footer__socialList}>
                                <li className={styles.footer__socialItem}>
                                    <a href="#" className={styles.footer__socialLink}>
                                        <IconVk className={styles.footer__svg} />
                                    </a>
                                </li>
                                <li className={styles.footer__socialItem}>
                                    <a href="#" className={styles.footer__socialLink}>
                                        <IconTg className={styles.footer__svg} />
                                    </a>
                                </li>
                            </ul>
                        </div>

                    </div>

                    {/* <div className={styles.footer__content}> */}

                    <div className={styles.footer__links}>
                        {/* Колонка "О нас" */}
                        <div>
                            <h3 className={styles.footer__columnTitle}>О нас</h3>
                            <ul className={styles.footer__columnList}>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>История компании</a>
                                </li>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Вакансии</a>
                                </li>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Контакты</a>
                                </li>
                            </ul>
                        </div>
                        {/* Колонка "Помощь" */}
                        <div className={styles.footer__column}>
                            <h3 className={styles.footer__columnTitle}>Помощь</h3>
                            <ul className={styles.footer__columnList}>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Возврат товаров</a>
                                </li>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Как сделать заказ</a>
                                </li>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Условия доставки</a>
                                </li>
                            </ul>
                        </div>

                        {/* Колонка "Сотрудничество" */}
                        <div className={styles.footer__column}>
                            <h3 className={styles.footer__columnTitle}>Юридическая информация</h3>
                            <ul className={styles.footer__columnList}>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Обработка персональных данных</a>
                                </li>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Управление cookies</a>
                                </li>
                                <li className={styles.footer__columnItem}>
                                    <a href="#" className={styles.footer__columnLink}>Документы сайта</a>
                                </li>
                            </ul>
                        </div>
                        <div className={styles.footer__socialMobile}>
                            <p className={styles.footer__socialTextMobile}>
                                Подписывайтесь на&nbsp;наши социальные сети
                            </p>
                        
                            <ul className={styles.footer__socialListMobile}>
                                <li className={styles.footer__socialItem}>
                                    <a href="#" className={styles.footer__socialLink}>
                                        <IconVk className={styles.footer__svg} />
                                    </a>
                                </li>
                                <li className={styles.footer__socialItem}>
                                    <a href="#" className={styles.footer__socialLink}>
                                        <IconTg className={styles.footer__svg} />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    {/* </div> */}
                </div>
            </div>
        </footer>
    )
}