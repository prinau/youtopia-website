import styles from './_exhibit_tile.module.css';
import image from '../../../public/exhibit/VISU_8_ÄP-1.webp';
import Image from 'next/image';

export default function FirstFloor() {
    return (
        <>
            <div className={styles.tile_text_alternate}>
                <p className={styles.tile_title_alternate}>1. OBERGESCHOSS</p>
                <p className={styles.tile_sub_title_alternate}>
                    Geometrie als Basis
                </p>
            </div>

            <div className={styles.image_parent}>
                <Image
                    fill
                    src={image}
                    alt="image"
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <div className={styles.tile_text_alternate}>
                <div className={styles.tile_body_alternate}>
                    Um eine neue Ordnung in der Welt zu etablieren, wurden und
                    werden oft geometrische Grundformen verwendet. Als zentraler
                    Bestandteil planerischer Gestaltung sind geometrische
                    Figuren von der Idee durchdrungen, dass Schönheit und
                    Gesetzmäßigkeit der Form auch Klarheit in die Ordnung des
                    gesellschaftlichen Lebens bringt. Auf vier Wänden werden
                    historische Idealstadtplanungen auf der Basis von Linie,
                    Raster, Stern und Kreis vorgestellt. Die Besucher:innen
                    werden eingeladen, die Vielfalt der geometrischen Gestaltung
                    von Städten zu erkunden und abzuwägen, welche Form sie sich
                    für ihr eigenes Youtopia vorstellen können.
                </div>
            </div>
        </>
    );
}
