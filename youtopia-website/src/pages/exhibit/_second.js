import React from 'react';
import styles from './_exhibit.module.css';
import GroundFloor from './_ground_floor';
import FirstFloor from './_first_floor';
import SecondFloor from './_second_floor';
import ThirdFloor from './_third_floor';
import NextPage from './_next_page';
import Interactivity from './_interactivity';

export default function ScrollExhibit() {

    const [isMobile, setIsMobile] = React.useState(false);
    const handleResize = () => {
        if (window.innerWidth <= 768) {
            setIsMobile(true);
        } else {
            setIsMobile(false);
        }
    }

    React.useEffect(() => {
        handleResize();
        window.addEventListener('resize', () => handleResize());
        return () => { window.removeEventListener('resize', () => handleResize()) }
    }, [handleResize])

    return (
        <>
            <div className={styles.scroll_parent}>
                <div className={styles.left_side}>
                    <div className={styles.ground_floor}>
                        <GroundFloor />
                    </div>
                    <div className={styles.second_floor}>
                        {isMobile ? <FirstFloor /> : <SecondFloor />}
                    </div>
                </div>

                <div className={styles.right_side}>
                    <div className={styles.first_floor}>
                        {isMobile ? <SecondFloor /> : <FirstFloor />}
                    </div>
                    <div className={styles.third_floor}>
                        <ThirdFloor />
                    </div>
                </div>
            </div>
            <div className={styles.interactivity}>
                <Interactivity />
            </div>
        </>
    );
}
