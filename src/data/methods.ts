export const flows: Record<string, string[][]> = {
  javis: [
    [
      "frames",
      "双尺度采样|Two frame sets",
      "8 + 16 frames",
      "只取问题截止时刻之前的画面。|Sample the video up to the query time.",
    ],
    [
      "net",
      "视觉语言推理|Visual reasoning",
      "Qwen3-VL-4B",
      "分别判断两组画面中完成了几次动作。|Estimate completed actions in each set.",
    ],
    [
      "merge",
      "时序裁决|Temporal head",
      "8f ⊕ 16f",
      "综合两组预测，处理动作只完成一半的情况。|Resolve the two estimates at partial movements.",
    ],
    [
      "steps",
      "累计计数|Running count",
      "V47 · REC",
      "在每个截止点比较预测次数与标注。|Compare each count to its time-aligned label.",
    ],
  ],
  cad: [
    [
      "sphere",
      "离线建库|Template bank",
      "7,128 / STEP",
      "按方向预渲染已知型号的深度模板。|Render depth templates across part orientations.",
    ],
    [
      "depth",
      "提取观测|Depth input",
      "Z (u, v)",
      "由标定后的模拟深度图分离工件区域。|Isolate a part in calibrated simulated depth.",
    ],
    [
      "match",
      "几何检索|Shape search",
      "min loss",
      "按深度匹配误差筛选型号和初始方向。|Rank models and orientations by depth error.",
    ],
    [
      "axis",
      "位姿细化|Pose refinement",
      "R ∈ SO(3) · t",
      "局部优化旋转和平移，独立检查角误差。|Refine the rigid transform and check angular error.",
    ],
  ],
  campus: [
    [
      "map",
      "定位目标|Locate goal",
      "POI → (x, y)",
      "把宿舍与食堂名称映射到校园预设路点。|Resolve dorm and canteen names to waypoints.",
    ],
    [
      "path",
      "全局规划|Global route",
      "A → B → A",
      "在校园模型上规划往返路径。|Plan outbound and return legs on the campus map.",
    ],
    [
      "detour",
      "局部避障|Local planning",
      "occupancy",
      "检查前方占用，遇到障碍更新局部路径。|Update the near-term path around occupied cells.",
    ],
    [
      "track",
      "执行与核对|Follow & check",
      "Go2 · SIM",
      "跟随路径检查到点情况，单独记录入口确认。|Check waypoint arrival separately from visual confirmation.",
    ],
  ],
  reconstruction: [
    ["frames", "采访选帧|Frame selection", "636 → 43", "筛选清晰且角度互补的画面。|Select sharp, complementary views."],
    ["volume", "前景分割|Masks", "SAM 2.1 Tiny", "保留头发与面部。|Keep the face and hair."],
    ["sphere", "相对位姿|Relative pose", "3DDFA V2 + PnP", "以共享脸形配准相机。|Register cameras to the shared face."],
    ["splat", "人像重建|Portrait", "78,194 GS", "优化高斯并导出 PLY。|Optimize Gaussians and export PLY."],
  ],
  go2: [
    [
      "waves",
      "状态历史|State history",
      "10 frames",
      "堆叠本体观测，保留最近的运动变化。|Stack recent proprioceptive observations.",
    ],
    [
      "net",
      "策略推理|Policy",
      "MoE-CTS 74k",
      "在 CPU 上运行预训练 ONNX 策略。|Run the pretrained ONNX policy on CPU.",
    ],
    [
      "bars",
      "关节控制|Joint control",
      "12 actions",
      "将动作传入带电机限幅的仿真模型。|Apply actions with simulated motor limits.",
    ],
    [
      "stairs",
      "接触验证|Stair test",
      "15.5 – 18 cm",
      "检查上下台阶时的侧移、倾角与末高度。|Check lateral drift, tilt and final height.",
    ],
  ],
  rlt: [
    [
      "frames",
      "双路输入|Dual views",
      "π0.5 · frozen",
      "冻结主策略，保留视觉特征和参考动作。|Keep visual features and actions from the frozen policy.",
    ],
    [
      "net",
      "读出向量|Readout",
      "8 demos",
      "用成功轨迹训练紧凑的特征读出。|Train a compact readout on successful trajectories.",
    ],
    [
      "merge",
      "动作修正|Action update",
      "token + state",
      "小策略结合向量、状态和参考动作。|Condition a small policy on tokens, state and reference.",
    ],
    [
      "waves",
      "闭环抓放|Pick & place",
      "20 Hz · LIBERO",
      "每五步重新规划，比较成功率和控制步数。|Replan every five steps and measure task length.",
    ],
  ],
  modular: [
    [
      "pair",
      "组合悬停|Hover",
      "t < 2 s",
      "两个模块共享一个刚体状态。|Treat both modules as one rigid body.",
    ],
    [
      "axis",
      "状态交接|Handoff",
      "t = 2 s",
      "从组合体位姿和速度初始化两个模块。|Transfer pose and velocity to the two controllers.",
    ],
    [
      "fork",
      "独立飞行|Separation",
      "2 targets",
      "让两个质心分别跟踪对角目标。|Track opposite targets with independent modules.",
    ],
    [
      "waves",
      "姿态检查|Attitude check",
      "roll · pitch",
      "检查分离前后姿态随时间的变化。|Inspect attitude changes through separation.",
    ],
  ],
  fint: [
    [
      "waves",
      "融合定位|Odometry",
      "LiDAR + IMU",
      "结合激光扫描和惯性数据估计运动。|Estimate motion from laser and inertial measurements.",
    ],
    [
      "tunnel",
      "通道提取|Corridor",
      "centerline",
      "沿隧道中心线建立轨迹搜索范围。|Constrain the search around the tunnel centerline.",
    ],
    [
      "path",
      "速度搜索|Speed search",
      "v (s)",
      "沿路径搜索满足运动约束的速度。|Find feasible speeds along the path.",
    ],
    [
      "curve",
      "样条平滑|Smooth path",
      "B-spline · ESDF",
      "拟合曲线并使用距离场检查墙面净空。|Fit a spline and check wall clearance.",
    ],
  ],
  "air-planner": [
    [
      "merge",
      "接口桥接|Bridge",
      "ROS 1 ↔ ROS 2",
      "连接规划节点与可视化工作区。|Link planners to the visualization workspace.",
    ],
    [
      "volume",
      "更新地图|Map update",
      "RACER",
      "将新的观测加入已探索区域。|Extend mapped space with incoming observations.",
    ],
    [
      "fork",
      "分配区域|Allocation",
      "multi-UAV",
      "将待探索区域分给不同飞行器。|Assign unexplored regions to individual agents.",
    ],
    [
      "track",
      "轨迹回放|Playback",
      "RViz",
      "对照各机轨迹和地图展开顺序。|Compare agent paths with map expansion.",
    ],
  ],
  robonaldo: [
    [
      "skeleton",
      "参考动作|Reference",
      "G1 · 29 DoF",
      "以踢球动作作为全身跟踪目标。|Use a kick as the whole-body tracking target.",
    ],
    [
      "waves",
      "动作跟踪|Imitation",
      "q (t)",
      "让仿真人形机器人跟踪参考姿态。|Track reference poses in simulation.",
    ],
    [
      "kick",
      "静止球|Static ball",
      "v = 0",
      "检查支撑脚稳定性和摆腿触球位置。|Check stance and contact on a stationary ball.",
    ],
    [
      "curve",
      "动态射门|Moving ball",
      "v ≠ 0",
      "观察来球时机、出脚和触球后的平衡。|Review kick timing and balance after contact.",
    ],
  ],
};
