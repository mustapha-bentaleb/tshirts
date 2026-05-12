import React, { Suspense, useMemo, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { createPatternTexture } from "./patterns";

function toAbsoluteUrl(path) {
  if (typeof path !== 'string' || !path.length) return path;
  if (/^https?:\/\//i.test(path)) return path;
  if (typeof window === 'undefined' || !window.location?.origin) return path;
  if (path.startsWith('/')) return `${window.location.origin}${path}`;
  return path;
}

const GLB_URL =
  typeof window !== 'undefined' && window.location?.origin
    ? `${window.location.origin}/football_jersey_style_design.glb`
    : "/football_jersey_style_design.glb";

function Jersey(props) {
  const {
    mainColor,
    secondColor,
    collarColor ,
    insideColor,
    pattern,
    number,
    name,
    name_number_color,
    textFont,
    sponsor,
    sponsorColor,
    sponsorFont,
    brand,
    logo,
    logoPosition,
  } = props;

  const { nodes } = useGLTF(GLB_URL);

  useEffect(() => {
    console.log('[Jersey] GLB loaded', GLB_URL);
  }, []);

  const [loadKey, setLoadKey] = useState(0);

  // 🔄 preload logos
  useEffect(() => {
    let loaded = 0;
    let cancelled = false;

    const images = [toAbsoluteUrl(`/logos/${brand}.png`), toAbsoluteUrl(logo)];

    images.forEach((src) => {
      const img = new Image();
      img.src = src;

      const done = () => {
        loaded++;
        if (loaded === images.length && !cancelled) {
          setLoadKey((k) => k + 1);
        }
      };

      img.onload = done;
      img.onerror = () => {
        console.log('[Jersey] image failed', src);
        done();
      };
    });

    return () => {
      cancelled = true;
    };
  }, [brand, logo]);

  // 🎨 texture generator
  const texture = useMemo(() => {
    console.log('[Jersey] texture build', {
      pattern,
      mainColor,
      secondColor,
      collarColor,
      insideColor,
      number,
      name,
      name_number_color,
      textFont,
      sponsor,
      sponsorColor,
      sponsorFont,
      brand,
      logo,
      logoPosition,
      loadKey,
    });

    const canvas = createPatternTexture(
      pattern,
      mainColor,
      secondColor,
      1024,
      {
        number,
        name,
        name_number_color,
        textFont,
        sponsor,
        sponsorColor,
        sponsorFont,
        brand,
        collarColor,
        logo: toAbsoluteUrl(logo),
        logoPosition,
      }
    );

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 16;
    tex.needsUpdate = true;

    return tex;
  }, [
    loadKey,
    pattern,
    mainColor,
    secondColor,
    collarColor,
    number,
    name,
    name_number_color,
    textFont,
    sponsor,
    sponsorColor,
    sponsorFont,
    brand,
    logo,
    logoPosition,
  ]);

  return (
    <group
      rotation={[-Math.PI / 2, 0, 2.9]}
      scale={[0.08, 0.08, 0.08]}
      position={[0, -10.4, 0]}
    >
      {/* Main texture */}
      <mesh geometry={nodes.Object_2.geometry}>
        <meshStandardMaterial map={texture} side={THREE.DoubleSide} />
      </mesh>

      {/* Inside */}
      <mesh geometry={nodes.Object_3.geometry}>
        <meshStandardMaterial color={insideColor} />
      </mesh>

      {/* Second color parts */}
      <mesh geometry={nodes.Object_4.geometry}>
        <meshStandardMaterial color={secondColor} />
      </mesh>

      {/* Collar */}
      <mesh geometry={nodes.Object_5.geometry}>
        <meshStandardMaterial color={collarColor} />
      </mesh>

      {/* Extra part */}
      <mesh geometry={nodes.Object_6.geometry}>
        <meshStandardMaterial color={secondColor} />
      </mesh>
    </group>
  );
}

useGLTF.preload(GLB_URL);

export default function Model({
  backgroundColor = "#fffdfd",
  ...props
}) {
  return (
    <div style={{ width: "100%", height: "100%", margin: 0 }}>
      <Canvas
        camera={{ position: [0, 0, -10], fov: 34 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        onCreated={({ gl }) => {
          try {
            const ctx = gl.getContext();
            console.log('[Canvas] mounted', {
              webglVersion: ctx?.constructor?.name,
              vendor: gl.getParameter(gl.VENDOR),
              renderer: gl.getParameter(gl.RENDERER),
            });
          } catch (e) {
            console.log('[Canvas] mounted (no webgl details)', e);
          }
        }}
      >
        <color attach="background" args={[backgroundColor]} />
{/* Lumière globale douce */}
<ambientLight intensity={2.5} />

{/* Lumière avant */}
<directionalLight
  position={[5, 5, 5]}
  intensity={0}
  castShadow={false}
/>

{/* Lumière arrière */}
<directionalLight
  position={[-5, 5, -5]}
  intensity={1}
  castShadow={false}
/>

{/* Lumière dessous */}
<hemisphereLight
  args={["#ffffff", "#ffffff",0]}
/>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 2.5}
        />

        <Suspense fallback={null}>
          <Jersey {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}