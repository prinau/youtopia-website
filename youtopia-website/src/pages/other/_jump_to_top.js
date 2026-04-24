import styles from './_jump_to_top.module.css';
import React from 'react';
import { useEffect } from 'react';

import button from '../../../public/icons/arrow_up_dark.svg'

export default function JumpToTop() {
    const [isHide, setIsHide] = React.useState(true)

    useEffect(() => {
        function hideButton() {
            if (window.scrollY > 30) {
                setIsHide(false)
            } else {
                setIsHide(true)
            }
        }
        window.addEventListener('scroll', hideButton)
        return () => window.removeEventListener('scroll', hideButton)
    }, [])

    return (
        <div>
            <RenderButton 
                isHide={isHide}
            />
        </div>
    )
}

function RenderButton(props) {

    if (props.isHide) {
        return (
            <div>
                {/* <button type="button" onClick={() => window.scrollTo(0, 0)} disabled className={`${styles.hide} ${styles.button} `}>
                ↑
                </button> */}
                <input type='image' onClick={() => window.scrollTo(0, 0)} src={button.src} alt='back_button' className={`${styles.hide} ${styles.button} `}/>
            </div>
        )
    } else {
        return (
            <div>
                {/* <button type="button" onClick={() => window.scrollTo(0, 0)} className={`${styles.show} ${styles.button}`}>
                ↑
                </button> */}
                <input type='image' onClick={() => window.scrollTo(0, 0)} src={button.src} alt='back_button' className={`${styles.show} ${styles.button}`}/>
            </div>
        )
    }
}