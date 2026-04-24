import MailLogo from '@/pages/other/_Mail_Logo';
import styles_text_header from '../_main.module.css';

export default function Contact() {
    return (
        <div>
            <div className={styles_text_header.header_white}>
                <p>KONTAKT</p>
            </div>
            <p className={styles_text_header.text_white}>
                Bei Fragen, Anregungen oder Feedback schreiben Sie uns gerne
                eine Mail an:
            </p>
            <div className={styles_text_header.text_white}>
                <MailLogo
                    isDark={false}
                />
            </div>
        </div>
    );
}
