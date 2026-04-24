import styles from '../_scroll1.module.css'
import logoUniKonstanz from '../../../../public/images/uni-konstanz-logo.svg'
import HTWGLogo from '../../../../public/images/htwg-konstanz-logo.svg'
import logohfmTrossingen from '../../../../public/images/trossingen-logo.svg'
import Image from 'next/image'
import MoreInfo from '@/pages/other/_more_info_button'


export default function Universities() {

    return (
        <>
            {/* <div className={styles.universities_parent}>
                <div className={styles.logoUniKonstanz_image}>
                    <Image fill
                        src={logoUniKonstanz}
                        alt="logoUniKonstanz"
                        style={{objectFit: 'contain'}}
                    />
                </div>
                <div className={styles.HTWGLogo_image}>
                    <Image fill
                        src={HTWGLogo}
                        alt="HTWGLogo"
                        style={{objectFit: 'contain'}}
                    />
                </div>
                <div className={styles.logohfmTrossingen_image}>
                    <Image fill
                        src={logohfmTrossingen}
                        alt="logohfmTrossingen"
                        style={{objectFit: 'contain'}}
                    />
                </div>
            </div>
                <MoreInfo 
                    page_ref="/presse"
                    isDarkMode={true}
                /> */}
        </>
    )
}
