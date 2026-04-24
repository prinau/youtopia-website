import styles from './_main.module.css';
import vernissage from '../../../public/images/vernissage.svg';
import { ScrollRotate } from 'react-scroll-rotate';
import Image from 'next/image';

export default function RotatingLogo() {

    return (
        <div className={styles.rotating_logo}>
            <ScrollRotate
                method={'perc'}
                loops={0.7}
                className={styles.rotating_logo1}
            >
                <Image 
                    src={vernissage}
                    alt="Vernissage"
                    width={200}
                />
            </ScrollRotate>
        </div>
    )
}