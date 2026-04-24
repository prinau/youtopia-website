import styles from '../_scroll1.module.css'
import image from '../../../../public/home/tangible_hand_3.svg'
import Image from 'next/image'

export default function Tangible() {

    return(
        <div className={styles.Tangible_image}>
            <Image fill
                src={image}
                alt="Tangible"
                style={{objectFit: 'contain'}}
            />
        </div>
    )

}
