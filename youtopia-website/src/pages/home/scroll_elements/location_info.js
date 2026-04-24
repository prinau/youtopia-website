import styles_text_header from '../_main.module.css';
import image from '../../../../public/icons/navigation.svg';
import location_icon from '../../../../public/icons/navigation.svg';
import Image from 'next/image';
import styles from '../_scroll.module.css';

export default function LocationInfo() {
    return (
        <div>
            <p className={styles_text_header.header_black}>
                IHR BESUCH <br className={styles_text_header.br_head} />
                &nbsp;&nbsp; BEI UNS
            </p>
            <div className={styles_text_header.text_black}>
                <div className={styles.location_icon_text}>
                    <Image
                        src={location_icon}
                        alt="location_icon"
                        className={styles.location_icon}
                    />
                    Turm zur Katz <br />
                    Wessenbergstraße 43 <br />
                    78462 Konstanz
                </div>
            </div>
        </div>
    );
}
