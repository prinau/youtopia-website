import React, { Fragment } from 'react'
import styles from './assets/css/styles.module.css'

const TrackInfo = ({ trackName, trackArtist, trackImage }) => {
    return (
        <div className={styles.trackInfo}>
            {trackImage && (
                <div className={styles.trackImage}>
                    <img src={trackImage} alt={`${trackName}-${trackArtist}`} />
                </div>
            )}
            <div className={styles.infoWrap}>
                <span className={styles.trackName}>{trackName}</span>
                {trackArtist && (
                    <Fragment>
                        <span className={styles.trackDivider}>&nbsp; - &nbsp;</span>
                        <span className={styles.trackArtist}>{trackArtist}</span>
                    </Fragment>
                )}
            </div>
        </div>
    )
}

export default TrackInfo
