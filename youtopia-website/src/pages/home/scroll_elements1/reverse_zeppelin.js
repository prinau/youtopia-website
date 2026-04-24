import styles from '../_scroll1.module.css'
import image from '../../../../public/exhibit/Zeppelino.webp'
import Image from 'next/image'

export default function ReverseZeppelin() {
    return(
        <div className={styles.ReverseZeppelin_image}>
            <Image fill 
                src={image}
                alt="Zeppelin_R"
                style={{objectFit: 'contain'}}
            />
        </div>
    )

}
