import Head from 'next/head';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import styles from '@/styles/Home.module.css';
import Header from './website-header/header';
import HomePage from './home/_main';
import Scroll from './home/_scroll';
import Scroll1 from './home/_scroll1';
import RotatingLogo from './home/_rotating_logo';
import HomePageMinimal from './home/_main_minimal';

const inter = Inter({ subsets: ['latin'] });

export default function Home() {
    return (
        <>
            <Head>
                <title>Youtopia</title>
                <meta
                    name="description"
                    content="Youtopia - Stadtvisionen Erleben"
                />
                <meta
                    name="viewport"
                    content="width=device-width,initial-scale=1"
                />
                <link rel="icon" href="/star_dark.svg" />
            </Head>

            <section>
                <HomePage></HomePage>
                {/* <HomePageMinimal/> */}
            </section>
            <div>
                <section>
                    <Scroll></Scroll>
                </section>
                {/* <section>
                    <Scroll1></Scroll1>
                </section> */}
            </div>
        </>
    );
}
