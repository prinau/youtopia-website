import React from 'react'
import PlayIcon from './assets/PlayIcon'
import styles from './assets/css/styles.module.css'


const Play = ({ handleClick }) => {
    return (
        <button className={styles.player__button} onClick={handleClick}>
            <PlayIcon />
        </button>
    )
}

export default Play
