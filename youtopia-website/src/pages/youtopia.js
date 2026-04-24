import styles from './youtopia/_youtopia.module.css'
import HomeYoutopia from './youtopia/_main_youtopia'
import ScrollYoutopia from './youtopia/_scroll_youtopia'
import Image from 'next/image'
import Head from 'next/head';

import background_image from '../../public/background.webp'

export default function YoutopiaInfo() {
    return(
        <>
        <Head>
            <title>YOUTOPIA</title>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <link rel="icon" href="/star_dark.svg" />
        </Head>
        <div className={styles.container}>
            <section className={styles.home}>
                <HomeYoutopia/>
            </section>
            <section className={styles.scroll}>
                {/* <Image fill
                    src={background_image}
                    alt="background_image"
                    style={{objectFit: 'cover', zIndex: '-1', overflow: "scroll"}}
                /> */}
                <ScrollYoutopia/>
            </section>
        </div>
        </>
    )

}