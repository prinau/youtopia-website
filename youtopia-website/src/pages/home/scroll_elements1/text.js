import styles_text_header from '../_main.module.css';
import styles from '../_scroll1.module.css';
import logoUniKonstanz from '../../../../public/images/uni-konstanz-logo.svg';
import HTWGLogo from '../../../../public/images/htwg-konstanz-logo.svg';
import logohfmTrossingen from '../../../../public/images/trossingen-logo.svg';
import Image from 'next/image';
import MoreInfo from '@/pages/other/_more_info_button';

export default function Text() {
    return (
        <div>
            <div className={styles_text_header.header_black}>
                <p>
                    INTERDISZIPLINÄRES{' '}
                    <br className={styles_text_header.br_head} />
                    &nbsp;&nbsp;&nbsp; STUDIENPROJEKT
                </p>
            </div>

            <p className={styles_text_header.text_black}>
                Die Ausstellung YOUTOPIA wurde als Kooperationsprojekt ins Leben
                gerufen. Studierende aus den Bereichen Architektur,
                Kommunikationsdesign, Informatik, Musikdesign & Geschichte
                arbeiten zusammen, um dieses Projekt zu verwirklichen.
            </p>
            <div className={styles.universities_parent}>
                <div className={styles.logoUniKonstanz_image}>
                    <a href="https://www.uni-konstanz.de/">
                        <Image
                            fill
                            src={logoUniKonstanz}
                            alt="logoUniKonstanz"
                            style={{ objectFit: 'contain' }}
                        />
                    </a>
                </div>
                <div className={styles.HTWGLogo_image}>
                    <a href="https://www.htwg-konstanz.de/">
                        <Image
                            fill
                            src={HTWGLogo}
                            alt="HTWGLogo"
                            style={{ objectFit: 'contain' }}
                        />
                    </a>
                </div>
                <div className={styles.logohfmTrossingen_image}>
                    <a href="https://www.hfm-trossingen.de/">
                        <Image
                            fill
                            src={logohfmTrossingen}
                            alt="logohfmTrossingen"
                            style={{ objectFit: 'contain' }}
                        />
                    </a>
                </div>
            </div>
            <MoreInfo page_ref="/presse" isDarkMode={true} />
        </div>
    );
}
