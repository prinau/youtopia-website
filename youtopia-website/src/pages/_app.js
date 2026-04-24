// import '@/styles/globals.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../public/fonts/fonts.css'
import '../components/Reaudio/assets/css/styles.css'
import Image from 'next/image'

import Layout from './website-header/layout';
import background_image from '../../public/background.webp'


export default function App({ Component, pageProps }) {
  return (
    <div 
        // style={{
        //   position: 'absolute',
        //   top: '0',
        //   left: '0',
        //   zIndex: '-1000',
        // }}
    >
            {/* <Image fill
                src={background_image}
                alt="background_image"
                style={{objectFit: 'cover', zIndex: '-1'}}
        /> */}

        <Layout>
      <Component {...pageProps} />
    </Layout>
   
    </div>
  )  
}
