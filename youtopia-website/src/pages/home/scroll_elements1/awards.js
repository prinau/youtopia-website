import React from 'react';
import styles from '../_scroll1.module.css';
import styles_text_header from '../_main.module.css';
import styles_link from '../../about/_about_tile.module.css';

import award1 from '../../../../public/awards/award1.png';
import award2 from '../../../../public/awards/award2.png';
import Image from 'next/image';

export default function Awards() {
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
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <>
            <div className={styles_text_header.header_black_sponsors}>
                <p>AWARDS</p>
            </div>
            {isMobile ? (
                <>
                    <div className={styles.image_parent}>
                        <div className={styles.awards_image}>
                            <Image
                                fill
                                src={award1}
                                alt="award"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                        <div className={styles_text_header.text_black}>
                            <p>CommAwards 2023 – Kategorie Talent Exhibition – Silber</p>
                            <a 
                                className={styles_link.link} 
                                href="https://commawards.com/gewinner/" 
                                target="_blank" 
                                rel="noreferrer"
                                style={{ margin: 0, display: 'block', textAlign: 'center' }}
                            >
                                Link zum Award
                            </a>
                        </div>
                    </div>
                    <div className={styles.image_parent}>
                        <div className={styles.awards_image}>
                            <Image
                                fill
                                src={award2}
                                alt="award"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                        <div className={styles_text_header.text_black}>
                            <p>ADC Talent Award 2024 – Kategorie Exhibition – Bronze</p>
                            <a 
                                className={styles_link.link} 
                                href="https://www.adc.de/wettbewerb/adc-gallery/detail/year/2024/entry/89143" 
                                target="_blank" 
                                rel="noreferrer"
                                style={{ margin: 0, display: 'block', textAlign: 'center' }}
                            >
                                Link zum Award
                            </a>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className={styles.image_parent}>
                        <div className={styles.awards_image}>
                            <Image
                                fill
                                src={award1}
                                alt="award"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                        <div className={styles.awards_image}>
                            <Image
                                fill
                                src={award2}
                                alt="award"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    </div>
                    <div className={styles.image_parent}>
                        <div className={styles_text_header.text_black}>
                            <p>CommAwards 2023 – Kategorie Talent Exhibition – Silber</p>
                            <a 
                                className={styles_link.link} 
                                href="https://commawards.com/gewinner/" 
                                target="_blank" 
                                rel="noreferrer"
                                style={{ margin: 0, display: 'block', textAlign: 'center' }}
                            >
                                Link zum Award
                            </a>
                        </div>
                        <div className={styles_text_header.text_black}>
                            <p>ADC Talent Award 2024 – Kategorie Exhibition – Bronze</p>
                            <a 
                                className={styles_link.link} 
                                href="https://www.adc.de/wettbewerb/adc-gallery/detail/year/2024/entry/89143" 
                                target="_blank" 
                                rel="noreferrer"
                                style={{ margin: 0, display: 'block', textAlign: 'center' }}
                            >
                                Link zum Award
                            </a>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
