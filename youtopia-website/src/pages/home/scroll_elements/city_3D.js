import MoreInfo from '@/pages/other/_more_info_button';
import styles from '../_scroll.module.css';
import { Suspense } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import Image from 'next/image';
import image from '../../../../public/images/CD_Keyvisual_Ansicht-A_01.webp';

const Model = () => {
    // location of the 3D model
    const gltf = useLoader(GLTFLoader, '/earth/scene.gltf');
    return (
        <>
            {/* Use scale to control the size of the 3D model */}
            <primitive object={gltf.scene} scale={0.01} />
        </>
    );
};

export default function City3D() {
    // return(
    //     <>
    //         <div className={styles.globe}>
    //              <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
    //       <ambientLight intensity={0.7} />
    //       <spotLight intensity={0.5} angle={0.1} penumbra={1} position={[10, 15, 10]} castShadow />
    //       <Suspense fallback={null}>
    //         <Model />
    //         {/* To add environment effect to the model */}
    //         <Environment preset="city" />
    //       </Suspense>
    //       {/* <OrbitControls autoRotate /> */}
    //     </Canvas>
    //     {/* <MoreInfo
    //             page_ref="/presse"
    //             isDarkMode={true}
    //         />
    //         <MoreInfo
    //             page_ref="/kontakt"
    //             isDarkMode={false}
    //         /> */}
    //         </div>
    //     </>
    // )

    return (
        <div className={styles.globe}>
            <Image 
            fill 
            src={image} 
            alt="earth" 
            style={{ objectFit: 'contain' }}
            />
        </div>
    );
}
