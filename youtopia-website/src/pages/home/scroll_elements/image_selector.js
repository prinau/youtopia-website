import styles from '../_scroll.module.css';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import ButtonToolbar from 'react-bootstrap/ButtonToolbar';
import styles_text_header from '../_main.module.css';
import Image from 'next/image';
import { useState } from 'react';
import arrow_left from '../../../../public/icons/arrow_left_dark.svg';
import arrow_right from '../../../../public/icons/arrow_right_dark.svg';

export default function ImageSelector(props) {
    // let current_name = props.name;
    // let current_value = 1;
    // let current_classes_1 = [
    //     styles.button_selected,
    //     styles.button,
    //     styles.button,
    //     styles.button,
    //     styles.button,
    // ];

    // const [current_classes, set_current_classes] = useState(current_classes_1);

    // function changeImage(index) {
    //     props.change_image(index.target.value);
    //     current_value = index.target.value;

    //     // set the current button to be selected and the others to be unselected
    //     for (let i = 0; i < current_classes.length; i++) {
    //         if (i == current_value - 1) {
    //             current_classes[i] = styles.button_selected;
    //         } else {
    //             current_classes[i] = styles.button;
    //         }
    //     }

    //     set_current_classes(current_classes);
    //     console.log(current_classes);
    //     console.log(current_value);
    // }

    // return (
    //     <div className={styles.image_selector}>
    //         <div className={styles_text_header.header_black}>
    //             <p>DIE UTOPIST:INNEN</p>
    //         </div>
    //         <div className={styles_text_header.text_black}>
    //             <div className={styles.current_name}>
    //                 <p>{current_name}</p>
    //             </div>
    //         </div>
    //         <div className={styles.image_selector_buttons}>
    //             <Button
    //                 variant="default"
    //                 className={current_classes[0]}
    //                 value={'1'}
    //                 onClick={(e) => changeImage(e)}
    //             ></Button>{' '}
    //             <Button
    //                 variant="default"
    //                 className={current_classes[1]}
    //                 value={'2'}
    //                 onClick={(e) => changeImage(e)}
    //             ></Button>{' '}
    //             <Button
    //                 variant="default"
    //                 className={current_classes[2]}
    //                 value={'3'}
    //                 onClick={(e) => changeImage(e)}
    //             ></Button>{' '}
    //             <Button
    //                 variant="default"
    //                 className={current_classes[3]}
    //                 value={'4'}
    //                 onClick={(e) => changeImage(e)}
    //             ></Button>{' '}
    //             <Button
    //                 variant="default"
    //                 className={current_classes[4]}
    //                 value={'5'}
    //                 onClick={(e) => changeImage(e)}
    //             ></Button>{' '}
    //         </div>
    //     </div>
    // );

    let current_name = props.name;
    let number_of_utopians = 5;

    const [current_value, set_current_value] = useState(1);

    function increase_value() {
        if (current_value < number_of_utopians) {
            set_current_value(current_value + 1);
            props.change_image(current_value + 1);
        } else {
            set_current_value(1);
            props.change_image(1);
        }
    }

    function decrease_value() {
        if (current_value > 1) {
            set_current_value(current_value - 1);
            props.change_image(current_value - 1);
        } else {
            set_current_value(number_of_utopians);
            props.change_image(number_of_utopians);
        }
    }

    return (
        <div className={styles.image_selector}>
            <div className={styles_text_header.header_black}>
                <p>DIE UTOPIST:INNEN</p>
            </div>
            <div className={styles.selector_selection}>
                {/* <Button
                    variant="default"
                    className={styles.selector_button}
                    onClick={() => {
                        decrease_value();
                    }}
                >
                    <Image
                        src={arrow_left}
                        alt="arrow left"
                        width={27}
                        height={27}
                    />
                </Button> */}
                <button
                    className={styles.selector_button}
                    onClick={() => {
                        decrease_value();
                    }}
                >
                    <Image
                        fill
                        src={arrow_left}
                        alt="arrow left"
                        style={{ objectFit: 'contain' }}
                    />
                </button>
                <div className={styles_text_header.text_black}>
                    <div className={styles.current_name}>
                        <p>{current_name}</p>
                    </div>
                </div>
                <button
                    className={styles.selector_button}
                    onClick={() => {
                        increase_value();
                    }}
                >
                    <Image
                        fill
                        src={arrow_right}
                        alt="arrow right"
                        style={{ objectFit: 'contain' }}
                    />
                </button>
            </div>
        </div>
    );
}
