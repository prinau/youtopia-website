import MainImpressum from "./impressum/_main_impressum";
import Head from 'next/head';

export default function Impressum() {
    return (
        <>
        <Head>
        <title>Impressum</title>
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1"
        />
        <link rel="icon" href="/star_dark.svg" />
    </Head>
        <section>
            <MainImpressum/>
        </section>
        </>
    );
}