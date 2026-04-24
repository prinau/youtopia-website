import styles from './_exhibit_tile.module.css';
import MoreInfo from '../other/_more_info_button';

export default function NextPage() {
    return (
        <>
            <div className={styles.NextPage_text}>
                <p className={styles.tile_title}>
                    YOUTOPIA — PERSPEKTIVEN <br/> VON HEUTE UND GESTERN
                </p>
            </div>
            <MoreInfo
            page_ref="/youtopia"
            isDarkMode={true}
            />
        </>
    )

}