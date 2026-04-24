import styles from '../_scroll1.module.css'
import image from '../../../../public/exhibit/VISU_2.webp'
import Image from 'next/image'

export default function Image1OG() {
    return(
        <div className={styles.Image1OG}>
            <Image fill 
                src={image}
                alt="Image1OG"
                style={{objectFit: 'cover'}}
            />
        </div>
    )

}
