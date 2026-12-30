import { roomTrials } from "./rooms";
import { reels } from "./reels";
export type Study = {
  id: string;
  name: string;
  area: string;
  subtitle: string;
  headline: string;
  story: string;
  evidence: string;
  metrics: string[][];
  media: string[][];
  links?: string[][];
};
export const studies: Study[] = [
  {
    id: "javis",
    name: "Javis",
    area: "Vision",
    subtitle: "端侧视频理解与长期记忆|On-device video understanding",
    headline:
      "比 Gemini 1.5 Pro 多命中 15 个计数点|15 more exact counts than Gemini 1.5 Pro",
    story:
      "挥杆到一半，应该算一次吗？我让 Qwen3-VL-4B 分别看 8 帧和 16 帧，再由时序计数头裁决。系统只累计当前时刻之前的动作。另一个实验把动作写进视觉记忆，让用户在近两小时后回查某一秒。|Does half a swing count? A temporal head resolves predictions from 8 and 16 frames of Qwen3-VL-4B input. Counts accumulate only up to the query time. A separate memory experiment retrieves an event nearly two hours later.",
    evidence:
      "OVO-Bench REC · Perception Test 子集。40 段视频、204 个检查点，按题号、截止时间和真值对齐公开输出。采样协议有差异。相对 Gemini 的命中率差为 +7.35 个百分点，按视频重抽样的 95% 区间为 −2.84 至 +17.56。|OVO-Bench REC, Perception Test subset. Public predictions matched on question, cutoff and ground truth across 40 videos and 204 checks. Sampling differs. The +7.35 pp gap to Gemini has a video-bootstrap 95% interval of −2.84 to +17.56 pp.",
    metrics: [
      ["Javis V47", "88 / 204", "MAE 1.29"],
      ["Qwen2-VL-72B", "83 / 204", "MAE 1.41"],
      ["Gemini 1.5 Pro", "73 / 204", "MAE 1.50"],
      ["InternVL2", "63 / 204", "MAE 1.63"],
    ],
    media: [
      ["/reels/swing.mp4", "V26 · 挥杆检测 · 命中与漏报|V26 · Swing detection"],
      ["/reels/javis.mp4", "115 分钟后回查|Recall after 115 minutes"],
      ["decisions.png", "动作决策|Action selection"],
      ["research.png", "实验概览|Experiment overview"],
    ],
    links: [
      ["OVO-Bench", "https://github.com/JoeLeelyf/OVO-Bench/tree/main/results"],
      [
        "SVI-Bench",
        "https://github.com/YidanHAI/SVI-Bench/blob/3944bd546ee28b767b317c207f3539826ee8168e/README.md#leaderboard",
      ],
    ],
  },
  {
    id: "cad",
    name: "STEP Pose",
    area: "Manipulation",
    subtitle: "不同姿态下的工件识别|Part recognition across orientations",
    headline:
      "把零件翻过来，还能认出它吗？|Can a part be identified upside down?",
    story:
      "给定工件的 STEP 模型和标定后的深度图，检索预先生成的几何模板，再细化位置与旋转。新工件不需要重新训练分类器。重点考察侧放、倒置和随机旋转，尤其是外形对称的零件。|Match a known STEP model to calibrated depth using precomputed geometric templates, then refine translation and rotation. New parts need no classifier retraining. Tests include side, inverted and randomized poses, particularly on symmetric parts.",
    evidence:
      "以下为仿真回归记录，使用无噪声深度和已调试的阈值。12 种型号各有 3 个固定姿态和 8 个随机姿态。方向误差没有扣除对称性，型号正确的单件中有 10 例角误差超过 170°。|Simulation regression with noise-free depth and tuned thresholds. Each of 12 models has three fixed and eight random poses. Raw rotation includes symmetry. Ten correctly identified single parts had orientation errors above 170°.",
    metrics: [
      ["单件型号正确|Single part identified", "131 / 132", "99.2%"],
      ["单件方向达标|Single part ≤10°", "117 / 132", "≤ 10°"],
      ["多件型号正确|Multi-part identified", "48 / 48", "100%"],
      ["多件方向达标|Multi-part ≤10°", "38 / 48", "≤ 10°"],
      ["移除目标后拒识|Absent target rejected", "12 / 12", "100%"],
    ],
    media: [],
  },
  {
    id: "campus",
    name: "Campus Navigation",
    area: "Navigation",
    subtitle:
      "中大深圳校区 · Javis 与 Go2-W 跨楼层导航|SYSU Shenzhen · Javis and Go2-W multi-floor navigation",
    headline:
      "从校园导览牌到二楼 203，何时该出梯？|From the campus directory to Room 203, when should the robot exit?",
    story:
      "起点后置相机拍下校园总图，Javis 从索引中找到 01 号东教学楼 1 栋。前方路牌给出通道方向，两次读数一致后才允许出发。机器人沿路重读楼名，用两侧测距修正偏移。轿厢逐层停靠，系统从门牌首位判断楼层，近距离再读一次完整房号，进入过道后停车。|At the origin, Javis reads Teaching Building 1 as entry 01 on the rear camera’s campus directory. Two consistent readings of the front sign establish the branch. Building signs and side ranges guide the approach. At each lift stop, room prefixes identify the floor. A close check of the full number precedes entry and stopping in the aisle.",
    evidence:
      "相机拍到的是全校导览图。可通行的跨层场景只建了两栋楼及其连接道路。定位融合 Elevator-LIO、轮速和 IMU。跟拍与误差统计单独读取仿真状态，控制进程收不到真值。|The directory covers campus. The traversable multi-floor scene models two buildings and their connecting street. Localization fuses Elevator-LIO, wheels and IMU. Only post-run evaluation and chase footage access simulator state.",
    metrics: [
      ["水平里程|Horizontal path", "99.85 m", "203"],
      ["终点平面误差|Goal error", "61.4 cm", "主动停车|Stop"],
      ["高度误差|Vertical error", "3 mm", "乘梯 1 层|1 floor"],
      ["平面轨迹误差|Planar ATE", "62.46 cm", "融合|Fused"],
      ["1 秒相对误差|1 s RPE", "1.49 cm", "融合|Fused"],
      ["定位帧|LIO frames", "1640 / 1656", "0 碰撞|0 impacts"],
    ],
    media: [
      ["agent-drive.jpg", "Go2 跟随视角|Go2 chase view"],
      ["goal-rooms.mp4", "目标搜索|Goal search"],
      ["campus-flyover.webm", "校园航拍视角|Campus flyover"],
      ["poi-navigation.jpg", "兴趣点导航|POI routing"],
      ["shop-search.jpg", "店铺检索|Shop lookup"],
      ["observations.jpg", "沿途全景|Panorama sequence"],
      [
        "/media/scan_planner_dynamic.gif",
        "相关实验 · SCAN 动态避障|Related · SCAN dynamic obstacles",
      ],
      [
        "/media/scan_planner_terrain.gif",
        "相关实验 · 非结构地形|Related · rough ground",
      ],
    ],
    links: [
      [
        "SYSU Shenzhen After Rain · LightbringerLucas-ultra",
        "https://github.com/LightbringerLucas-ultra/SYSU-Shenzhen-After-Rain",
      ],
    ],
  },
  {
    id: "reconstruction",
    name: "3D Reconstruction",
    area: "Vision",
    subtitle: "胡歌人像重建、室内语义地图与物体高斯模型|Hu Ge portrait, semantic rooms and object splats",
    headline:
      "如何从采访中的转头动作重建静态人像？|How do head turns reveal a static portrait?",
    story:
      "采访里，头部在转，嘴唇和眼睛也在动。把每一帧都当成同一个刚体，会让嘴角和眼睑在不同视角下错位。我先筛掉模糊和表情变化过大的画面，再以稳定帧拟合共享脸形，把转头换算为相机相对头部的运动。|The head turns during the interview, but the eyes and lips move independently. Treating every frame as the same rigid object misaligns eyelids and lips. I filtered blur and extreme expressions, fitted a shared face to stable frames and represented head turns as relative camera poses.",
    evidence:
      "人像实验 · RTX 4070 SUPER 12 GB，训练约 109 秒，不含预处理。五官对齐误差中位数约 0.67 像素，不是三维几何误差。视角覆盖约 −70° 至 +45°，后脑没有实拍覆盖，眼口和颈部仍有轻微重影。|Portrait experiment · about 109 seconds of training on an RTX 4070 SUPER 12 GB, excluding preprocessing. Median landmark alignment error is 0.67 pixels, not a 3D geometry error. Yaw spans roughly −70° to +45°. The back of the head is unobserved; eyes, lips and neck show some ghosting.",
    metrics: [
      ["训练视图|Training views", "43 / 636", "448² RGBA"],
      ["初始点|Initial points", "48,393", "COLMAP TXT"],
      ["输出高斯|Output splats", "78,194", "12,000 steps"],
    ],
    media: [
      ["hu-ge.jpg", "胡歌 · 同一模型的三个视角|Hu Ge · three views of one model"],
      ["portrait/preview.html", "胡歌 · 拖动查看 3D 人像（18 MB）|Hu Ge · interactive portrait (18 MB)"],
      ["portrait/process.html", "胡歌 · 选帧、遮罩与训练检查点|Hu Ge · frames, masks and checkpoints"],
      ["/media/truck.ksplat", "交互模型 · 卡车|Interactive truck"],
      ["berry.html", "树莓 · 交互模型（49 MB）|Raspberry · interactive model (49 MB)"],
    ],
    links: [
      ["胡歌采访 · revive-zzl|Interview · revive-zzl", "https://www.bilibili.com/video/BV1xt4y1V7zP/"],
      ["3DDFA V2", "https://github.com/cleardusk/3DDFA_V2"],
      ["Dany Bittel · CC BY 4.0", "https://danybittel.ch/"],
      ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
    ],
  },
  {
    id: "go2",
    name: "Go2 Motion",
    area: "Control",
    subtitle: "四足步态、楼梯与动态避障|Stairs and dynamic avoidance",
    headline:
      "走上五级台阶，越过平台再下楼|Five steps up, a landing and five steps down",
    story:
      "将预训练 MoE-CTS 74k 策略部署到 CPU。每次输入 10 帧本体状态，ONNX 输出 12 个关节动作，MuJoCo 计算接触和电机限幅。另用 ABS 测试动态避障，并保留 NP3O 的两组运动回放。|Deploy pretrained MoE-CTS 74k on CPU. Ten frames of state feed 12 joint actions through ONNX. MuJoCo models contacts and motor limits. Separate clips show ABS avoidance and two NP3O checkpoints.",
    evidence:
      "30 个仿真工况使用同一份预训练权重。三种速度指令 × 三个起点 × 三档台阶，加三次平地。达标要求越过末级、侧移小于 0.8 m、倾角小于 60°、末高度低于 0.45 m。五障碍 ABS 历史案例中，170 帧有 15 帧触发恢复。|30 simulation reruns across three speeds, starts and stair heights plus three flat trials. A pass requires clearing the stairs, lateral drift below 0.8 m, tilt below 60° and final height below 0.45 m. A separate five-obstacle ABS run used recovery on 15 of 170 frames.",
    metrics: [
      ["平地|Flat", "3 / 3", "CPU"],
      ["15.5 cm", "9 / 9", "MuJoCo"],
      ["17 cm", "9 / 9", "MuJoCo"],
      ["18 cm", "9 / 9", "MuJoCo"],
    ],
    media: [
      ["stairs.mp4", "17 cm · 0.8 m/s"],
      ["abs.gif", "ABS · 五障碍慢放|ABS · five obstacles"],
      ["/media/np3o_mymodel_1600iter.mp4", "NP3O · 1,600"],
      ["/media/np3o_author_10000iter.mp4", "NP3O · 10,000"],
    ],
  },
  {
    id: "rlt",
    name: "RL Token",
    area: "Manipulation",
    subtitle:
      "冻结 π0.5 的视觉特征读出与动作修正|Feature readout and action refinement on frozen π0.5",
    headline:
      "同样完成抓放，平均少走 3.8 个控制步|3.8 fewer control steps per successful transfer",
    story:
      "两路相机产生 512 × 2048 的视觉特征。读出网络将每个特征投影到 256 维，加入可学习向量，用两层八头 Transformer 编码。经过 2,000 次重建训练后，读出网络输出一个 2,048 维向量。在线阶段冻结读出网络与 π0.5，只更新 Actor 和双 Critic。Actor 结合 8 维本体状态和参考动作，输出 5 × 7 的控制块。|Two cameras produce a 512 × 2048 array of visual features. An external projection reduces their width to 256, adds a learnable readout and feeds a two-layer, eight-head Transformer. After 2,000 reconstruction updates it returns one 2,048-dimensional token. Online training freezes the readout and π0.5 and updates only the actor and twin critics. The actor integrates eight state variables and reference actions to generate a 5 × 7 action block.",
    evidence:
      "逐条复核 LIBERO 同一任务的 180 次评估，每组 60 次均成功。第一版平均控制步数减少 4.6%，继续训练后反而多了 1.77 步。20 Hz 控制，每 5 步重规划。|Recounted 180 evaluations of one LIBERO task. All three groups succeeded on 60/60. The first policy cut mean steps by 4.6%. Additional training added 1.77 steps. Control runs at 20 Hz with replanning every five steps.",
    metrics: [
      ["π0.5", "82.88", "60 / 60"],
      ["π0.5 + RL Token", "79.08", "60 / 60"],
      ["继续训练|Further training", "80.85", "60 / 60"],
    ],
    media: [
      ["previous-rlt.mp4", "π0.5 + RL Token · Ep. 20"],
      ["baseline.mp4", "π0.5 · Episode 20"],
      [
        "continued-rlt.mp4",
        "继续训练 · 第 20 回合|Further training · Episode 20",
      ],
    ],
    links: [["RL Token · π0.5 adaptation", "https://arxiv.org/abs/2604.23073"]],
  },
  {
    id: "modular",
    name: "Modular Flight",
    area: "Flight",
    subtitle: "模块化无人机 · 组合与分离|Reconfigurable quadrotors",
    headline:
      "从一个刚体切换为两架独立飞行器|One rigid body becomes two aircraft",
    story:
      "复现全驱动模块无人机论文的动力学实验。两块模块共同悬停，在第 2 秒把组合体的位姿和速度传给各自的控制器，再向两个对角目标运动。拖动时间轴，可以查看两个质心在水平面上的位置。|A dynamics reproduction of Rapid In-Air Reconfiguration of Modular Quadrotors with Full Actuation Control. Two joined modules hover until 2 s, inherit the combined motion and fly to opposite targets. Scrub the horizontal center trajectories below.",
    evidence:
      "本次离线仿真复跑。组合飞行结束时横滚 0.08°、俯仰 −0.07°。分离试验单独运行 8 秒。单模块脚本修正转速数组维度后复跑，最大横滚和俯仰均为 0.10°。照片展示硬件外观，数值来自仿真。|Offline dynamics rerun. The combined flight ended at 0.08° roll and −0.07° pitch. Separation was a separate 8 s run. After correcting the single-module speed array shape, peak roll and pitch were 0.10° each. The photo shows hardware only.",
    metrics: [
      ["模块 A 末位置|Module A final XY", "0.497, 0.498", "m"],
      ["模块 B 末位置|Module B final XY", "−0.497, −0.498", "m"],
      ["分离后末高度|Final altitude", "1.500 m", "A + B"],
    ],
    media: [
      ["flight.json", "双机分离 · 轨迹回放|Separation replay"],
      ["/media/omni_control.jpg", "模块拼接实物|Joined modules"],
    ],
  },
  {
    id: "fint",
    name: "Tunnel Searcher",
    area: "Flight",
    subtitle: "无 GPS 隧道探索|GPS-denied tunnel exploration",
    headline: "在狭窄通道里规划飞行轨迹|Planning flight in a confined passage",
    story:
      "沿隧道中心线搜索可行速度，再用 B 样条把离散路径平滑成可执行轨迹。激光与惯性测量用于估计运动，距离场用于检查机体和墙壁的间隙。|Search for feasible speeds along the tunnel centerline, then smooth the path with B-splines. LiDAR and inertial measurements estimate motion. A distance field measures wall clearance.",
    evidence:
      "现场视频记录排水渠与隧道入口。方法参考 FINT。论文的 0.5 m 通道纪录未计入我的现场结果。|The field footage shows a drainage channel and tunnel entrance. The 0.5 m passage reported by FINT belongs to the original paper.",
    metrics: [
      ["外场记录|Field clip", "40.8 s", "视频|Video"],
      ["路径表示|Path", "B-spline", "EDF"],
    ],
    media: [
      ["/media/fint_detail.jpg", "隧道入口|Tunnel entrance"],
      ["/media/fint_video.mp4", "现场试验|Field footage"],
      ["/media/fint_poster.jpg", "试验记录|Experiment still"],
    ],
    links: [["FINT · Wang et al.", "https://arxiv.org/abs/2505.19657"]],
  },
  {
    id: "air-planner",
    name: "AIR-Planner",
    area: "Flight",
    subtitle: "多机协同探索与航迹规划|Multi-UAV exploration",
    headline:
      "多架无人机怎样分配未知区域？|How should a fleet divide unexplored space?",
    story:
      "用 ROS 1 和 ROS 2 桥接旧版规划工具与可视化工作区。RACER 分支在 RViz 里展示地图扩张和多机轨迹。另一个分支将多智能体策略与模型预测控制结合。|A ROS 1 to ROS 2 bridge connects planning tools and visualization. The RACER replay shows map growth and fleet trajectories in RViz. A separate branch pairs multi-agent policies with model predictive control.",
    evidence:
      "保留原始录屏中探索地图逐渐展开的片段，另附室内实拍。两段记录对应不同环境，未据此推算覆盖率。|The simulation excerpt follows the map as it expands. Indoor footage is a separate recording. These clips do not establish coverage rates.",
    metrics: [
      ["协同探索|Exploration", "RACER", "RViz"],
      ["室内记录|Indoor clip", "79.5 s", "视频|Video"],
    ],
    media: [
      ["racer.mp4", "RACER · RViz 轨迹|RACER · RViz paths"],
      ["/media/air_planner.mp4", "室内飞行记录|Indoor flight"],
    ],
  },
  {
    id: "robonaldo",
    name: "RoboNaldo",
    area: "Control",
    subtitle: "人形机器人全身射门|Humanoid soccer control",
    headline: "从动作模仿到动态射门|From imitation to a moving ball",
    story:
      "复现 OpenDriveLab 的人形足球方案，先跟踪参考踢球动作，再加入静止球和移动球。回放中可以观察支撑脚、躯干和摆腿如何协同，比较出脚前后的平衡。|Reproducing OpenDriveLab’s humanoid soccer pipeline. Start with reference motion tracking, then introduce stationary and moving balls. Follow the support foot, torso and swing leg through impact.",
    evidence:
      "Unitree G1 仿真回放与操作界面。这里只展示控制过程，未将示范片段换算为射门成功率。|Unitree G1 simulation and control interface. These demonstrations illustrate motion, not an aggregate scoring rate.",
    metrics: [
      ["关节自由度|Joint DOF", "29", "G1"],
      ["课程阶段|Stages", "3", "RL"],
      ["回放|Replay", "56.5 s", "仿真|Simulation"],
    ],
    media: [
      ["robonaldo_sim.mp4", "全身射门|Full-body kick"],
      ["robonaldo_interface_v2.mp4", "交互界面|Control interface"],
    ],
    links: [
      ["OpenDriveLab · RoboNaldo", "https://opendrivelab.com/RoboNaldo/"],
    ],
  },
];
for (const study of studies) {
  const clips = reels[study.id] ?? [];
  if (study.id === "javis") study.media.splice(2, 0, ...clips);
  else if (study.id === "reconstruction") study.media.splice(3, 0, ...clips);
  else if (["cad", "campus"].includes(study.id)) study.media.unshift(...clips);
  else study.media.push(...clips);
}

const recordings: Record<string, string[][]> = {
  campus: [
    [
      "/research/classroom.mp4",
      "203 全程 · 乘梯进房|Room 203 · full elevator run",
    ],
    [
      "/research/campus-live.jpg",
      "19:57 运行 · 读取方向|19:57 run · directory",
    ],
    [
      "/research/campus-final.jpg",
      "19:57 运行 · 确认 203|19:57 run · room 203",
    ],
    ["/research/campus-goals.jpg", "目的地选择|Goal selection"],
    ["/research/campus-mast.jpg", "杆顶相机 · 四向视野|Mast · four views"],
  ],
  rlt: [
    ["/research/previous-rlt21.mp4", "π0.5 + RL Token · Ep. 21"],
    ["/research/baseline21.mp4", "π0.5 · Ep. 21"],
    ["/research/continued-rlt21.mp4", "π0.5 + RL Token · continued · Ep. 21"],
    ["/research/previous-rlt22.mp4", "π0.5 + RL Token · Ep. 22"],
    ["/research/baseline22.mp4", "π0.5 · Ep. 22"],
    ["/research/continued-rlt22.mp4", "π0.5 + RL Token · continued · Ep. 22"],
    ["/research/libero0.mp4", "π0.5 · 汤罐和酱料入篮|π0.5 · Soup and sauce"],
    ["/research/libero1.mp4", "π0.5 · 奶酪和黄油入篮|π0.5 · Cheese and butter"],
    ["/research/libero2.mp4", "π0.5 · 开灶放壶|π0.5 · Turn on stove"],
    ["/research/libero3.mp4", "π0.5 · 黑碗入柜关抽屉|π0.5 · Bowl into drawer"],
    ["/research/libero4.mp4", "π0.5 · 双杯分盘|π0.5 · Sort two mugs"],
    ["/research/libero5.mp4", "π0.5 · 书本入架|π0.5 · Store book"],
    ["/research/libero6.mp4", "π0.5 · 放杯与布丁|π0.5 · Mug and pudding"],
    ["/research/libero7.mp4", "π0.5 · 汤罐和奶酪入篮|π0.5 · Soup and cheese"],
    ["/research/libero8.mp4", "π0.5 · 双壶上灶|π0.5 · Two moka pots"],
    ["/research/libero9.mp4", "π0.5 · 放杯关微波炉|π0.5 · Load microwave"],
  ],
  go2: [
    ["/research/motion0.mp4", "平地 · 0.5 m/s|Flat · 0.5 m/s"],
    ["/research/motion1.mp4", "平地 · 1.0 m/s|Flat · 1.0 m/s"],
    ["/research/motion2.mp4", "15.5 cm · 0.5 m/s"],
    ["/research/motion3.mp4", "15.5 cm · 1.0 m/s"],
    ["/research/motion4.mp4", "17 cm · 1.0 m/s"],
    ["/research/motion5.mp4", "18 cm · 0.5 m/s"],
    ["/research/motion6.mp4", "18 cm · 1.0 m/s"],
    ["/research/motion7.mp4", "80 N 侧推 · 0.1 s|80 N push · 0.1 s"],
    ["/research/motion8.mp4", "140 N 侧推 · 0.1 s|140 N push · 0.1 s"],
  ],
};
for (const study of studies) {
  const clips = recordings[study.id];
  if (!clips) continue;
  if (study.id === "rlt") study.media.splice(3, 0, ...clips);
  else if (study.id === "go2") study.media.splice(1, 0, ...clips);
  else study.media.unshift(...clips);
}

const navigation = studies.find((s) => s.id === "campus")!;
navigation.media.splice(
  1,
  0,
  ...roomTrials.map((r) => [
    "/research/sensors" + r.room + ".mp4",
    r.room + " · 四向相机 4×|" + r.room + " · sensors 4×",
  ]),
);

navigation.media.unshift(
  [
    "/research/walk203.mp4",
    "从校园导览牌到 203 · 原速全程|Directory to Room 203 · real time",
  ],
  ["/research/walk25.mp4", "同次运行 · 25 倍速|Same trial · 25×"],
  [
    "/research/origin203.mp4",
    "前版百米路线 · 203 · 8×|Earlier 100 m route · 203 · 8×",
  ],
);
