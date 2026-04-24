import React from 'react';
import styles from './_main.module.css';
import Scroll from './_scroll';
import RotatingLogo from './_rotating_logo';
import Image from 'next/image';

// import key_visual from '../../../public/images/CD_Keyvisual_Ansicht-A_01Kopie.webp';
import key_visual from '../../../public/images/CD_Keyvisual_Startseite.webp';
import key_visual_mobile from '../../../public/images/Mobile_Keyvisual.webp';
import star from '../../../public/icons/star_dark.svg';

export default function HomePage() {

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

    return (
        <div>
            {/* <div className={styles.head1}>
          <RotatingLogo/>
        </div> */}

            <div className={styles.texts}>
                <div className={styles.h1}>
                    <p>YOUTOPIA</p>
                    <div className={styles.h2}>
                        <p>
                            Stadtvisionen <br className={styles.br} /> erleben
                        </p>
                    </div>
                </div>

                <div className={styles.star}>
                    <Image
                        fill
                        src={star}
                        alt="star"
                        style={{ objectFit: 'fill' }}
                    />
                </div>

                <div className={styles.h2_1}>
                    <p className={styles.bottom}>
                        14. Juli —<br className={styles.br} />
                        22. Oktober <br className={styles.br} />
                        2023
                    </p>
                </div>
            </div>

            <div className={styles.key_visual_parent}>
                <Image
                    fill
                    src={isMobile ? key_visual_mobile : key_visual}
                    alt="key_visual"
                    style={{ objectFit: 'contain' }}
                    className={styles.key_visual}
                />
            </div>

            <div className={styles.head}>
                <div 
                    style={
                        {
                            height: '30px'
                        }
                    }
                />
                <p className={styles.head_text}>DIE AUSSTELLUNG</p>
            </div>
        </div>
    );
}
