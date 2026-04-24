import styles from '../_scroll.module.css';
import DivineMother from '../../../../public/utopians/Divine-mother_(mirra_alfassa).webp';
import EbenezerHoward from '../../../../public/utopians/Ebenezer_Howard_(1850–1928).webp';
import EvaKail from '../../../../public/utopians/Eva_Kail.webp';
import LeCorbusier from '../../../../public/utopians/Le Corbusier (1964) Stedelijk Museum Sikkensprijzen .webp';
import WaltDisney from '../../../../public/utopians/Walt_Disney_1946.webp';
import ImageSelector from './image_selector';
import Image from 'next/image';
import React, { useState } from 'react';

('use client');
export default function ImageChanger() {
    const images_and_names = [
        {
            name: 'Mirra Alfassa',
            image: DivineMother,
        },
        {
            name: 'Ebenezer Howard',
            image: EbenezerHoward,
        },
        {
            name: 'Eva Kail',
            image: EvaKail,
        },
        {
            name: 'Le Corbusier',
            image: LeCorbusier,
        },
        {
            name: 'Walt Disney',
            image: WaltDisney,
        },
    ];

    const [image_index, set_image_index] = useState(0);

    function change_image(index) {
        set_image_index(index - 1);
    }

    return (
        <div className={styles.image_changer}>
            <div className={styles.image_holder}>
                <Image
                    fill
                    src={images_and_names[image_index].image}
                    alt={images_and_names[image_index].name}
                    // className={styles.image_image}
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <ImageSelector
                name={images_and_names[image_index].name}
                change_image={change_image}
            />
        </div>
    );
}
