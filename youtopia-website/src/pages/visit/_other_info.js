import MailLogo from '../other/_Mail_Logo';
import styles from './_visit_tile.module.css';

export default function RightSide() {
    return (
        <div className={styles.right_side_parent}>
            <p className={styles.title_alternate}>PREISE</p>
            <div className={styles.text_alternate}>
                Erwachsene : 3€ <br />
                Ermäßigt* : 2€ <br />
                Sozialpassinhaber:innen : 1€
                <br className={styles.br_text} />
                Freier Eintritt an jedem 1. Sonntag im Monat
                <br className={styles.br_text} />
                *Als ermäßigt gelten Kinder bis einschließlich 17 Jahre <br />
                und Studierende mit gültigem Ausweis.
            </div>
            <p className={styles.title_alternate}>
                FÜHRUNGEN <br />& BEGLEITPROGRAMM
            </p>
            <div className={styles.text_alternate}>
                <p>
                    Führungen gibt es auf Anfrage oder ab dem 3. August jeden zweiten Donnerstag um 15:30 Uhr.
                </p>
            </div>
            <p className={styles.title_alternate}>
                Barrierefreiheit & Erhöhte Temperaturen
            </p>
            <div className={styles.text_alternate}>
                <p>
                    Bedingt durch das Alter des Turms, ist diese Ausstellung leider nicht barrierefrei zugänglich. <br />
                    Die Ausstellungsräume können bei hohen Außentemperaturen sehr warm werden. <br />
                </p>
            </div>
            <p className={styles.title_alternate}>KONTAKT</p>
            <div className={styles.text_alternate}>
                Bei Fragen, Anregungen oder <br />
                Feedback schreiben Sie uns <br />
                gerne eine Mail an:
            </div>
            <br />
            <div className={styles.text_alternate_mail}>
                <MailLogo IsDark={false} />
            </div>
        </div>
    );
}
