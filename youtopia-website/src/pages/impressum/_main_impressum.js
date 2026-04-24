import styles from './_impressum.module.css';
import Image from 'next/image';

import background_image from '../../../public/background.webp';

export default function MainImpressum() {
    return (
        // <div className={styles.parent}>
        //     <div className={styles.image}>
        //         <Image
        //             fill
        //             src={background_image}
        //             className={styles.background_image}
        //             alt="background_image"
        //             style={{ objectFit: 'cover' }}
        //         />
        //     </div>

            <div className={styles.container}>
                <div
                    style={{
                        // position: 'absolute',
                        top: '0',
                        left: '0',
                        minWidth: '100%',
                        minHeight: '180px',
                    }}
                />

                <div className={styles.header}>IMPRESSUM</div>
                <div className={styles.content}>
                    <div className={styles.content_header}>
                        VERANTWORTLICH FÜR DEN INHALT DIESER WEBSITE:
                    </div>
                    <div className={styles.content_text}>
                        HTWG Hochschule Konstanz Technik, Wirtschaft und
                        Gestaltung <br className={styles.br} />
                        Alfred-Wachtel-Straße 8 <br className={styles.br} />
                        +49 7531 206 0 <br className={styles.br} />
                        78462 Konstanz <br className={styles.br} />
                        &nbsp; <br className={styles.br} />
                        Universität Konstanz <br className={styles.br} />
                        Universitätsstraße 10 <br className={styles.br} />
                        +49 7531 880 <br className={styles.br} />
                        78464 Konstanz <br className={styles.br} />
                        &nbsp; <br className={styles.br} />
                        Die Hochschule Konstanz und die Universität Konstanz
                        sind Körperschaften des öffentlichen Rechts. Die
                        Hochschule Konstanz wird gesetzlich vertreten durch ihre
                        Präsidentin Prof. Dr. Sabine Rein. Die Universität wird
                        gesetzlich vertreten durch ihre Rektorin, Prof. Dr.
                        Katharina Holzinger.
                    </div>
                    <div className={styles.content_header}>
                        INHALTLICHE VERANTWORTUNG:
                    </div>
                    <div className={styles.content_text}>
                        Prof. Dr. Harald Reiterer, Universität Konstanz{' '}
                        <br className={styles.br} />
                        Prof. Eberhard Schlag, HTWG Hochschule Konstanz{' '}
                        <br className={styles.br} />
                        info@youtopia-konstanz.de
                    </div>
                    <div className={styles.content_header}>
                        URHEBERRECHTSHINWEIS:
                    </div>
                    <div className={styles.content_text}>
                        Da die Texte, Bilder und Grafiken sowie das Layout von
                        den Verantwortlichen selbst erstellt wurden, sind sie
                        durch das Urheberrecht geschützt und dürfen damit
                        beispielsweise weder kopiert, noch verändert, noch auf
                        anderen Webseiten verwendet werden. Jede Nutzung, die
                        vom Urheberrecht nicht zugelassen ist, bedarf der
                        vorherigen Zustimmung der Betreiber.
                    </div>
                    <div className={styles.content_header}>EXTERNE LINKS:</div>
                    <div className={styles.content_text}>
                        Die Betreiber sind nach den allgemeinen Gesetzen für die
                        eigenen Inhalte verantwortlich. Bei Querverweisen auf
                        andere Anbieter (externe Links), liegt die Verantwortung
                        bei dem jeweiligen Betreiber/Verfasser (siehe unten:
                        rechtlicher Hinweis).
                    </div>
                    <div className={styles.content_header}>
                        RECHTLICHER HINWEIS:
                    </div>
                    <div className={styles.content_text}>
                        Für den Inhalt der Seiten, die von dieser Seite aus per
                        Link erreichbar sind, sind die jeweiligen Betreiber /
                        Verfasser selbst verantwortlich und haftbar. Von
                        etwaigen illegalen, persönlichkeitsverletzenden,
                        moralisch-ethisch oder in sonstiger Weise anstößigen
                        Inhalten distanzieren wir uns hiermit ausdrücklich.
                    </div>
                </div>
                <div
                    style={{
                        // position: 'absolute',
                        top: '0',
                        left: '0',
                        minWidth: '100%',
                        minHeight: '20vh',
                    }}
                />
            </div>
        // </div>
    );
}
