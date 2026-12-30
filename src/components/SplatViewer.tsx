"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { useLocale } from "@/lib/locale";
import type { SplatCamera } from "./SplatViewerImpl";

// WebGL 在服务端不存在，必须跳过预渲染；ssr: false 只在客户端组件里生效。
const SplatViewerImpl = dynamic(() => import("./SplatViewerImpl"), { ssr: false });

export function SplatViewer({
  src,
  camera,
  className = "",
}: {
  src: string;
  camera?: SplatCamera;
  className?: string;
}) {
  const { locale } = useLocale();
  const [visible, setVisible] = useState(false);
  return (
    <div className={className}>
      {visible ? (
        <SplatViewerImpl src={src} camera={camera} />
      ) : (
        <button onClick={() => setVisible(true)} className="w-full h-full cursor-pointer bg-zinc-900 text-blue-300 hover:bg-zinc-800">
          {locale === "zh" ? "点击加载交互式 3D 模型" : "Load interactive 3D model"}
        </button>
      )}
    </div>
  );
}
