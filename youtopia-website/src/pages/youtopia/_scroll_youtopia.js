import NextPage from './_next_page'
import CityFive from './_city_five'
import CityFour from './_city_four'
import CityOne from './_city_one'
import CityThree from './_city_three'
import CityTwo from './_city_two'
import Intro from './_intro'
import styles from './_youtopia.module.css'
import Image from 'next/image'
import background_image from '../../../public/background.webp'

export default function ScrollYoutopia() {
    return (
        <div className={styles.scroll_parent}>
            {/* <Image fill
                src={background_image}
                alt="background_image"
                style={{
                    objectFit: 'cover',
                    zIndex: '-1',
                    overflow: "scroll",
                    }}
            /> */}
            <div className={styles.left_side}>
                {/* <div className={styles.intro}>
                    <Intro/>
                </div> */}
                <div className={styles.city_one}>
                    <CityOne/>
                </div>
                <div className={styles.city_two}>
                    <CityTwo/>
                </div>
                {/* <div className={styles.city_three}>
                    <CityThree/>
                </div> */}
            </div>
            <div className={styles.right_side}>
                <div className={styles.city_four}>
                    <CityFour/>
                </div>
                <div className={styles.city_five}>
                    <CityFive/>
                </div>
                {/* <div className={styles.next_page}>
                    <NextPage/>
                </div> */}
            </div>
        </div>
    )
}