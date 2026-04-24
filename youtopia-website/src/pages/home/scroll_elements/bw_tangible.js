import styles from '../_scroll.module.css'
import tangible from '../../../../public/icons/tangible_white_1.svg'
import Image from 'next/image'

export default function BWTangible() {
    return(
        <div className={styles.tangible_image}>
            <Image fill
                src={tangible}
                alt="tangible"
                style={{objectFit: 'contain'}}
            />
        </div>
    )
}