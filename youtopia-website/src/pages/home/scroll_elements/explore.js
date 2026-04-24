import styles_text_header from '../_main.module.css';
import MoreInfo from '../../other/_more_info_button';

export default function Explore() {
    return (
        <>
            <p className={styles_text_header.header_white}>ENTDECKE YOUTOPIA</p>
            <p className={styles_text_header.text_white}>
                Unser Youtopia beinhaltet verschiedene utopische
                Stadtkonzepte. Milet, Auroville, Bagdad und eine fiktive
                Zukunftsstadt. Ist die Verschmelzung von Idealstädten vielleicht
                auch DIE Ideal-Stadt? Entdecke YOUTOPIA.
            </p>
            <MoreInfo page_ref="/youtopia" isDarkMode={false} />
        </>
    );
}
