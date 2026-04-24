import React from "react";
import Menu from "./menu";
import Image from "next/image";
import styles from "./header.module.css";
import Link from "next/link";

// import instagram from "../../../public/icons8-instagram-96.webp";
import instagram from "../../../public/Instagram_final.svg";
import background_image from '../../../public/background.webp'


export default function HeaderMinimal() {

    // // get the body element
    // var body = document.getElementsByTagName("body")[0];
    // // set the background image
    // body.style.backgroundImage = `url(${background_image})`;
    



    return (
        <div className="header">
            <header className={styles.header}>
                <div></div> {/* Empty div to center the logo */}
                <div className="header-text">
                    <Link href="/" className={styles.text}>
                        <p className={styles.text_p}>Austellung <br/> im Turm zur Katz</p>
                    </Link>
                </div>
                <div className={styles.right_menu}>
                    <div className="right-menu_item">
                        <a href="https://www.instagram.com/youtopiakonstanz">
                            <Image
                                src={instagram}
                                alt="Instagram"
                                width={50}
                                height={50}
                            />
                        </a>
                    </div>
                </div>
            </header>
            <ColoredLine color="black" />
        </div>
    );
}

const ColoredLine = ({ color }) => (
    <hr
        // style={{
        //     color: color,
        //     backgroundColor: color,
        //     height: 7,  
        // }}
        // style={{
        //     display: "block",
        //     height: "7px",
        //     border: 0,
        //     borderTop: "1px solid #fff",
        //     margin: "1em 0",
        //     padding: 0,
        // }}
        // style={{
        //     height: "7px",
        //     backgroundColor: "#000000",
        //     border: "none",
        // }}
        style={{
            display: "block",
            // height: "7px",
            border: 0,
            borderTop: "5px solid #000000",
            margin: "1em 0",
            padding: 0,
        }}
    />
);
