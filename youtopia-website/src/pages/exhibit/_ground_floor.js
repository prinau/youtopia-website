import styles from './_exhibit_tile.module.css'
import image from '../../../public/exhibit/cite_industrielle.jpg'
import Image from 'next/image'

export default function GroundFloor() {
    return (
        <>
            <div className={styles.tile_text}>
                <p className={styles.tile_title}>ERDGESCHOSS</p>
                <p className={styles.tile_sub_title}>Utopien der Stadt</p>
            </div>
            <div className={styles.image_parent}>
                <Image
                    fill
                    src={image}
                    alt="image"
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <div className={styles.tile_text}>
                <div className={styles.tile_body}>
                    Im Erdgeschoss stellen charakteristische Kurzfilme eine
                    Auswahl von Stadtutopien vor. Unterfüttert mit Informationen
                    über die Köpfe hinter den Visionen und die Struktur der
                    Städte werden den Besucher:innen Wissensgrundlagen
                    vermittelt, auf denen die kommenden drei Stockwerke aufbauen
                    können. Die Utopien der Cité Industrielle, EPCOT, Auroville,
                    Letchworth und Songdo beschäftigen sich mit
                    unterschiedlichen zeitspezifischen Problematiken und deren
                    Lösungen.
                </div>
            </div>
        </>
    );
}