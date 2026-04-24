import styles from './_main.module.css'
import Scroll from './_scroll'
import RotatingLogo from './_rotating_logo'
import Image from 'next/image'

import key_visual from '../../../public/key_visual.webp'

export default function HomePageMinimal() {
    return (
        <>
        <div className={styles.texts}>
            <div className={styles.h1}>
                YOUTOPIA&nbsp;
            </div>
            <div className={styles.h2}>
                Stadtvisionen <br className={styles.br}/> erleben
            </div>
            
            <div className={styles.h2}>
                <p className={styles.bottom}>

                    14. Juli —<br/>
                    22. Oktober <br/>
                    2023
                </p>
            </div>

            <div className={styles.key_visual_parent}>
                <Image fill
                    src={key_visual}
                    alt="key_visual"
                    style={{objectFit: 'contain'}}
                    className={styles.key_visual}
                />
            </div>

        </div>
        
        </>
    )
}