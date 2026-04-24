import styles from './_privacy.module.css';
import Image from 'next/image';

import background_image from '../../../public/background.webp';
import star from '../../../public/icons/star_dark.svg';

export default function MainPrivacy() {
    return (
        <div className={styles.parent}>
            <div className={styles.image}>
                <Image
                    fill
                    src={background_image}
                    className={styles.background_image}
                    alt="background_image"
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <div className={styles.container}>
                <div className={styles.header}>DATENSCHUTZ</div>
                <div className={styles.content}>
                    <div className={styles.content_text}>
                        <p className={styles.content_text_head}>
                            Zum Zweck der Übermittlung der von Ihnen
                            aufgerufenen Webseite werden von Ihrem Browser
                            typischerweise unter anderem folgende Informationen
                            (im Rahmen von sogenannten HTTP-Requests) übersandt:{' '}
                            <br className={styles.br} />
                        </p>
                        <Image src={star} alt="star" className={styles.star} />
                        Ihre IP-Adresse, eine Ziffernfolge, die Ihren
                        derzeitigen Computeranschluss im Internet identifiziert.{' '}
                        <br className={styles.br} />
                        <Image src={star} alt="star" className={styles.star} />
                        Die von Ihnen aufgerufene URL (die Webseite und ggf.
                        weitere Parameter). <br className={styles.br} />
                        <Image src={star} alt="star" className={styles.star} />
                        Informationen zu dem von Ihnen verwendeten Browser und
                        Betriebssystem, wie deren Name und Version.{' '}
                        <br className={styles.br} />
                        <Image src={star} alt="star" className={styles.star} />
                        Sowie – unter Umständen – die Seite, von der aus Sie zu
                        uns gelangt sind (Referrer-Information).
                        <br className={styles.br} />
                    </div>

                    <div className={styles.content_header}>
                        PROTOKOLLIERUNG ZU SICHERHEITSZWECKEN
                    </div>
                    <div className={styles.content_text}>
                        <p className={styles.content_text_head}>
                            Die oben dargestellten Angaben können zudem für
                            weitere 7 Tage in Protokolldateien gespeichert
                            werden, um mögliche Störungen der Seite analysieren
                            zu können. Sofern solche Störungen auftauchen, kann
                            die Speicherung im Einzelfall auch länger andauern.
                            Sie werden spätestens dann gelöscht, wenn sie zur
                            Ermittlung der Ursachen der Störung nicht mehr
                            erkennbar beitragen können.
                        </p>
                    </div>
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
    );
}
