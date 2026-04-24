import React from 'react';
import styles from './_exhibit_tile.module.css';
import image from '../../../public/exhibit/2.2.webp';
import Image from 'next/image';

export default function SecondFloor() {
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
                    isMobile ? styles.tile_text : styles.tile_text_alternate
                }
            >
                <p
                    className={
                        isMobile
                            ? styles.tile_title
                            : styles.tile_title_alternate
                    }
                >
                    2. OBERGESCHOSS
                </p>
                {/* <br className={styles.br} /> */}
                <p
                    className={
                        isMobile
                            ? styles.tile_sub_title
                            : styles.tile_sub_title_alternate
                    }
                >
                    Mensch im Fokus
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
            {/* <div style={{"margin-bottom": "0px"}}>content</div>
                <div style={{"margin-bottom": "20px"}}>content</div>
                <div>content</div> */}
            <div
                className={
                    isMobile ? styles.tile_text : styles.tile_text_alternate
                }
            >
                <div
                    className={
                        isMobile ? styles.tile_body : styles.tile_body_alternate
                    }
                >
                    Städte sind von Menschen und für Menschen geplant. Viele
                    Faktoren haben Einfluss darauf, wie sich die Gesellschaft in
                    der Stadt entwickelt. Die Verteilung des öffentlichen Raumes
                    und der Zugang zum Wohnen und zur Natur spielen dabei ebenso
                    eine Rolle wie die Forderung nach Partizipation und
                    Sicherheit. Fragen nach der Organisation idealer
                    Gesellschaften haben Stadtplaner:innen schon immer
                    beschäftigt und werden auch heute noch ständig neu
                    verhandelt. Sie prägen die Stadt und die Art, wie sich das
                    Zusammenleben gestaltet.
                </div>
            </div>
        </>
    );
}
