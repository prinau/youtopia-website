import * as THREE from 'three';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Suspense, useRef, useState } from 'react';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader';
import { OrbitControls, Sky, useFBX } from '@react-three/drei';
// import CameraControls from '@/components/CameraControls';

const Model = () => {



    let fbx = useFBX('/model/55-rp_nathan_animated_003_walking_fbx/rp_nathan_animated_003_walking.fbx');
    // let fbx = useFBX('/model/utopia_new3.fbx');

    let camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.lookAt(fbx.position);

    return (
        <>
            {/* <perspectiveCamera
            ref={camera}
        /> */}
        <primitive object={fbx} />

        </>
            );
}

const Camera = () => {
    let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 1000;
    return(
        <perspectiveCamera
            ref={camera}
            // position={[1000, 0, 5]}
            // fov={100}
        />
    )


    return (
        <perspectiveCamera
            ref={ref}
            position={[1000, 1000, 5]}
            fov={100}
        />
    );
};

export default function Contact() {

    return (
        <div 
            style={{
                width: '100%',
                height: '100vh',
                position: 'absolute',
                marginTop: '200',
                left: '0',
                zIndex: '1'
            }}
        >
            <h1>Kontakt</h1>
            <Canvas
                // camera={{ position: [-12000, 100, -12000], fov: 50 }}
                camera={{ position: [300, 300, 720], fov: 30 }}

            >
                {/* <ambientLight intensity={0.5} /> */}
                {/* <spotLight position={[10, 15, 10]} angle={0.3} /> */}
                <OrbitControls />
                <Sky />
                {/* <Camera /> */}
                <Suspense fallback={null}>
                    <Model />
                </Suspense>
            </Canvas>
        </div>
    );
}