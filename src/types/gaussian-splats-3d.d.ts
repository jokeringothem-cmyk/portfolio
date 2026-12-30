// @mkkellogg/gaussian-splats-3d 不带类型声明。这里只声明本项目用到的部分，
// 完整 API 见 https://github.com/mkkellogg/GaussianSplats3D
declare module "@mkkellogg/gaussian-splats-3d" {
  export interface ViewerOptions {
    rootElement?: HTMLElement;
    cameraUp?: [number, number, number];
    initialCameraPosition?: [number, number, number];
    initialCameraLookAt?: [number, number, number];
    /** 用 SharedArrayBuffer 与排序 worker 通信，需要页面处于跨源隔离状态。默认 true。 */
    sharedMemoryForWorkers?: boolean;
    /** 关掉 sharedMemoryForWorkers 时官方要求一并关掉此项。 */
    gpuAcceleratedSort?: boolean;
    useBuiltInControls?: boolean;
    selfDrivenMode?: boolean;
  }

  export interface SplatSceneOptions {
    showLoadingUI?: boolean;
    /** 0-255，低于此 alpha 的高斯直接丢弃。 */
    splatAlphaRemovalThreshold?: number;
    progressiveLoad?: boolean;
    position?: [number, number, number];
    rotation?: [number, number, number, number];
    scale?: [number, number, number];
  }

  export class Viewer {
    constructor(options?: ViewerOptions);
    addSplatScene(path: string, options?: SplatSceneOptions): Promise<void>;
    start(): void;
    stop(): void;
    dispose(): void;
  }
}
