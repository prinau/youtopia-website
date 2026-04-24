import Header from './header';
import FooterOld from '../footer/footer_old';
import BackButton from '../other/_back_button';
import Footer from '../footer/_footer';
import JumpToTop from '../other/_jump_to_top';
import RotatingLogo from '../home/_rotating_logo';
import HeaderMinimal from './header_minimal';
import styles from './layout.module.css';
import Image from 'next/image';

import background_image from '../../../public/background.webp';

const Layout = ({ children }) => {
    return (
        <div
            style={{
                position: 'absolute',
                width: '100%',
                height: '100vh',
                // zIndex: '-100',
                // overflow: 'hidden',
            }}
        >
            <div className={styles.background_image}>
                <Image
                    fill
                    src={background_image}
                    className={styles.background_image1}
                    alt="background_image"
                    // width={'100%'}
                    style={{
                        objectFit: 'cover',
                        zIndex: '-1000',
                        backgroundRepeat: 'repeat-y',
                    }}
                />
            </div>

            {/* <img src={background_image} className={styles.background_image} alt="background_image" style={{  zIndex: '-1', backgroundRepeat: 'repeat-y'}}/> */}
            <Header />
            <JumpToTop />
            <BackButton />
            {children}
            <Footer />
        </div>
    );

    // Minimalist Version
    // <div>
    //     <Image fill
    //         src={background_image}
    //         className={styles.background_image}
    //         alt="background_image"
    //         style={{objectFit: 'cover', zIndex: '-1', overflow: 'hidden'}}
    //     />

    //     <HeaderMinimal />
    //     {children}
    // </div>
    // );
};

export default Layout;
