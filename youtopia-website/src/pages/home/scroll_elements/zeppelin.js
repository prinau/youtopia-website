import styles from '../_scroll.module.css'
import zeppelin from '../../../../public/exhibit/Zeppelino.webp'
import Image from 'next/image'

export default function Zeppelin() {
    return(
        <div className={styles.zeppelin_image}>
            <Image fill
                src={zeppelin}
                alt="Zeppelin"
                style={{objectFit: 'contain'}}
            />
        </div>
    )
}