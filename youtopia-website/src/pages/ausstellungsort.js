import styles from './visit/_visit.module.css';
import HomeVisit from './visit/_main';
import ScrollVisit from './visit/_second';
import Head from 'next/head';

export default function Visit() {
    return (
        <>
            <Head>
                <title>Besuchen</title>
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <link rel="icon" href="/star_dark.svg" />
            </Head>
            <div className={styles.container}>
                <section className={styles.home}>
                    <HomeVisit />
                </section>
                <section className={styles.scroll}>
                    <ScrollVisit />
                </section>
            </div>
        </>
    );
}
