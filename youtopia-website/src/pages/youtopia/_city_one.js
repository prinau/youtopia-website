import styles from './_youtopia_tile.module.css';
import image from '../../../public/youtopia/auroville_kuppel3.webp';
import Image from 'next/image';

export default function CityOne() {
    return (
        <>
            <div className={styles.tile_text}>
                <p className={styles.tile_title}>Auroville</p>
                {/* <div className={styles.home_image}>
                    <Image
                        src={image}
                        alt="image"
                        className={styles.home_image}
                    />
                </div> */}
                <div className={styles.image_container}>
                    <Image
                        fill
                        src={image}
                        alt="image"
                        style={{ objectFit: 'contain' }}
                    />
                </div>
                <div className={styles.tile_body}>
                    Die Stadt in Südindien verkörpert mit ihren Grundsätzen eine
                    Gemeinschaft, in der die Einwohner volle Teilhabe am
                    Gesamtprojekt haben und entwirft so eine Utopie, die die
                    Arbeit am Gesamtwesen in den Mittelpunkt einer idealen Stadt
                    stellt. Auroville zeichnet sich durch Nachhaltigkeit,
                    ökologische Architektur und Spiritualität aus.
                </div>
            </div>
        </>
    );
}
