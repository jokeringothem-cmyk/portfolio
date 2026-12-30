"use client";

import { useEffect, useRef, useState } from "react";

export type SplatCamera = {
  /** 场景的“上”方向。COLMAP 重建的场景 y 轴朝下，所以默认是 [0, -1, 0]。 */
  up?: [number, number, number];
  position?: [number, number, number];
  lookAt?: [number, number, number];
};

type Props = {
  src: string;
  camera?: SplatCamera;
};

export default function SplatViewerImpl({ src, camera }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  // 相机参数只在初始化时用一次，放进 ref 就不必进依赖数组，
  // 也就不会因为父组件每次渲染新建数组字面量而反复重建 viewer。
  const cameraRef = useRef(camera);
  cameraRef.current = camera;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let disposed = false;
    let viewer: import("@mkkellogg/gaussian-splats-3d").Viewer | null = null;

    (async () => {
      try {
        const GaussianSplats3D = await import("@mkkellogg/gaussian-splats-3d");
        if (disposed) return;

        const cam = cameraRef.current;
        viewer = new GaussianSplats3D.Viewer({
          rootElement: root,
          cameraUp: cam?.up ?? [0, -1, 0],
          initialCameraPosition: cam?.position ?? [0, -2, -6],
          initialCameraLookAt: cam?.lookAt ?? [0, 0, 0],
          // 库默认用 SharedArrayBuffer，那需要全站 COOP/COEP 响应头，
          // 会连带限制站点里其他跨域资源。关掉它，代价只是排序稍慢。
          sharedMemoryForWorkers: false,
          // 官方文档要求：关了共享内存就要一并关掉 GPU 排序。
          gpuAcceleratedSort: false,
        });

        await viewer.addSplatScene(src, { showLoadingUI: true, splatAlphaRemovalThreshold: 5 });

        if (disposed) return;
        viewer.start();
      } catch (e) {
        if (!disposed) setError(e instanceof Error ? e.message : String(e));
      }
    })();

    return () => {
      disposed = true;
      viewer?.stop();
      viewer?.dispose();
    };
  }, [src]);

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-zinc-900/60">
        <span className="text-xs text-zinc-500">3D 模型加载失败：{error}</span>
      </div>
    );
  }

  return <div ref={rootRef} className="w-full h-full" />;
}
