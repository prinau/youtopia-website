import React from 'react';
import Menu from './menu';
import Image from 'next/image';
import styles from './header.module.css';
import Link from 'next/link';
import background_image from '../../../public/background.webp';

import instagram from '../../../public/Instagram_final.svg';

export default function Header() {
    return (
        <div className={styles.header_parent}>
            <div className={styles.header_background}>
                <Image
                    fill
                    src={background_image}
                    alt="background_image"
                    style={{
                        objectFit: 'cover',
                        zIndex: '-1',
                        overflow: 'scroll',
                        marginLeft: '0vw',
                    }}
                />
            </div>
            <header className={styles.header}>
                <Menu></Menu>
                <div className="header-text">
                    <Link href="/" className={styles.text}>
                        <p className={styles.text_p}>
                            Austellung <br /> im Turm zur Katz
                        </p>
                    </Link>
                </div>
                <div className={styles.right_menu}>
                    <div className="right-menu_item">
                        <a href="https://www.instagram.com/youtopia_kn">
                            <Image
                                src={instagram}
                                alt="Instagram"
                                className={styles.image}
                            />
                        </a>
                    </div>
                </div>
            </header>
            {/* <div
                style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    top: '0vh',
                    zIndex: '1001',
                }}
            > */}
            {/* <div
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                    }}
                > */}
            {/* <ColoredLine color="black" /> */}
            {/* <div
                style={{
                    position: 'absolute',
                    bottom: '0px',
                    width: '100%',
                    height: '2px',
                    // border: '1px solid red',
                    backgroundColor: 'black',
                }}
            ></div> */}
            {/* </div> */}
            {/* </div> */}
        </div>
    );
}

const ColoredLine = ({ color }) => (
    <hr
        style={{
            // color: color,
            // backgroundColor: color,
            // height: 7,

            // position: 'absolute',

            bottom: '0px',
            width: '100%',
            height: '0px',
            // display: 'block',
            // height: "7px",
            border: 0,
            borderTop: '5px solid #000000',
            // margin: "1em 0",
            // marginTop: '1px',
            padding: 0,
            // height: '20px',
            // width: '100%',
        }}
    />
);
