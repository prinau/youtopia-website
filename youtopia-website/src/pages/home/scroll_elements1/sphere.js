import styles from '../_scroll1.module.css'
import image from '../../../../public/exhibit/Sphäre_1OG.webp'
import Image from 'next/image'

export default function Sphere() {

    return(
        <div className={styles.Sphere_image}>
            <Image fill
                src={image}
                alt="Sphere"
                style={{objectFit: 'cover'}}
            />
        </div>
    )
}