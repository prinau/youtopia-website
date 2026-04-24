import React, { useEffect, useRef } from 'react'
import { secondsToTime } from './helpers/helpers'
import styles from './assets/css/styles.module.css'

const Bar = ({ duration, curTime, onTimeUpdate }) => {
    const curPercentage = (curTime / duration) * 100
    const bar = useRef()

    // let bar

    // useEffect(() => {
    //     bar = document.querySelector('.bar__progress')
    //     console.log(bar)
    // })


    function calcClickedTime(e) {
        const clickPositionInPage = e.pageX
        // const bar = document.querySelector('.bar__progress')

        // instead of using querySelector, use useRef to get the bar

        if (bar === undefined) {
            console.log('bar is undefined')
            return
        } else {
            console.log(bar.current)
        }

        

        const barStart = bar.current.getBoundingClientRect().left + window.scrollX
        const barWidth = bar.current.offsetWidth
        const clickPositionInBar = clickPositionInPage - barStart
        const timePerPixel = duration / barWidth
        return timePerPixel * clickPositionInBar
    }

    function handleTimeDrag(e) {
        onTimeUpdate(calcClickedTime(e))

        const updateTimeOnMove = eMove => {
            onTimeUpdate(calcClickedTime(eMove))
        }

        document.addEventListener('mousemove', updateTimeOnMove)

        document.addEventListener('mouseup', () => {
            document.removeEventListener('mousemove', updateTimeOnMove)
        })
    }

    return (
        <div ref={bar} className={styles.bar}>
            <span className={styles.bar__time}>
                {!isNaN(curTime) ? secondsToTime(+curTime) : 0}
            </span>
            <div
                className={styles.bar__progress}
                style={{
                    backgroundImage: `linear-gradient(to right, #777 ${curPercentage}%, #FFF 0)`
                }}
                onMouseDown={e => handleTimeDrag(e)}
            >
                <span
                    className={styles.bar__progress__knob}
                    style={{ left: `${curPercentage - 1}%` }}
                />
            </div>
            <span className={styles.bar__time}>
                {!isNaN(duration) ? secondsToTime(+duration) : 0}
            </span>
        </div>
    )
}

export default Bar
