import styles from '../_scroll.module.css'
import styles_text_header from '../_main.module.css'
import MoreInfo from '../../other/_more_info_button'

export default function Exhibit() {
    return (
        <>
        
        <div>
            <p className={styles_text_header.text_white_top}>
                In der Ausstellung „YOUTOPIA – Stadtvisionen erleben“ werden Stadtutopien multimedial erlebbar. 
                Durch verschiedene Blickwinkel auf utopische Stadtkonzepte bekommen die Besucher:innen ein 
                umfangreiches Verständnis davon, was eine ideale Stadt ausmacht.
            </p>
            <MoreInfo
                page_ref="/ausstellung"
                isDarkMode={false}
            />
        </div>
    </> 
    )
}