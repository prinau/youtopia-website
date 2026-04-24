import styles from './_about_tile.module.css';
import Image from 'next/image';
import React from 'react';

import htwg from '../../../public/images/htwg-konstanz-logo.svg';
import uk from '../../../public/images/uni-konstanz-logo.svg';
import hfm from '../../../public/images/trossingen-logo.svg';
// import group from '../../../public/images/group.webp';
import group from '../../../public/images/group.webp';

export default function MainAbout() {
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
        <div className={styles.container}>
            <div className={styles.home_text}>
                <p className={styles.home_title}>ÜBER UNS</p>
                {/* <p className={styles.home_sub_title}>Stadtvisionen erleben</p> */}
                <div className={styles.home_body}>
                    Das interdisziplinäre Masterprojekt „Design und Raum –
                    Gestaltung einer medialen Ausstellung“ im Turm zur Katz ist
                    Bestandteil des Kooperationsprojektes&nbsp;
                    <a
                        href="https://mediale-ausstellungsgestaltung.de/"
                        className={styles.link}
                    >
                        „Mediale Ausstellungsgestaltung (MAG)“
                    </a>
                    &nbsp;der Studiengänge Architektur M. A. und
                    Kommunikationsdesign M. A. der HTWG. Außerdem wird mit den
                    Fachgebieten Geschichte und Informatik der Universität
                    Konstanz, sowie Musikdesign der Staatlichen Hochschule für
                    Musik Trossingen, kooperiert.
                </div>
                <div className={styles.universities}>
                    <a href="https://www.uni-konstanz.de/">
                        <Image src={uk} alt="uk" className={styles.image} />
                    </a>
                    <a href="https://www.htwg-konstanz.de/">
                        <Image src={htwg} alt="htwg" className={styles.image} />
                    </a>
                    <a href="https://www.hfm-trossingen.de/">
                        <Image src={hfm} alt="hfm" className={styles.image} />
                    </a>
                </div>
            </div>
            {isMobile ? null : (
                <div className={styles.home_image_parent}>
                    <div className={styles.home_image_text}>
                        © Corinna Gratzl
                    </div>
                    <Image
                        fill
                        src={group}
                        alt="group"
                        style={{ objectFit: 'cover' }}
                    />
                </div>
            )}
        </div>
    );
}
