import LeftSide from './_arrival'
import RightSide from './_other_info'
import styles_layout from './_visit.module.css'
import styles_tiles from './_visit_tile.module.css'

export default function ScrollVisit() {
    return(
        <div className={styles_layout.scroll_parent}>
            <div className={styles_layout.left_side}>
                <LeftSide/>
                
            </div>
            <div className={styles_layout.right_side}>
                <RightSide/>
                <div
                style={{
                    width: '100%',
                    height: '10vh',
                    // border: '1px solid red',
                    backgroundColor: 'black',
                }}
            />
            </div>
        </div>
    )
}