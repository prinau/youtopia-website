import styles from '../_scroll.module.css';
import image from '../../../../public/exhibit/Turm_zur_Katz_2.svg';
import Image from 'next/image';
import MoreInfo from '../../other/_more_info_button';

export default function Turm() {
    return (
        <>
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '80%',
                }}
            >
                <div className={styles.turm_image}>
                    <Image
                        fill
                        src={image}
                        alt="turm zur katz"
                        style={{ objectFit: 'contain' }}
                    />
                </div>
            </div>

            <MoreInfo page_ref="/ausstellungsort" isDarkMode={true} />
        </>
    );
}
