import styles from '../_scroll1.module.css';
import styles_text_header from '../_main.module.css';
import Reaudio from '../../../components/Reaudio/Reaudio';
import '../../../components/Reaudio/assets/css/styles.module.css';

export default function Podcast() {
    const playlist = [
        // {
        //     id: 1,
        //     source: '/rick_astley.mp3',
        //     trackName: 'Never Gonna Give You Up',
        //     trackArtist: 'Rick Astley',
        // }
        {
            id: 1,
            source: '/podcast.mp3',
            trackName: 'Test Ladescreen',
            trackArtist: 'Musik Designer',
            preload: 'metadata',
        },
    ];

    return (
        <div>
            <div className={styles_text_header.header_black}>
                <p>PODCAST ZUR AUSTELLUNG</p>
            </div>
            <p className={styles_text_header.text_black}>
                In der neuen Folge des Architektur Podcast setzen sich Sina und
                Paulina mit dem Thema Stadtutopie auseinander. Wie wollen und
                können wir in Zukunft leben? Im Interview mit dem Historiker Dr.
                Jan Behnstedt-Renn erfahren wir, dass diese Frage unsere
                Gesellschaft schon seit Jahrzehnten beschäftigt und diverse
                Konzepte utopischer Stadtplanung daraus hervorgehen.
            </p>
            <Reaudio playlist={playlist} />
        </div>
    );
}
