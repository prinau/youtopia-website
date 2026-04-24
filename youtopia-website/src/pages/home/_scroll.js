import styles from './_scroll.module.css'
import styles1 from './_scroll1.module.css'
import Exhibit from './scroll_elements/exhibit'
import TimeSlot from './scroll_elements/timeslots'
import ImageChanger from './scroll_elements/image_changer'
import Zeppelin from './scroll_elements/zeppelin'
import LocationInfo from './scroll_elements/location_info'
import Placeholder from './scroll_elements/placeholder'
import Explore from './scroll_elements/explore'
import Turm from './scroll_elements/turm'
import BWTangible from './scroll_elements/bw_tangible'
import City3D from './scroll_elements/city_3D'

import Tangible from './scroll_elements1/tangible'
import Sphere from './scroll_elements1/sphere'
import Podcast from './scroll_elements1/podcast'
import Interaction from './scroll_elements1/interaction'
import Image1OG from './scroll_elements1/image_1OG'
import ReverseZeppelin from './scroll_elements1/reverse_zeppelin'
import Text from './scroll_elements1/text'
import Universities from './scroll_elements1/universities'
import Contact from './scroll_elements1/contact'
import Sponsors from './scroll_elements1/sponsors'
import Awards from './scroll_elements1/awards'

import background_image from '../../../public/background.webp'
import Image from 'next/image'

export default function Scroll() {
    return (
        <div className={styles.scroll}>
                      {/* <Image fill
                src={background_image}
                alt="background_image"
                style={{objectFit: 'cover', zIndex: '-1', overflow: "scroll"}}
        /> */}
            <div className={styles.row0}>
                <div className={styles.timeslot}>
                  <TimeSlot/>
                </div>
                <div className={styles.exhibit}>
                  <Exhibit/>
                </div>
            </div>
            <div className={styles.row1}>
                <div className={styles.image_changer}>
                  <ImageChanger/>
                </div>
                <div className={styles.zeppelin}>
                  <Zeppelin/>
                </div>
                <div className={styles.location_info}>
                  <LocationInfo/>
                </div>
            </div>
            <div className={styles.row2}>
                <div className={styles.placeholder}>
                  <Placeholder/>
                </div>
                <div className={styles.explore_youtopia}>
                  <Explore/>
                </div>
                <div className={styles.turm_zur_katz}>
                  <Turm/>
                </div>
            </div>
            <div className={styles.row3}>
              <div className={styles.bw_tangible}>
                <BWTangible/>
              </div>
              <div className={styles.city_3D}>
                <City3D/>
              </div>
            </div>
            <div className={styles1.row0}>
                <div className={styles1.tangible}>
                    <Tangible/>
                </div>
                <div className={styles1.sphere}>
                    <Sphere/>
                </div>
                <div className={styles1.podcast}>
                    <Podcast/>
                </div>
            </div>
            <div className={styles1.row1}>
                <div className={styles1.interaction}>
                    <Interaction/>
                </div>
                <div className={styles1.image_1OG}>
                    <Image1OG/>
                </div>
            </div>
            <div className={styles1.row2}>
                <div className={styles1.reverse_zeppelin}>
                    <ReverseZeppelin/>
                </div>
                <div className={styles1.text}>
                    <Text/>
                </div>
                <div className={styles1.contact}>
                    <Contact/>
                </div>
            </div>
            <div className={styles1.row3}>
                <div className={styles1.awards}>
                    <Awards/>
                </div>
            </div>
            <div className={styles1.row3}>
                <div className={styles1.sponsors}>
                    <Sponsors/>
                </div>
            </div>
        </div>
    )
}