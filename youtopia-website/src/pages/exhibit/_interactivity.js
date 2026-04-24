import React from 'react';

import styles from './_exhibit_tile.module.css';
import Image from 'next/image';

import hand_interaction from '../../../public/home/tangible_hand_3.svg';
import sphere from '../../../public/exhibit/Sphäre_1OG.webp';

export default function Interactivity() {
    const [isMobile, setIsMobile] = React.useState(false);
    const handleResize = () => {
        if (window.innerWidth <= 768) {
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

    if (isMobile) {
        return (
            <div className={styles.interactivity_parent}>
                <div className={styles.interactivity_text}>
                    <p className={styles.tile_title}>INTERAKTIVITÄT</p>
                    <p className={styles.tile_sub_title}>
                        Das Austellungskonzept
                    </p>
                </div>
                <div className={styles.interactivity_hand}>
                    <Image
                        fill
                        src={hand_interaction}
                        alt="image"
                        style={{ objectFit: 'contain' }}
                    />
                </div>
                <div className={styles.interactivity_sphere}>
                    <Image
                        fill
                        src={sphere}
                        alt="image"
                        style={{ objectFit: 'cover' }}
                    />
                </div>
                <div className={styles.interactivity_text_body}>
                    <div className={styles.tile_body}>
                        In der Ausstellung „YOUTOPIA – Stadtvisionen erleben“
                        werden Stadtutopien von gestern, heute und morgen
                        multimedial erlebbar. Gestützt durch Raumgestaltung,
                        Sounddesign, digitale Interaktion und historische
                        Inhalte, entwickeln alle Besucher:innen im Laufe der
                        Ausstellung ein digitales Abbild ihrer eigenen
                        Stadtutopie. Stationen, an welchen Fragen beantwortet
                        werden, erfassen dafür die individuellen Interessen und
                        Wünsche. Damit reihen sich die Besucher:innen in die
                        lange Tradition stadtplanerischer Utopist:innen ein und
                        schaffen eine neue Plattform für Ideen und Austausch.
                    </div>
                </div>
                {/* Empty with height of 5vh */}
                <div
                    style={{
                        height: '5vh',
                    }}
                />
            </div>
        );
    } else {
        return (
            <div className={styles.interactivity_parent}>
                <div className={styles.interactivity_text}>
                    <p className={styles.tile_title}>INTERAKTIVITÄT</p>
                    <p className={styles.tile_sub_title}>
                        Das Austellungskonzept
                    </p>
                    {/* empty div that simulates bigger gap with picture */}
                    <div
                        style={{
                            // height: '30px',
                            height: '10vh',
                        }}
                    />
                    <div className={styles.tile_body}>
                        Die Ausstellung YOUTOPIA – Stadtvisionen erleben zeigt
                        einerseits Utopien von Städten aus der Vergangenheit auf
                        und andererseits stellt sie Perspektiven für die Stadt
                        der Zukunft vor. Die Besuchenden werden hier mit
                        direkten Fragestellungen konfrontiert, wie ihre eigene
                        Stadt aussehen soll. Innerhalb unserer Ausstellung
                        erhalten alle Besucher:innen einen Stadtbaustein in Form
                        eines Bauwerks, mit dem sie an verschiedenen Stationen
                        interagieren können. Dieses einzigartige Konzept
                        verleiht der Ausstellung eine persönliche Note.
                    </div>
                </div>
                <div className={styles.interactivity_hand}>
                    <Image
                        fill
                        src={hand_interaction}
                        alt="image"
                        style={{ objectFit: 'contain' }}
                    />
                </div>
                <div className={styles.interactivity_sphere}>
                    <Image
                        fill
                        src={sphere}
                        alt="image"
                        style={{ objectFit: 'cover' }}
                    />
                </div>
            </div>
        );
    }
}
