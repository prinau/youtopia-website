import styles from './_youtopia_tile.module.css'

export default function Intro() {

    return (
        <>
                <div className={styles.tile_text_alternate}>
                    <p className={styles.tile_title_alternate}>
                            YOUTOPIA
                    </p>

                    <div className={styles.tile_body_alternate}>
                    Anhand von existierenden utopischen Stadtkonzepten wurde unser
                    YOUTOPIA erstellt. Bestandteile sind die Städte Milet, Bagdad, Auroville 
                    und eine fiktive Zukunftsstadt. Gesellschaft und Zukunft sind vielfältig und bunt. 
                    Und eigentlich sind wir doch alle eins. Oder ist die Verschmelzung 
                    von Idealstädten vielleicht auch DIE Ideal-stadt?
                    </div>
                </div>
        </>
    )
}