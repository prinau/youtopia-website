import styles from '../_scroll1.module.css';
import styles_text_header from '../_main.module.css';
import logoUniKonstanz from '../../../../public/images/uni-konstanz-logo.svg';
import HTWGLogo from '../../../../public/images/htwg-konstanz-logo.svg';
import logohfmTrossingen from '../../../../public/images/trossingen-logo.svg';

import logo0 from '../../../../public/logos/sp_0.png';
import logo1 from '../../../../public/logos/sp_1.png';
import logo2 from '../../../../public/logos/sp_2.png';
import logo3 from '../../../../public/logos/sp_3.png';
import logo4 from '../../../../public/logos/sp_4.png';
import logo5 from '../../../../public/logos/sp_5.png';
import logo6 from '../../../../public/logos/sp_6.svg';
import logo7 from '../../../../public/logos/sp_7.png';
import logo8 from '../../../../public/logos/sp_8.png';
import logo9 from '../../../../public/logos/sp_9.svg';
import logo10 from '../../../../public/logos/sp_10.png';
import logo11 from '../../../../public/logos/sp_11.png';
import logo12 from '../../../../public/logos/sp_12.png';
import logo13 from '../../../../public/logos/sp_13.png';
import logo14 from '../../../../public/logos/sp_14.png';
import logo15 from '../../../../public/logos/sp_15.png';
import Image from 'next/image';

export default function Sponsors() {
    let logosrow1 = [logo0, logo1, logo2, logo3];
    let hrefsrow1 = [
        'https://www.competitionline.com/de',
        'https://www.werbegreis.de/',
        'https://www.item24.com/en-de',
        'https://www.kreativ-point-kornbeck.de/',
    ];
    let logosrow2 = [logo4, logo5, logo6, logo7];
    let hrefsrow2 = [
        'https://www.stuve.uni-konstanz.de/',
        'https://www.uni-konstanz.de/alumni/verein-der-ehemaligen-der-universitaet-konstanz/',
        'https://www.sto.de/s/',
        'https://www.seitenbau.com/',
    ];

    let logosrow3 = [logo10, logo11, logo12, logo13];
    let hrefsrow3 = [
        'https://www.artand.media/',
        'https://www.detail.de/de/de_de/ ',
        'https://www.stadtwerke-konstanz.de/',
        'https://www.wettbewerbe-aktuell.de/',
    ];

    let logosrow4 = [logo15, logo14, logo8, logo9];
    let hrefsrow4 = [
        'https://www.lrakn.de/startseite',
        'https://www.klangerfinder.de/de/home.html',
        'https://c-s-schupp.de/',
        'https://www.scanner2go.de/startseite.html',
    ];

    return (
        <>
            <div>
                <div className={styles_text_header.header_black_sponsors}>
                    <p>MIT FREUNDLICHER </p>
                    <p>&nbsp; UNTERSTÜTZUNG VON</p>
                </div>
            </div>
            <div className={styles.image_parent}>
                {logosrow1.map((logo, index) => {
                    return (
                        <div className={styles.logoUniKonstanz_sponsor1_image}>
                            <Image
                                fill
                                src={logo}
                                alt="logo"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    );
                })}
            </div>
            <div className={styles.image_parent}>
                {logosrow2.map((logo, index) => {
                    return (
                        <div className={styles.logoUniKonstanz_sponsor1_image}>
                            <Image
                                fill
                                src={logo}
                                alt="logo"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    );
                })}
            </div>
            <div className={styles.image_parent}>
                {logosrow3.map((logo, index) => {
                    return (
                        <div className={styles.logoUniKonstanz_sponsor1_image}>
                            <Image
                                fill
                                src={logo}
                                alt="logo"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    );
                })}
            </div>
            <div className={styles.image_parent}>
                {logosrow4.map((logo, index) => {
                    return (
                        <div className={styles.logoUniKonstanz_sponsor1_image}>
                            <Image
                                fill
                                src={logo}
                                alt="logo"
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    );
                })}
            </div>
        </>
    );
}
