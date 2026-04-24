import React from 'react';
import styles from './_press.module.css';
import Image from 'next/image';
import MailLogo from '../other/_Mail_Logo';

import background_image from '../../../public/background.webp';
import press_releases from '../../resources/press.json';
import image1 from '../../../public/press/BILD-1-upscaled.webp';
// import image1 from '../../../public/exhibit/230209_3OG_03_3D_Visualisierung_2.webp';
import image2 from '../../../public/press/BILD-2.webp';
import image3 from '../../../public/press/BILD-3.webp';
import image4 from '../../../public/press/BILD-4.webp';
import image5 from '../../../public/press/BILD-5.webp';

export default function MainPress() {
    const press_releases_list = press_releases['press_releases'];
    const images = [image1, image2, image3, image4, image5];

    return (
        <div
            style={{
                top: '0',
                left: '0',
                marginLeft: 'auto',
                marginRight: 'auto',
                height: 'fit-content',
            }}
        >
            <div className={styles.container}>
                <div className={styles.text}>
                    <p className={styles.text_title}>Presse</p>
                    <div className={styles.e_mail}>
                        <div className={styles.e_mail_text}>
                            <p className={styles.text_body}>
                                Bei Fragen, Anregungen oder <br />
                                Feedback schreiben Sie uns <br />
                                gerne eine Mail an:
                            </p>
                        </div>
                        <div className={styles.text_body}>
                            <MailLogo IsDark={true} />
                        </div>
                    </div>
                    {/* <br className={styles.text_break} /> */}
                    <p className={styles.text_small_title}>Presseführungen</p>
                    <p className={styles.text_body}>
                        Am Donnerstag den 13.07. finden von 16:00 - 18:00
                        Presseführungen durch die Ausstellung statt. Treffpunkt
                        ist am Eingang des Turm zur Katz.
                    </p>
                    <p className={styles.text_small_title}>
                        Pressemitteilungen
                    </p>
                    <div className={styles.press_releases}>
                        {press_releases_list.map((item, index) => {
                            return (
                                <div
                                    className={styles.press_release}
                                    key={index}
                                >
                                    <div className={styles.press_release_title}>
                                        {'„' + item['title'] + '“'}
                                    </div>
                                    <div
                                        className={
                                            styles.press_release_sub_title
                                        }
                                    >
                                        {/* The sub title is a link if item['link'] is not an empty string*/}
                                        {item['link'] ? (
                                            <a href={item['link']}>
                                                {item['subtitle']}
                                            </a>
                                        ) : (
                                            item['subtitle']
                                        )}
                                    </div>
                                    <div
                                        className={
                                            styles.press_release_image_container
                                        }
                                    >
                                        <Image
                                            src={images[index]}
                                            width={0}
                                            height={0}
                                            sizes="50vw"
                                            className={
                                                styles.press_release_image
                                            }
                                            alt="press_release_image"
                                        />
                                        {/* add copyright notice for every picture but the first */}
                                        {index !== 0 && (
                                            <div
                                                className={
                                                    styles.press_release_image_text
                                                }
                                            >
                                                {'© Corinna Gratzl'}
                                            </div>
                                        )}
                                    </div>

                                    <div className={styles.press_release_body}>
                                        {/* if there is an author name them after the text else just show the text */}
                                        {item['author']
                                            ? '„' +
                                              item['text'] +
                                              '“' +
                                              ' ~ ' +
                                              item['author']
                                            : '„' + item['text'] + '“'}
                                        {
                                            // if there is a link add it to the text
                                            item['link'] && (
                                                <div
                                                    className={
                                                        styles.press_release_body
                                                    }
                                                >
                                                    <div
                                                        className={
                                                            styles.press_release_link
                                                        }
                                                    >
                                                        {item['type'] ===
                                                        'Besprechung'
                                                            ? 'Die ganze '
                                                            : 'Den ganzen '}
                                                        {item['type']} kann man{' '}
                                                        <a href={item['link']}>
                                                            {'hier'}
                                                        </a>{' '}
                                                        nachlesen.
                                                    </div>
                                                </div>
                                            )
                                        }
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                {/* empty div to ensure that footer is at bottom of page*/}
                <div
                    style={{
                        height: '30vh',
                        width: '20vw',
                    }}
                ></div>
            </div>
        </div>
    );
}
