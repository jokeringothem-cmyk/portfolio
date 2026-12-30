"use client";
import { useRef, useState } from "react";
import { Maximize2, X, ZoomIn, ZoomOut, Download } from "lucide-react";
type Props = { id: string; t: (s: string) => string };
const captions: Record<string, string> = {
  javis:
    "A 路在问题截止时刻合并两组计数。B 路记录事件与时间戳。底部六帧来自 V24 的 UCF101 记录。|A combines two estimates at the query time. B indexes time-stamped events. The six UCF101 frames come from the V24 memory log.",
  cad: "上方为离线模板库，下方为在线深度匹配。最下排每组左图是模拟相机视图，右图为估计位姿的斜视重渲染。|The offline template bank feeds online depth matching. Each pair below shows a simulated camera view and the recovered pose rendered at an oblique angle.",
  campus:
    "上方展示相机读图、路线校验和局部控制。中间从完整回放抽取关键观察，下方以同一次运行的日志复核里程与乘梯高度。跟拍和真值曲线只用于事后分析。|The upper branches connect visual routing to motion control. Key views and distance and elevation traces come from one continuous run. Ground truth and chase views are used only for analysis.",
  reconstruction:
    "A：实拍画面经筛选后分为遮罩和位姿两路，共同初始化点云。B：同一模型在 2,000、6,000、12,000 步的实际检查点。C：导出人像的三个观察方向。|A: Masking and pose estimation jointly initialize the portrait. B: Actual checkpoints at 2,000, 6,000 and 12,000 steps. C: Three views of the same exported model.",
  go2: "蓝色表示本体状态，紫色表示策略推理，橙色表示电机控制。底部为 18 厘米台阶完整上下楼过程。|Blue denotes proprioception, purple policy inference and orange motor control. The lower sequence shows a full crossing of the 18 cm stairs.",
  rlt: "π0.5 输出两路信号。视觉特征送到外接 Transformer，参考动作直接进入 Actor。下方每组画面左侧是场景，右侧是夹爪视角。|π0.5 sends features to an external Transformer and reference actions directly to the actor. Each frame pair shows the scene at left and the wrist view at right.",
  modular:
    "轨迹按仿真输出的水平坐标绘制。绿色和紫色分别表示两个模块，圆点标出当前质心。|Trajectories use logged horizontal coordinates. Green and purple distinguish the modules. Dots mark their current centers of mass.",
  fint: "左侧曲线说明距离场约束下的轨迹拟合，实际环境见右侧和下方录像。曲线只作示意。|The curve illustrates clearance-constrained fitting. The right panel and lower strip document the field environment.",
  "air-planner":
    "上方是 RACER 的探索过程，下方为单独的预测控制实验。地图序列记录已探索区域的变化。|The upper loop describes RACER exploration. Predictive control is a separate experiment. Map snapshots show the evolution of explored space.",
  robonaldo:
    "上方为三阶段训练过程，中间为策略与仿真器的闭环，底部从同一段 G1 回放按时刻抽帧。|The top row shows three curriculum stages. The middle loop connects the policy and simulator. Timestamps below refer to one G1 recording.",
};
export function Method({ id, t }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const src = id === "reconstruction" ? "/research/hu-ge-method.svg" : "/research/" + id + ".svg";
  return (
    <figure className="method" id="part1">
      <div className="figHead">
        <h3>Method Overview</h3>
        <button
          onClick={() => {
            setZoom(true);
            modal.current?.showModal();
          }}
        >
          <Maximize2 size={16} />
          {t("放大|Enlarge")}
        </button>
      </div>
      <button
        className="plate"
        aria-label={t("查看完整方法图|View full method diagram")}
        onClick={() => {
          setZoom(true);
          modal.current?.showModal();
        }}
      >
        <img src={src} width="1480" height="780" alt={t(captions[id])} />
      </button>
      <figcaption>
        <b>Fig. 1</b>
        {t(captions[id])}
      </figcaption>
      <dialog ref={modal} className="figureModal" aria-label="Method Overview">
        <div>
          <strong>Method Overview</strong>
          <button
            aria-label={t("切换缩放|Toggle zoom")}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <a
            href={src}
            download={id + "-method.svg"}
            aria-label={t("下载图解|Download diagram")}
          >
            <Download />
          </a>
          <button
            aria-label={t("关闭|Close")}
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <section>
          <img
            src={src}
            alt={t(captions[id])}
            className={zoom ? "zoomed" : ""}
            onClick={() => setZoom(!zoom)}
          />
        </section>
      </dialog>
    </figure>
  );
}
const details: Record<string, string[][]> = {
  reconstruction: [
    ["01 · 选帧和分割|01 · Frame selection and masks", "从 852 × 480 的采访视频按每秒 4 帧取样。YuNet 检测人脸，3DDFA V2 估计姿态与关键点。按清晰度、表情和角度筛选后，用关键点和头部框提示 SAM 2.1 Tiny，只保留与鼻尖连通的前景，在颈部渐隐，去掉话筒和背景。|Sample the 852 × 480 interview at 4 fps. YuNet detects faces; 3DDFA V2 estimates pose and landmarks. After filtering for sharpness, expression and angle, landmarks and head boxes prompt SAM 2.1 Tiny. Keep the component containing the nose, feather the neck and remove the microphone and background."],
    ["02 · 几何初始化|02 · Geometry and cameras", "用共享三维脸形上的特征点和画面中的二维定位点做 PnP，求出每帧的相对旋转和平移。人脸模板不包含完整发型，因此再用多视角遮罩轮廓补充头发和颈部，并从照片取色。37,998 个面部点和 10,395 个补充点以 COLMAP TXT 格式交给训练器。|PnP matches 3D landmarks on the shared face to their 2D projections to estimate per-frame rotations and translations. Multi-view silhouettes recover hair and neck regions missing from the face template. The trainer receives 37,998 face points plus 10,395 additional points and cameras in COLMAP TXT format."],
    ["03 · 高斯投影与优化|03 · Gaussian projection and fitting", "从彩色点初始化具有方向和尺度的三维高斯。把它们投影为屏幕椭圆，按深度和透明度合成图像，再用渲染图与训练视图的差异更新位置、形状、透明度与颜色。二阶球谐描述随视角变化的颜色。OOOBrush 完成 12,000 步训练后导出 PLY，网页查看器从新角度重新投影。|Each colored point seeds an oriented 3D Gaussian. Project the Gaussians to ellipses, composite by depth and opacity, and use image differences to update geometry, opacity and appearance. Degree-two spherical harmonics model view-dependent color. OOOBrush exports a PLY after 12,000 steps for re-projection in the browser."],
    ["04 · 室内建图|04 · Room mapping", "室内分支要保留背景。先估计手机视频的深度与位姿，把各帧深度转到同一坐标系，在体素中加权融合截断有符号距离（TSDF）。距离场的零交叉给出表面，再将二维语义标签投到网格上。|Room mapping keeps the background. Estimate video depth and poses, align depth maps, and fuse weighted truncated signed distances in a voxel grid. Extract the zero-crossing surface and project semantic labels onto the mesh."],
    ["05 · 单物体重建|05 · Isolated objects", "树莓实验沿用 Dany Bittel 的 90 张照片和标定相机。将初始点投影到各视图，用前景遮罩剔除支架与背景。24,643 个初始点经优化得到 238,947 个高斯。该实验不需要人像分支的 PnP。|The raspberry experiment uses 90 photographs and calibrated cameras from Dany Bittel. Project initial points into the masks to exclude the support and background. The model grows from 24,643 initial points to 238,947 Gaussians without portrait PnP."],
  ],
  campus: [
    [
      "感知边界|Perception",
      "四台 90° 相机共用光心。视觉模块依据颜色与形状筛选标牌，再交给本机 Qwen3-VL-4B 识别。它依赖模拟标识的布置规则。|Four 90° cameras share an optical center. Color and shape filters select signs for local Qwen3-VL-4B recognition. The rules assume a particular sign layout.",
    ],
    [
      "定位与停车|Localization",
      "房间模式对比 Elevator-LIO 增量与轮速、IMU 预测。偏差过大时采用后者，定位丢帧时停车。真实楼层和建筑坐标不进入控制。|Room mode compares Elevator-LIO increments with wheel and IMU predictions. Large residuals favor the latter. Missing localization frames stop the robot. Control receives no floor or building coordinates.",
    ],
    [
      "场景范围|Scope",
      "两个模拟楼栋共用一条街。Go2-W 通过轮地接触乘梯，不能步行爬楼。南门读牌、图书馆前庭和跨层房间是独立场景。|The simulated street serves two buildings. Go2-W rides the elevator on wheels. South gate, library forecourt and room navigation are separate scenes.",
    ],
  ],
  go2: [
    [
      "侧推测试|Push test",
      "平地速度指令 0.8 m/s。第 3 秒起对机身施加 0.1 秒横向力。两次测试均独立于楼梯统计。|At 0.8 m/s on flat ground, a lateral force acts on the body for 0.1 s at t = 3 s. Both trials are separate from stair testing.",
    ],
    [
      "80 N",
      "3–5 秒峰值倾角 7.30°，5–6 秒峰值 6.62°。终点横向偏移 19.6 厘米。|Peak tilt was 7.30° at 3–5 s and 6.62° at 5–6 s. Final lateral offset was 19.6 cm.",
    ],
    [
      "140 N",
      "3–5 秒峰值倾角 7.49°，5–6 秒峰值 6.50°。终点横向偏移 37.6 厘米。|Peak tilt was 7.49° at 3–5 s and 6.50° at 5–6 s. Final lateral offset was 37.6 cm.",
    ],
  ],
  rlt: [
    [
      "01　π0.5",
      "使用冻结骨干采集 8 条成功轨迹，共 655 个控制步。场景与腕部 RGB 图像各为 256 × 256。|Eight successful demonstrations provide 655 steps. Scene and wrist cameras each supply 256 × 256 RGB frames.",
    ],
    [
      "02　RL Token",
      "142 次特征观测用于表征学习，通过重建误差训练读出向量。π0.5 的骨干参数始终保持冻结。|The readout learns from 142 feature observations through reconstruction loss. The π0.5 backbone stays frozen.",
    ],
    [
      "03　TD3",
      "首轮在线训练 600 个动作块，之后再训练 6,000 个。评估覆盖 30 个留出初始状态，每个状态两个噪声种子。|Online training starts with 600 action chunks and continues for another 6,000. Evaluation covers 30 held-out initial states with two noise seeds each.",
    ],
  ],
};
export function ExperimentNotes({ id, t }: Props) {
  return details[id] ? (
    <div className="techNotes">
      {details[id].map(([title, n]) => (
        <section key={title}>
          <b>{t(title)}</b>
          <p>{t(n)}</p>
        </section>
      ))}
    </div>
  ) : null;
}
