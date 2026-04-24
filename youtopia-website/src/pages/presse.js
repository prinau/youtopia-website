import MainPress from "./press/_main_press";
import Head from 'next/head';

export default function Press() {
    return (
        <>
        <Head>
            <title>Presse</title>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <link rel="icon" href="/star_dark.svg" />
        </Head>

        <section>
            <MainPress/>
        </section>
        </>
    );
}