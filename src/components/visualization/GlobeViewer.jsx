import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function GlobeViewer() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      width / height,
      0.1,
      1000
    );

    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);

    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      0.5
    );

    scene.add(ambientLight);

    const directionalLight =
      new THREE.DirectionalLight(
        0x00f2ff,
        1
      );

    directionalLight.position.set(
      5,
      5,
      5
    );

    scene.add(directionalLight);

    // Earth Wireframe
    const geometry =
      new THREE.SphereGeometry(
        2,
        64,
        64
      );

    const material =
      new THREE.MeshPhongMaterial({
        color: 0x15203b,
        emissive: 0x002244,
        specular: 0x00f2ff,
        shininess: 30,
        wireframe: true,
        transparent: true,
        opacity: 0.8,
      });

      const texture =
      new THREE.TextureLoader().load(
        "/india-map.jpg"
      );
    
    const plane =
      new THREE.Mesh(
        new THREE.PlaneGeometry(4, 4),
        new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
        })
      );
    
    scene.add(plane);

    // Glow Layer
    const glowGeometry =
      new THREE.SphereGeometry(
        2.1,
        64,
        64
      );

    const glowMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x00f2ff,
        transparent: true,
        opacity: 0.1,
        wireframe: true,
      });

    const glow = new THREE.Mesh(
      glowGeometry,
      glowMaterial
    );

    scene.add(glow);

    // Animation
    let frameId;

    const animate = () => {
      frameId =
        requestAnimationFrame(
          animate
        );

      glow.rotation.y -= 0.001;

      renderer.render(
        scene,
        camera
      );
    };

    animate();

    // Resize
    const handleResize = () => {
      const w =
        container.clientWidth;

      const h =
        container.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      cancelAnimationFrame(
        frameId
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      renderer.dispose();

      container.removeChild(
        renderer.domElement
      );
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="
        absolute
        inset-0
        flex
        items-center
        justify-center
      "
    />
  );
}


// import {
//     ComposableMap,
//     Geographies,
//     Geography,
//   } from "react-simple-maps";
  
//   function GlobeViewer() {
//     return (
//       <div
//         style={{
//           width: "100vw",
//           height: "100vh",
//           background: "#050816",
//         }}
//       >
//         <ComposableMap
//           projection="geoMercator"
//           projectionConfig={{
//             center: [82, 22], // India center
//             scale: 1000,      // zoom level
//           }}
//           width={1200}
//           height={800}
//           style={{
//             width: "100%",
//             height: "100%",
//           }}
//         >            
//           <Geographies geography="/india_state.geojson">
//             {({ geographies }) =>
//               geographies.map((geo) => (
//                 <Geography
//                   key={geo.rsmKey}
//                   geography={geo}
//                   fill="#00E676"
//                   stroke="#FFFFFF"
//                   strokeWidth={0.6}
//                   style={{
//                     default: { outline: "none" },
//                     hover: {
//                       fill: "#00FF95",
//                       outline: "none",
//                     },
//                     pressed: { outline: "none" },
//                   }}
//                 />
//               ))
//             }
//           </Geographies>
//         </ComposableMap>
//       </div>
//     );
//   }
  
//   export default GlobeViewer;