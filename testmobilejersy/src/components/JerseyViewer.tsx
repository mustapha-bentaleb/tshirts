import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Canvas } from '@react-three/fiber/native';
import { Asset } from 'expo-asset';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import Canvas2D from 'react-native-canvas';

import type { TShirt } from '../types/tshirt';
import { renderPatternToDataUrl } from './patterns';
import { jerseyGlb, logos } from '../assets/assets';
import { dataUrlToPngFileUri, uriToDataUrl } from '../core/assets/dataUrl';

async function ensureLocalFileUriAsync(asset: Asset): Promise<string> {
  try {
    await asset.downloadAsync();
  } catch {
    // ignore
  }
  return asset.localUri ?? asset.uri;
}

type Props = {
  tshirt: TShirt;
};

type ModelProps = {
  tshirt: TShirt;
  canvas2d: Canvas2D | null;
};

function JerseyModel({ tshirt, canvas2d }: ModelProps) {
  const glbUri = useMemo(() => {
    const asset = Asset.fromModule(jerseyGlb);
    return asset.uri;
  }, []);

  const { nodes } = useGLTF(glbUri) as any;

  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  const logoAsset = useMemo(() => {
    const raw = tshirt.logo;
    if (typeof raw !== 'string' || !raw.length) return undefined;
    if (raw.startsWith('/logos/')) {
      const key = raw.replace('/logos/', '').replace(/\.(png|jpg|jpeg|webp)$/i, '').toLowerCase();
      const mod = (logos as any)[key];
      if (mod) return Asset.fromModule(mod);
    }
    return undefined;
  }, [tshirt.logo]);

  const brandLogoAsset = useMemo(() => {
    const key = (tshirt.brand || '').toLowerCase();
    const mod = (logos as any)[key];
    if (!mod) return undefined;
    return Asset.fromModule(mod);
  }, [tshirt.brand]);

  useEffect(() => {
    let cancelled = false;

    if (!canvas2d) return;

    (async () => {
      const safeLogo = logoAsset
        ? await uriToDataUrl(await ensureLocalFileUriAsync(logoAsset))
        : undefined;

      const safeBrandLogo = brandLogoAsset
        ? await uriToDataUrl(await ensureLocalFileUriAsync(brandLogoAsset))
        : undefined;

      const dataUrl = await renderPatternToDataUrl(canvas2d as any, tshirt.pattern, tshirt.mainColor, tshirt.secondColor, 1024, {
        number: tshirt.number,
        name: tshirt.name,
        name_number_color: tshirt.name_number_color,
        textFont: tshirt.textFont,
        sponsor: tshirt.sponsor,
        sponsorColor: tshirt.sponsorColor,
        sponsorFont: tshirt.sponsorFont,
        brand: tshirt.brand,
        brandLogo: safeBrandLogo,
        collarColor: tshirt.collarColor,
        logo: safeLogo,
        logoPosition: tshirt.logoPosition,
      });

      if (cancelled) return;

      const cacheKey = `${tshirt.id}_${tshirt.pattern}_${tshirt.mainColor}_${tshirt.secondColor}_${tshirt.collarColor}_${tshirt.number}_${tshirt.name}_${tshirt.brand}_${tshirt.logoPosition}`;
      const fileUri = await dataUrlToPngFileUri(dataUrl, cacheKey);

      const loaded = await new Promise<THREE.Texture>((resolve, reject) => {
        new THREE.TextureLoader().load(
          fileUri,
          (t) => resolve(t),
          undefined,
          (e) => reject(e)
        );
      });

      loaded.needsUpdate = true;
      setTexture(loaded);
    })().catch(() => {
      setTexture(null);
    });

    return () => {
      cancelled = true;
    };
  }, [tshirt, canvas2d, logoAsset, brandLogoAsset]);

  return (
    <group rotation={[-Math.PI / 2, 0, 2.9]} scale={[0.08, 0.08, 0.08]} position={[0, -10.4, 0]}>
      <mesh geometry={nodes.Object_2.geometry}>
        <meshStandardMaterial
          map={texture ?? undefined}
          side={THREE.DoubleSide}
          color={texture ? undefined : tshirt.mainColor}
        />
      </mesh>

      <mesh geometry={nodes.Object_3.geometry}>
        <meshStandardMaterial color={tshirt.insideColor} />
      </mesh>

      <mesh geometry={nodes.Object_4.geometry}>
        <meshStandardMaterial color={tshirt.secondColor} />
      </mesh>

      <mesh geometry={nodes.Object_5.geometry}>
        <meshStandardMaterial color={tshirt.collarColor} />
      </mesh>

      <mesh geometry={nodes.Object_6.geometry}>
        <meshStandardMaterial color={tshirt.secondColor} />
      </mesh>
    </group>
  );
}

export default function JerseyViewer({ tshirt }: Props) {
  const canvas2dRef = useRef<Canvas2D | null>(null);
  const [canvas2d, setCanvas2d] = useState<Canvas2D | null>(null);

  return (
    <View style={styles.container}>
      <Canvas2D
        ref={(c) => {
          canvas2dRef.current = c;
        }}
        onContext2D={() => {
          const c = canvas2dRef.current;
          if (c) setCanvas2d(c);
        }}
        style={styles.hiddenCanvas}
      />
      <Canvas camera={{ position: [0, 0, -10], fov: 34 }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={2.5} />
        <directionalLight position={[-5, 5, -5]} intensity={1} />

        <Suspense fallback={null}>
          <JerseyModel tshirt={tshirt} canvas2d={canvas2d} />
        </Suspense>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hiddenCanvas: { position: 'absolute', width: 1, height: 1, opacity: 0 },
});
