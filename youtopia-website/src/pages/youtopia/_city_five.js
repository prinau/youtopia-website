import styles from './_youtopia_tile.module.css';
import image from '../../../public/youtopia/city.webp';
import Image from 'next/image';

export default function CityFive() {
    return (
        <>
            <div className={styles.tile_text}>
                <p className={styles.tile_title}>FIKTIVE ZUKUNFTSSTADT</p>
                <div className={styles.image_container}>
                    <Image
                        fill
                        src={image}
                        alt="image"
                        style={{ objectFit: 'cover' }}
                    />
                </div>

                <div className={styles.tile_body}>
                    Diese Stadt verkörpert eine futuristische und visionäre
                    Utopie, welches eigens von uns konzipiert und gestaltet
                    wurde. Das Konzept steht symbolisch für die Zukunft und
                    verbindet effiziente Infrastruktur mit nachhaltiger
                    Gemeinschaft so soll die Beziehung zwischen Mensch und Natur
                    aufgreifen.
                </div>

                {/* <div className={styles.home_image}>
                    <Image
                        src={image}
                        alt="image"
                        className={styles.home_image}
                    />
                </div> */}
            </div>
        </>
    );
}
