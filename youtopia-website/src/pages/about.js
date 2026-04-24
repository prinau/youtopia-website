import React from 'react';
import MainAbout from './about/_main_about';
import ScrollAbout from './about/_scroll_youtopia';
import styles from './about/_about.module.css';
import group from '../../public/images/group_photo.webp';
import Image from 'next/image';
import Head from 'next/head';

export default function About() {
    return (
        <>
        <Head>
            <title>Über uns</title>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <link rel="icon" href="/star_dark.svg" />
        </Head>

            <section className={styles.home}>
                {/* <div className={styles.home_background}>
                    <Image
                        fill
                        src={group}
                        alt="group"
                        style={{ objectFit: 'cover' }}
                        className={styles.group}
                    />
                </div> */}
                {/* <div className={styles.home_main}> */}
                    <MainAbout />
                {/* </div> */}
            </section>
            <section className={styles.scroll}>
                <ScrollAbout />
            </section>
        </>
    );
}
