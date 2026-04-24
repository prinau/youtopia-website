import styles from './_youtopia_tile.module.css';
import image from '../../../public/youtopia/milet.webp';
import Image from 'next/image';

export default function CityTwo() {
    return (
        <>
            <div className={styles.tile_text}>
                <p className={styles.tile_title}>MILET</p>
                <div className={styles.image_container}>
                <Image
                        fill
                        src={image}
                        alt="image"
                        // className={styles.home_image}
                        style={{ objectFit: 'cover' }}

                    />
                </div>
                <div className={styles.tile_body}>
                    Das „Hippodamische System“ des Stadtplaners und
                    Staatstheoretikers Hippodamus von Milet aus dem 5.
                    Jahrhundert v. Chr. legte den Grundstein für das
                    Rastermuster in der Stadtplanung. Es betont die Gleichheit
                    aller Bürger und wird somit häufig mit Demokratie in
                    Verbindung gebracht
                </div>
            </div>
            {/* <div className={styles.image_container}>

                </div> */}
        </>
    );
}
