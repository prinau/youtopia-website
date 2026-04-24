import styles from './_footer.module.css';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Footer() {
    // render nothing if on /presse or /impressum
    // find the site via the router
    const router = useRouter();
    if (router.pathname === '/presse') {
        // return null;
    }

    const nonScrollingPages = ['/datenschutz'];

    return (
        <div 
            className={styles.footer}
            style={{
                position: nonScrollingPages.includes(router.pathname) ? 'fixed' : 'absolute',
                bottom: nonScrollingPages.includes(router.pathname) ? '0px' : 'auto',
            }}
        >
            <p className={styles.footer_left}>
                © 2023 HTWG Konstanz, Universität Konstanz
            </p>
            <div className={styles.footer_right}>
                <p>
                    <Link
                        href="/datenschutz"
                        className={styles.footer_right_link}
                    >
                        Datenschutz
                    </Link>
                </p>
                <p>
                    <Link
                        href="/impressum"
                        className={styles.footer_right_link}
                    >
                        IMPRESSUM
                    </Link>
                </p>
            </div>
        </div>
    );
}
