import styles from './_exhibit_tile.module.css';
import image from '../../../public/exhibit/EG_Visualisierung_Außenraum 1_NSC.webp';
import Image from 'next/image';

export default function HomeExhibit() {
    return (
        <>
            <div className={styles.home_parent}>
                <div className={styles.home_text}>
                    <p className={styles.home_title}>DIE AUSTELLUNG</p>
                    <p className={styles.home_sub_title}>
                        Auf der Suche nach der Idealen Stadt
                    </p>
                    <div className={styles.home_body}>
                        Die Weltbevölkerung wächst unaufhaltsam, Wohnraum 
                        schwindet, Siedlungen wachsen zu Megacities heran. Bis
                        2050 werden 8 Milliarden Menschen in Städten leben: rund
                        80% der Menschheit. Welche Herausforderungen kommen auf
                        uns zu? Werden sich die Folgen des Klimawandels, die
                        sozialen Gegensätze und globale Verteilungskämpfe
                        verschärfen? Seit der Antike entwerfen Menschen
                        utopische Gegenentwürfe, die aus den historischen
                        Krisen ihrer Gegenwart herausführen sollen: Träume einer
                        idealen Stadt. Stadtutopien sind Inspiration und Maßstab
                        für die Gestaltung der Zukunft. Sie wollen die Schwächen
                        und Mängel realer Städte erkennen und Missstände
                        verbessern. Kann es eine ideale Stadt für uns alle
                        geben?
                    </div>
                </div>
                <div className={styles.home_image_parent}>
                    <Image
                        fill
                        src={image}
                        alt="image"
                        style={{ objectFit: 'cover' }}
                    />
                </div>
            </div>
        </>
    );
}
