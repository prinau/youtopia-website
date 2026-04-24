import styles from './_youtopia_tile.module.css';
import MoreInfo from '../other/_more_info_button';

export default function NextPage() {
    return (
        <>
            <div className={styles.NextPage_text}>
                <p className={styles.tile_title}>
                 INTERAKTION IN <br/> DER AUSSTELLUNG
                </p>
            </div>
            <MoreInfo
            page_ref="/youtopia"
            isDarkMode={true}
            />
        </>
    )

}