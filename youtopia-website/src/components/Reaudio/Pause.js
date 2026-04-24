import React from 'react'
import PauseIcon from './assets/PauseIcon'
import styles from './assets/css/styles.module.css'


const Pause = ({ handleClick }) => {
    return (
        <button className={styles.player__button} onClick={handleClick}>
            <PauseIcon />
        </button>
    )
}

export default Pause
