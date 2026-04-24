import styles from '../_scroll.module.css';
import MoreInfo from '../../other/_more_info_button';
// import star from '../../../../public/icons/star_dark.svg';
import star from '../../../../public/icons/star_dark.svg'
import Image from 'next/image';

export default function TimeSlot() {
    return (
        <div>
            <div className={styles.timeslot_parent}>
                {/* <div className={styles.timeslot_text}>
                    Di. — Fr. <br/>
                    Sa. — So.
                </div>
                <div className={styles.timeslot_text}>
                    10—18 Uhr <br />
                    10—17 Uhr
                </div> */}
                {/* <iframe 
                    className={styles.yt_video}
                    src={"https://www.youtube.com/watch?v=mVkMf0qojK0"}
                /> */}
                <iframe
                    className={styles.yt_video}
                    src="https://www.youtube.com/embed/mVkMf0qojK0?si=gXXGaq8Q_KRocmVX" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerpolicy="strict-origin-when-cross-origin" 
                    allowfullscreen></iframe>
            </div>

            {/* <MoreInfo page_ref="/ausstellungsort" isDarkMode={true} /> */}
        </div>
    );
}
