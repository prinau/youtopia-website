import MoreInfo from '@/pages/other/_more_info_button';
import styles from '../_scroll1.module.css';
import styles_text_header from '../_main.module.css';

export default function Interaction() {
    return (
        <div>
            <div className={styles_text_header.header_white}>
                <p>
                    INTERAKTION IN <br className={styles_text_header.br_head} />
                    &nbsp;&nbsp; DER AUSSTELLUNG
                </p>
            </div>
            <p className={styles_text_header.text_white}>
                Innerhalb unserer Ausstellung erhalten alle Besucher:innen einen
                Stadtbaustein in Form eines Bauwerks, mit dem sie an
                verschiedenen Stationen interagieren können. Dieses einzigartige
                Konzept verleiht der Ausstellung eine persönliche Note.
            </p>
            <MoreInfo page_ref="/ausstellung" isDarkMode={false} />
        </div>
    );
}
