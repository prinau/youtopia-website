import React from 'react';
import styles from './_visit_tile.module.css';
import imageCut from '../../../public/images/CD_Keyvisual_Startseite.webp';
import imageFull from '../../../public/images/CD_Keyvisual_Ansicht-A_01.webp'
import Image from 'next/image';

export default function HomeVisit() {

    const [isMobile, setIsMobile] = React.useState(false);
    const handleResize = () => {
        if (window.innerWidth <= 1300) {
            setIsMobile(true);
        } else {
            setIsMobile(false);
        }
    };

    React.useEffect(() => {
        handleResize();
        window.addEventListener('resize', () => handleResize());
        return () => {
            window.removeEventListener('resize', () => handleResize());
        };
    }, [handleResize]);

    return (
        <div className={styles.home_parent}>
            <div className={styles.home_text}>
                <p className={styles.home_title}>AUSSTELLUNGSZEITRAUM</p>
                <p className={styles.dates}>
                    14. Juli — <br />
                    22. Oktober <br />
                    2023
                </p>
                <div className={styles.home_title}>ÖFFNUNGSZEITEN</div>
                <div className={styles.timeslot_parent}>
                    <div className={styles.timeslot_text}>
                        <p>Di. — Fr. </p>
                        <p>Sa. — So.</p>
                    </div>
                    <div className={styles.timeslot_text}>
                        <p>10—18 Uhr </p>
                        <p>10—17 Uhr</p>
                    </div>
                </div>
            </div>
            <div className={styles.home_image}>
                <Image
                    fill
                    src={isMobile ? imageFull : imageCut}
                    alt="image"
                    style={{ objectFit: 'contain' }}
                />
            </div>
        </div>
    );
}
