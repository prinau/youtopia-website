import styles from './_more_info_button.module.css';
import { Button } from 'react-bootstrap';
import Link from 'next/link';

export default function MoreInfo(props) {
    return(
        <>
            <style type='text/css'>

                {`
                    .btn-darkmode {
                        background-color: none;
                        border-color: #000000;
                        color: #000000;
                        font-family: StudioFeixenSans;
                        font-weight: 400;
                        border-radius: 21px;
                    }
                    .btn-darkmode:hover {
                        background-color: #000000;
                        border-color: #ffffff;
                        color: #ffffff;
                    }
                    .btn-whitemode {
                        background-color: #000000;
                        border-color: #ffffff;
                        color: #ffffff;
                        font-family: StudioFeixenSans;
                        font-weight: 400;
                        border-radius: 21px;
                    }
                    .btn-whitemode:hover {
                        
                        background-color: #ffffff;
                        border-color: #000000;
                        color: #000000;
                    }
                `}
            </style>
            <div className={styles.more_info_button}>
                <Link href={props.page_ref ?? ''}>
                    <Button value={"Mehr erfahren"} variant={props.isDarkMode ? "darkmode" : "whitemode"}>
                        Mehr erfahren
                    </Button>
                </Link>
            </div>
        
        </>


        
    )
}