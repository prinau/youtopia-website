import styles from './_youtopia_tile.module.css';
import image from '../../../public/youtopia/bagdad.webp';
import Image from 'next/image';

export default function CityFour() {
    return (
        <>
            <div className={styles.tile_text}>
                <p className={styles.tile_title}>BAGDAD</p>
                <div className={styles.image_container}>
                    <Image
                        fill
                        src={image}
                        alt="image"
                        style={{ objectFit: 'cover' }}
                    />
                </div>
                <div className={styles.tile_body}>
                    Auch bekannt als „Madīnat as-Salām“ („Stadt des Friedens“),
                    wurde Bagdad im 8. Jahrhundert unter Kalif al-Mansur erbaut.
                    Mit über 100.000 Arbeitern und Kosten von schätzungsweise
                    bis zu 18 Millionen Gold-Dinars wurde sie eine der größten
                    Städte der Welt mit großer historischer Bedeutung und
                    starkem kulturellen Einfluss.
                </div>
            </div>
            {/* <div className={styles.home_image}>
                    <Image
                        src={image}
                        alt="image"
                        className={styles.home_image}
                    />
                </div> */}
        </>
    );
}
