import React from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Link from 'next/link';
import pages from '../../resources/pages.json';
import styles from './offcanvas.module.css';

import star from '../../../public/icons/star_white.svg';
import closeButton from '../../../public/icons/x_button_white.svg';
import burger from '../../../public/icons/burger.svg';

export default function Menu() {
    const [show, setShow] = React.useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const menuItems = pages.websites;

    const [isMobile, setIsMobile] = React.useState(false);
    const [isSmall, setIsSmall] = React.useState(false);
    const handleResize = () => {
        if (window.innerWidth <= 1500) {
            setIsSmall(true);
            if (window.innerWidth <= 768) {
                setIsMobile(true);
            } else {
                setIsMobile(false);
            }
        } else {
            setIsSmall(false);
        }

        if (window.innerWidth <= 768) {
            setIsMobile(true);
        } else {
            setIsMobile(false);
        }
    };

    React.useEffect(() => {
        handleResize();
        window.addEventListener('resize', () => handleResize());
        return () => {
            window.removeEventListener('resize', () => handleResize());
        };
    }, [handleResize]);

    const getNameBasedOnPath = (path) => {
        // get the name of the page based on the path

        let name = '';
        let href = path.split('/');

        // get the second to last element of the array
        href = href[href.length - 2];

        switch (href) {
            case 'ausstellung':
                name = 'Die Ausstellung';
                break;
            case 'ausstellungsort':
                name = 'Besuchen';
                break;
            case 'interaktivitaet':
                name = 'Interaktivität';
                break;
            case 'about':
                name = 'Über uns';
                break;
            case 'kontakt':
                name = 'Kontakt ';
                break;
            case 'presse':
                name = 'Presse';
                break;
            case 'youtopia':
                name = 'Youtopia';
                break;
            default:
                name = 'Home';
                break;
        }

        return name;
    };

    // add a star before the name of the currently hovered over page
    const handleHoverEnter = (e) => {
        // set name to the href after the last slash
        let name = getNameBasedOnPath(e.target.href);

        //smaller star if is small
        if (isSmall) {
            e.target.innerHTML =
                '<img src=' +
                star.src +
                " alt='star' width='35px' />" +
                '<div className={' +
                styles.star1 +
                '}>' +
                name +
                '</div>';
        } else {
            e.target.innerHTML =
                '<img src=' +
                star.src +
                " alt='star' width='45px' />" +
                '<div className={' +
                styles.star1 +
                '}>' +
                name +
                '</div>';
        }
    };
    const handleHoverLeave = (e) => {
        e.target.innerHTML = getNameBasedOnPath(e.target.href);
    };

    return (
        <div>
            <div className="offcanvas-menu">
                <button className={styles.menu_button} onClick={handleShow}>
                    {isMobile ? (
                        <img
                            src={burger.src}
                            alt="star"
                            className={styles.burger}
                        />
                    ) : (
                        'Menü'
                    )}
                </button>
            </div>

            <Offcanvas
                show={show}
                onHide={handleClose}
                className={styles.background}
            >
                <Offcanvas.Header>
                    <Offcanvas.Title></Offcanvas.Title>
                    <input
                        type="image"
                        onClick={handleClose}
                        src={closeButton.src}
                        alt="close_button"
                        className={styles.close_button}
                    />
                </Offcanvas.Header>
                <Offcanvas.Body className={styles.test}>
                    {menuItems.map((item, index) => (
                        <div className={styles.menu_item} key={index}>
                            <Link
                                href={item.link}
                                className={styles.menu_item}
                                onClick={handleClose}
                                onMouseEnter={handleHoverEnter}
                                onMouseLeave={handleHoverLeave}
                            >
                                {item.name}
                            </Link>
                        </div>
                    ))}
                </Offcanvas.Body>
            </Offcanvas>
        </div>
    );
}
