import { SplatViewer } from "@/components/SplatViewer";

export default function SplatTestPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0b] text-[#f5f5f7] p-8">
      <h1 className="text-2xl font-semibold mb-2">Splat viewer test</h1>
      <p className="text-sm text-zinc-500 mb-6">truck.ksplat — 8.1 MB, 260k splats</p>
      <SplatViewer
        src="/media/truck.ksplat"
        camera={{ up: [0, -1, 0], position: [6, -2, -6], lookAt: [0.2, 0.37, 0.4] }}
        className="w-full aspect-video rounded-2xl overflow-hidden bg-zinc-900/60"
      />
      <div className="h-[120vh]" />
      <p className="text-sm text-zinc-500">页面底部（用来验证懒加载：滚动到查看器可见时才开始下载）</p>
    </main>
  );
}
