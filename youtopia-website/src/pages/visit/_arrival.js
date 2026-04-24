import styles from './_visit_tile.module.css';
import image from '../../../public/exhibit/tzk-anfahrt_web1.svg';
import location_icon from '../../../public/icons/navigation.svg';
import Image from 'next/image';

export default function LeftSide() {
    return (
        <div className={styles.left_side_parent}>
            <p className={styles.title}>ANREISE</p>
            <div className={styles.text_parent}>
                <div className={styles.text}>
                    Der Turm zur Katz steht im Innenhof des Kulturzentrum am
                    Münster, dem roten Gebäude direkt gegenüber des Konstanzer
                    Münsters. Lösen Sie Ihr Ticket im Museumsshop im
                    Kulturzentrum und folgen Sie dann im Erdgeschoss den roten
                    Fliesen hinaus in den Innenhof und bis zum Turm zur Katz.
                    Weitere Informationen zu Ihrer Anreise und Ihrem Aufenthalt
                    im Turm zur Katz finden sie{' '}
                    <a
                        href="https://turmzurkatz.de/besuch/"
                        className={styles.link}
                    >
                        hier
                    </a>
                    .
                </div>
            </div>
            <div className={styles.text_parent}>
                <div className={styles.text}>
                    <div>
                        <br />
                        <div className={styles.location_icon_text}>
                            <Image
                                src={location_icon}
                                alt="location_icon"
                                className={styles.location_icon}
                            />
                            Turm zur Katz{' '}<br />
                            Wessenbergstraße 43 <br />
                            78462 Konstanz
                        </div>
                    </div>
                    
                </div>
            </div>
            <div className={styles.location_image}>
                <Image
                    fill
                    src={image}
                    alt="image"
                    className={styles.home_image1}
                    style={{ objectFit: 'fill' }}
                />
            </div>
            
        </div>
    );
}
