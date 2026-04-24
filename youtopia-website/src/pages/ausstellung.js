import styles from './exhibit/_exhibit.module.css'
import HomeExhibit from './exhibit/_main'
import ScrollExhibit from './exhibit/_second'
import Head from 'next/head';


export default function AusstellungPage() {
    return(
        <>
        <Head>
            <title>Ausstellung</title>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <link rel="icon" href="/star_dark.svg" />
        </Head>
        <div className={styles.container}>
            <section className={styles.home}>
                <HomeExhibit/>
            </section>
            <section className={styles.scroll}>
                <ScrollExhibit/>
            </section>
        </div>
        </>
        

    )
    

}