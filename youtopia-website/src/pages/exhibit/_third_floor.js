import React from 'react';
import styles from './_exhibit_tile.module.css';
import image from '../../../public/exhibit/230209_3OG_03_3D_Visualisierung_2.webp';
import Image from 'next/image';

export default function ThirdFloor() {
    const [isMobile, setIsMobile] = React.useState(false);
    const handleResize = () => {
        if (window.innerWidth <= 768) {
            setIsMobile(true);
        } else {
            setIsMobile(false);
        }
    };

    React.useEffect(() => {
        handleResize();
        window.addEventListener('resize', () => handleResize());
        return () => {
            window.removeEventListener('resize', () => handleResize());
        };
    }, [handleResize]);

    return (
        <>
            <div
                className={
                    isMobile ? styles.tile_text_alternate : styles.tile_text
                }
            >
                <p
                    className={
                        isMobile
                            ? styles.tile_title_alternate
                            : styles.tile_title
                    }
                >
                    3. OBERGESCHOSS
                </p>
                <p
                    className={
                        isMobile
                            ? styles.tile_sub_title_alternate
                            : styles.tile_sub_title
                    }
                >
                    Visionen von Youtopia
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
            <div
                className={
                    isMobile ? styles.tile_text_alternate : styles.tile_text
                }
            >
                <div
                    className={
                        isMobile ? styles.tile_body_alternate : styles.tile_body
                    }
                >
                    Willkommen in Youtopia. Auf diesem Stockwerk können die
                    Besucher:innen auf verschiedenste Art und Weise in ihre ganz
                    persönlichen Städte eintauchen, erleben und verändern. Was
                    ist Ihr Youtopia? Grünstädte, Industriemetropolen oder eine
                    Stadt, in der der Mensch im Mittelpunkt steht. Jede Utopie
                    ist einzigartig und persönlich und die Antwort auf diese
                    Fragen wird von allen individuell beantwortet.
                </div>
            </div>
        </>
    );
}
