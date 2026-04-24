import styles from './_youtopia_tile.module.css';
import image from '../../../public/images/CD_Keyvisual_Ansicht-A_01.webp';
import Image from 'next/image';
// import video from '../../../public/video/Teaser_Cut.mp4';

export default function HomeYoutopia() {
    return (
        <div className={styles.container}>
            {/* <div className={styles.home_parent}>
                <div className={styles.home_text}>
                    <p className={styles.home_text_title}>Youtopia</p>
                    <p className={styles.home_text_subtitle}>
                        Auf der Suche nach der idealen Stadt
                    </p>
                    <p className={styles.home_body}>
                        Anhand von existierenden utopischen Stadtkonzepten wurde
                        unser YOUTOPIA erstellt. Bestandteile sind
                        die Städte Milet, Bagdad, Auroville und eine fiktive
                        Zukunftsstadt. Gesellschaft und Zukunft sind vielfältig
                        und bunt. Und eigentlich sind wir doch alle eins. Oder
                        ist die Verschmelzung von Idealstädten vielleicht auch
                        DIE Ideal-stadt?
                    </p>
                </div>
            </div>
            <div className={styles.home_image}>
                <Image
                    fill
                    src={image}
                    alt="image"
                    style={{ objectFit: 'contain' }}
                />
            </div> */}
            <video
                className={styles.home_video}
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="/video/Teaser_Cut5.mp4" type="video/mp4" />
            </video>
        </div>
    );
}
