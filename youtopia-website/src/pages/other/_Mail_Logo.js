import React from "react";
import Image from "next/image";
import styles from "./_mail.module.css";
import mail_hovered from "../../../public/icons/mail_blue.svg";
import mail_symbol_dark from "../../../public/icons/mail_dark.svg";
import mail_symbol_white from "../../../public/icons/mail_white.svg";



export default function MailLogo (props) {
    const [isHovered, setIsHovered] = React.useState(false);
    const onMouseEnter = () => setIsHovered(true);
    const onMouseLeave = () => setIsHovered(false);

    return (
        <p className={styles.text_body}>
            <a 
                href="mailto:info@youtopia-konstanz.de"	
                className={styles.e_mail_link}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            >
                <Image
                    src={isHovered ? mail_hovered : (props.IsDark ? mail_symbol_dark : mail_symbol_white)}
                    alt="mail_symbol"
                    className={styles.mail_symbol}
                />
                info@youtopia-konstanz.de
            </a>
        </p>
    )
}