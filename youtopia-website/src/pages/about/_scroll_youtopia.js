import styles from './_about_tile.module.css'

import row0 from '../../resources/row0.json'
import row1 from '../../resources/row1.json'
import row2 from '../../resources/row2.json'
import row3 from '../../resources/row3.json'
import row4 from '../../resources/row4.json'
import row5 from '../../resources/row5.json'

export default function ScrollAbout() {

    const rows = [row0, row1, row2, row3, row4]

    return (
        // <div className={styles.scroll}>
        <div >
            {/* Empty space at top */}
            <div 
                style={{
                    height: '30px',
                    width: '100%'
                }}
            />
            <div className={styles.tile_text}>
                <p className={styles.tile_title}>
                    PROJEKTBETEILIGTE
                </p>
            </div>
            <div className={styles.list}>
                <div className={styles.students}>
                    <div className={styles.list_header}>
                        Studierende
                    </div>
                    <div className={styles.students_body}>
                        {rows.map((row, index) => {
                            return (
                                <div className={styles.students_row} key={index}>
                                    {row.map((item, index) => {

                                        let style = (index === 0) ? styles.lecturers_row_bold : styles.lecturers_row
                                        return (
                                            <div className={style} key={index}>
                                                {item}
                                            </div>
                                        )
                                    })}
                                </div>
                            )
                        }
                        )}
                    </div>
                </div>
                <div className={styles.lecturers}>
                    <div className={styles.list_header}>
                        Betreuende & Dozierende
                    </div>
                    <div className={styles.lecturers_body}>
                        {row5.map((item, index) => {
                                // the first item in the row is bold and one is bold if the item before  is ‎
                                let style = (index === 0 || row5[index - 1] === "‎ ") ? styles.lecturers_row_bold : styles.lecturers_row

                                return (
                                    <div className={style} key={index}>
                                        {item}
                                    </div>
                                )
                        }
                        )}
                    </div>
                </div>

            </div>
            {/* Empty space at bottom */}
            <div 
                style={{
                    height: '7vh',
                    width: '100%'
                }}
            />
        </div>
    )
}
