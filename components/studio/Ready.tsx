"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type * as THREE from "three";

/* ---------------------------------------------------------------------------
   Start-up: compile every shader off the main thread first, then let the
   first frame through and tell the page the desk is live.
   --------------------------------------------------------------------------- */
export function Ready({ onCompiled, onFirstFrame, onReady }: { onCompiled: () => void; onFirstFrame: () => void; onReady: () => void }) {
  const { gl, scene, camera, invalidate } = useThree();
  const frameloop = useThree((s) => s.frameloop);
  const armed = useRef(false);
  const done = useRef(false);
  const frames = useRef(0);

  useEffect(() => {
    let alive = true;
    let t: ReturnType<typeof setTimeout> | undefined;
    const fire = () => {
      if (!alive || done.current) return;
      done.current = true;
      performance.mark("studio:live");
      onReady();
    };
    performance.mark("studio:mounted");
    const go = () => {
      if (!alive) return;
      performance.mark("studio:compiled");
      armed.current = true;
      onCompiled();
      t = setTimeout(fire, 1500); // a hidden tab never gets a frame; don't wait on one
    };
    // send the textures to the GPU one per tick first, so the first frame
    // doesn't have to decode and upload all of them in one go
    const textures = new Set<THREE.Texture>();
    scene.traverse((o) => {
      const mat = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      for (const m of Array.isArray(mat) ? mat : mat ? [mat] : []) {
        const sm = m as THREE.MeshStandardMaterial;
        for (const tx of [sm.map, sm.normalMap, sm.roughnessMap, sm.emissiveMap]) if (tx && tx.image) textures.add(tx);
      }
    });
    const queue = [...textures];
    const started = performance.now();
    const upload = () => {
      if (!alive) return;
      // the room is part of every shader, so wait for it or compile everything twice
      if (!scene.environment && performance.now() - started < 8000) {
        t = setTimeout(upload, 30);
        return;
      }
      const tx = queue.pop();
      if (!tx || document.hidden) {
        compile();
        return;
      }
      try {
        gl.initTexture(tx);
      } catch {
        // the first frame will upload it instead
      }
      t = setTimeout(upload, 0);
    };
    // then the shaders, one object per tick; the lights come from the whole scene
    const objects = scene.children.filter((o) => !(o as THREE.Light).isLight);
    const compiling: Promise<unknown>[] = [];
    const compile = () => {
      if (!alive) return;
      const o = objects.pop();
      if (!o) {
        Promise.all(compiling).then(go, go);
        return;
      }
      compiling.push(gl.compileAsync(o, camera, scene));
      t = setTimeout(compile, 0);
    };
    upload();
    return () => {
      alive = false;
      if (t) clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ask for the first frame once the loop has actually been switched on
  useEffect(() => {
    if (frameloop !== "never" && armed.current) invalidate();
  }, [frameloop, invalidate]);

  useFrame(() => {
    if (!armed.current || done.current) return;
    const n = ++frames.current;
    if (n === 1) onFirstFrame(); // the desk is drawn; now the contact shadows, in a frame of their own
    if (n >= 4) {
      done.current = true;
      performance.mark("studio:live");
      onReady();
    } else invalidate();
  });
  return null;
}
