import MainDatenschutz from "./privacy/_main_privacy";
import Head from 'next/head';

export default function Datenschutz() {
    return (
        <>
        <Head>
            <title>Datenschutz</title>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <link rel="icon" href="/star_dark.svg" />
        </Head>

        <section>
            <MainDatenschutz/>
        </section>
        </>
    );
}