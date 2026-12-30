"use client";
import { useEffect, useRef, useState } from "react";
import {
  Orbit,
  AudioLines,
  Scan,
  Route,
  Box,
  PawPrint,
  BrainCircuit,
  Drone,
  Aperture,
  Navigation,
  Goal,
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Mail,
  Maximize2,
  X,
  Menu,
  Copy,
  Check,
  ChevronDown,
  Sun,
  Play,
} from "lucide-react";
import { studies, type Study } from "@/data/studies";
import { LocaleProvider, useLocale } from "@/lib/locale";
import { SplatViewer } from "@/components/SplatViewer";
import { Campus } from "@/components/Campus";
import { PoseResults } from "@/components/PoseResults";
import { FlightReplay } from "@/components/FlightReplay";
import { Footer } from "@/components/Footer";
import { Method, ExperimentNotes } from "@/components/Method";
import { roomTrials } from "@/data/rooms";
import { abstracts } from "@/data/papers";
import { JavisResults } from "@/components/JavisResults";
import "./studio.css";
const notes: Record<string, string> = {
  javis:
    "10 段 V24 记忆回放取自 UCF101。每段展示三个窗口，青色标出保留帧，每个窗口结束时显示当时的预测与计算耗时。下方计数评测使用 V47。|Ten V24 memory replays from UCF101. Each shows three windows. Teal marks retained frames, followed by logged predictions and compute times. Counting results below use V47.",
  cad: "左侧是模拟相机视图，右侧按已记录的位姿从斜上方重新渲染。匹配使用标定深度。橙色表示型号错误、未匹配或方向误差超过 10°。|Left, simulated camera view. Right, an oblique rendering of the logged pose. Matching uses calibrated depth. Orange marks a mismatch, rejection or rotation error above 10°.",
  campus:
    "原速与 25× 使用同一条完整传感器记录，决策栏与视频同步。本次录像早于铜像广场导览牌改造。顶部为四向相机拼接，左下跟拍由仿真状态离线渲染，右下显示相机读到的导览图和事后统计。8× 为改造前的百米路线。旧版短程实验和 569.38 米校园插值动画另列。|The 1× and 25× replays share one log with synchronized decisions. This run predates the new plaza directory. Four cameras form the panorama. The chase camera and distance plot use simulator states only for playback. The map is a camera observation. The 8× trial predates the new cabin. Earlier short runs and the 569.38 m interpolated animation are separate.",
  reconstruction:
    "人像来自 revive-zzl 上传的公开采访。第 2 项可拖动旋转，第 3 项可滑动对照抠图前后。后面的室内建图、Entity3R 官方示例和单物体重建是独立实验。|The portrait uses a public interview uploaded by revive-zzl. Rotate the model in item 2 and inspect the mask slider in item 3. Room mapping, the official Entity3R example and object splats are separate studies.",
  go2: "楼梯、避障与策略对照均为仿真，照片单独展示实机。|Stairs, avoidance and policy comparisons run in simulation. Photos show the physical platform.",
  rlt: "前九段为第 20–22 回合的三策略对照。接下来十段来自 π0.5 独立运行的 LIBERO-10，每个任务一次。最后六段是独立的机械臂实拍，未计入 RL Token 评测。|The first nine clips compare three policies across episodes 20–22. The next ten show standalone π0.5 on LIBERO-10, one trial per task. The six hardware clips are independent of RL Token evaluation.",
  robonaldo:
    "阵列和环形片段展示独立的多机器人仿真。射门实验见前两段。|The first two clips show the kick experiment. Grid and circle clips are separate multi-robot simulations.",
};

const icons = [
  AudioLines,
  Scan,
  Route,
  Box,
  PawPrint,
  BrainCircuit,
  Drone,
  Aperture,
  Navigation,
  Goal,
];
const tones = [
  "#ff7137",
  "#2975d4",
  "#1e9c78",
  "#b74560",
  "#4a6781",
  "#8461cb",
  "#09959c",
  "#d19837",
  "#527de0",
  "#368c62",
];
const results = [
  "204 个计数检查点|204 counting checkpoints",
  "12 种工件 · 132 个单件姿态|12 parts · 132 single poses",
  "四向感知 · 乘梯导航|Panoramic sensing · elevator navigation",
  "90 视角 · 可旋转模型|90 views · interactive 3D",
  "30 / 30 仿真达标|30 / 30 simulation passes",
  "π0.5 · 180 次抓放评估|π0.5 · 180 trials",
  "双机分离 · 可拖动回放|Two modules · interactive",
  "排水渠现场记录|Field footage",
  "多机地图探索|Fleet exploration",
  "29 自由度人形机器人|29-DOF humanoid",
];
const contributions: [string, string, string, string, string][] = [
  [
    "Streaming perception",
    "面向连续视频理解的层级化时序决策架构|Hierarchical temporal decision architecture for streaming video understanding",
    "将 Qwen3-VL-4B 视觉表征与独立的 390 万参数三动作决策头协同，联合处理回答、等待与主动提醒的时机选择。|Couple Qwen3-VL-4B visual representations with a separate 3.9M-parameter, three-action policy for answer, wait and proactive-alert timing.",
    "OVO-Bench REC · 40 段视频 · 204 个检查点|OVO-Bench REC · 40 videos · 204 checkpoints",
    "javis",
  ],
  [
    "Temporal memory",
    "长时视觉记忆的事件级索引与定点回溯|Event-level indexing and temporal retrieval in long-horizon visual memory",
    "围绕连续视频构建可查询的事件记忆，使系统能够依据用户给定的时间位置回溯场景变化与动作状态。|Index events in a continuous video stream so the system can retrieve scene changes and action states at a user-specified time.",
    "演示回查间隔 · 115 分钟|Demonstrated retrieval interval · 115 minutes",
    "javis",
  ],
  [
    "Geometric pose estimation",
    "基于几何模板检索的零样本 CAD 六自由度位姿估计|Zero-shot six-degree-of-freedom CAD pose estimation via geometric template retrieval",
    "由 STEP 几何模型生成可检索模板，在标定深度观测上完成工件类别识别与平移、旋转估计，无需针对新工件重新训练分类器。|Retrieve templates generated from STEP geometry to estimate part identity, translation and rotation from calibrated depth, without retraining for new parts.",
    "仿真 · 单件姿态识别 131 / 132|Simulation · single-part pose identification 131 / 132",
    "cad",
  ],
  [
    "Embodied navigation",
    "面向跨楼层场景的视觉语义导航与多传感器定位|Visual-semantic navigation and multisensor localization across floors",
    "融合视觉路标、激光惯性里程计、轮速与 IMU，并将电梯乘坐纳入闭环导航流程，完成楼宇间长程目标到达。|Fuse visual landmarks, lidar-inertial odometry, wheel odometry and IMU, with elevator use integrated into closed-loop navigation.",
    "仿真路线 · 99.85 m · 0 次碰撞|Simulated route · 99.85 m · 0 collisions",
    "campus",
  ],
  [
    "Vision-language-action learning",
    "冻结视觉基础模型上的动作块强化学习适配|Action-chunk reinforcement-learning adaptation on frozen visual foundation features",
    "在冻结 π0.5 视觉特征与策略表征的条件下训练动作策略，以紧凑读出 token 融合观测和参考动作，形成分块控制输出。|Train an action policy over frozen π0.5 visual features, using a compact readout token to fuse observations and reference actions into action chunks.",
    "LIBERO 单任务 · 成功率 60 / 60 · 平均控制步数减少 4.6%|Single LIBERO task · 60 / 60 successes · 4.6% fewer mean control steps",
    "rlt",
  ],
];
const labels = [
  "Javis",
  "CAD",
  "Campus",
  "3D",
  "Go2",
  "RL Token",
  "Flight",
  "Tunnel",
  "AIR",
  "G1",
];
const aliases: Record<string, string> = {
  apexnav: "campus",
  np3o: "go2",
  "gaussian-splatting": "reconstruction",
  "omni-control": "modular",
  dabai: "cad",
  "scan-planner": "campus",
};
const email = "stevensun@163.com";
const fmt = (n: number) => String(n).padStart(2, "0");
const resolve = (name: string) =>
  name.startsWith("/") ? name : "/lab/" + name;
const thumb = (name: string) =>
  "/lab/thumb/" +
  (name === "flight.json"
    ? "omni_control.jpg"
    : name === "berry.html"
      ? "object.jpg"
      : name.endsWith("ksplat")
        ? "gs_steps.jpg"
        : name.split("/").pop()) +
  ".jpg";
function useText() {
  const { locale } = useLocale();
  return (s: string) =>
    s.split("|")[locale === "zh" ? 0 : 1] || s.split("|")[0];
}
function Clock() {
  const [time, write] = useState("");
  useEffect(() => {
    const update = () =>
      write(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Shanghai",
        }),
      );
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <Sun size={15} /> GMT+8 · {time}
    </span>
  );
}
function Mark({ i }: { i: number }) {
  const Icon = icons[i];
  return (
    <span className="appicon" style={{ backgroundColor: tones[i] }}>
      <Icon strokeWidth={1.7} />
    </span>
  );
}
function NavBar({ top }: { top: boolean }) {
  const { locale, setLocale } = useLocale(),
    t = useText();
  const [open, menu] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") menu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header
      className={"toolbar " + (top ? "clear" : "")}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) menu(false);
      }}
    >
      <a href="#home" className="brand">
        <Orbit size={23} /> Steven Sun
      </a>
      <nav>
        <a href="#contributions">{t("创新贡献|Contributions")}</a>
        <a href="#work">{t("项目|Projects")}</a>
        <a href="#contact">{t("联系|Contact")}</a>
      </nav>
      <div className="right">
        <Clock />
        <button onClick={() => setLocale(locale === "en" ? "zh" : "en")}>
          {locale === "en" ? "中文" : "EN"}
        </button>
        <button
          aria-expanded={open}
          aria-label={t("项目菜单|Project menu")}
          onClick={() => menu(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && (
        <>
          <button
            className="backdrop"
            aria-label="Close"
            onClick={() => menu(false)}
          />
          <div className="pop">
            {studies.map((p, i) => (
              <a key={p.id} href={"#" + p.id}>
                <Mark i={i} />
                {p.name}
              </a>
            ))}
            <a href="#contributions">
              <BrainCircuit />
              {t("核心创新贡献|Research contributions")}
            </a>
            <a href="#contact">
              <Mail />
              {t("联系|Contact")}
            </a>
          </div>
        </>
      )}
    </header>
  );
}
function Home() {
  const t = useText();
  const [hover, show] = useState<number | null>(null);
  const item = hover === null ? null : studies[hover];
  return (
    <section id="home" className="desk">
      <div className="intro">
        <div className="kicker">
          <i /> ROBOTICS & EMBODIED AI
        </div>
        <h1>
          Steven
          <br /> Sun<span>.</span>
        </h1>
        <p>
          {t(
            "研究机器人如何看懂环境、规划路线，\n再把动作落到每一个关节。|I build systems that turn visual observations into routes, grasps and motion.",
          )}
        </p>
        <div className="ctas">
          <a className="go" href="#work">
            {t("探索项目|Explore work")} <ArrowDown size={17} />
          </a>
          <a className="ghost" href="#contact">
            <Mail size={17} />
            {t("联系我|Contact")}
          </a>
        </div>
      </div>
      <div className="dockbox">
        {item && hover !== null && (
          <div className="peek" aria-hidden="true">
            {item.media.length > 0 && (
              <img alt="" src={thumb(item.media[0][0])} />
            )}
            <div>
              <strong>{item.name}</strong>
              <p>{t(results[hover])}</p>
            </div>
            <ArrowUpRight size={20} />
          </div>
        )}
        <a href="#work" className="docklabel">
          <ChevronDown size={15} />
          {t("下滑浏览，或选择一个项目|Scroll or open a project")}
        </a>
        <nav className="dock" aria-label="Projects">
          {studies.map((p, i) => (
            <a
              key={p.id}
              href={"#" + p.id}
              aria-label={p.name}
              onMouseEnter={() => show(i)}
              onMouseLeave={() => show(null)}
              onFocus={() => show(i)}
              onBlur={() => show(null)}
            >
              <Mark i={i} />
              <small>{labels[i]}</small>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
function Contributions() {
  const t = useText();
  return (
    <section className="contributions wrap" id="contributions">
      <div className="contribHead">
        <div>
          <div className="eyebrow">RESEARCH CONTRIBUTIONS / 2026</div>
          <h2>{t("核心学术贡献|Selected research contributions")}</h2>
        </div>
        <strong className="contribCount">
          05<span> / CONTRIBUTIONS</span>
        </strong>
      </div>
      <div className="contribGrid">
        {contributions.map(([area, title, description, evidence, id], i) => (
          <a className="contribCard" href={"#" + id} key={i}>
            <div className="contribMeta">
              <span>{fmt(i + 1)}</span>
              <span>{area}</span>
              <ArrowUpRight size={18} />
            </div>
            <h3>{t(title)}</h3>
            <p>{t(description)}</p>
            <div className="contribEvidence">{t(evidence)}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
function Index({
  filter,
  choose,
}: {
  filter: string;
  choose: (a: string) => void;
}) {
  const t = useText();
  return (
    <section className="index wrap" id="work">
      <div className="eyebrow">RESEARCH INDEX / 2026</div>
      <div className="split">
        <h2>
          {t("研究项目|Selected work")}
          <sup>{studies.length}</sup>
        </h2>
        <div className="filters">
          {Object.entries({
            All: "全部",
            Vision: "视觉",
            Navigation: "导航",
            Manipulation: "操作",
            Control: "运控",
            Flight: "飞行",
          }).map(([k, v]) => (
            <button
              key={k}
              aria-pressed={filter === k}
              onClick={() => choose(k)}
            >
              {t(v + "|" + k)}
            </button>
          ))}
        </div>
      </div>
      <div className="cards">
        {studies.map((p, i) =>
          filter === "All" || p.area === filter ? (
            <a className="study" key={p.id} href={"#" + p.id}>
              <div className="cover">
                {p.media.length ? (
                  <img
                    loading="lazy"
                    src={thumb(p.media[0][0])}
                    alt={t(p.subtitle)}
                  />
                ) : (
                  <div className="poseCover">
                    <strong>
                      131<em> / 132</em>
                    </strong>
                    <div>
                      {t(
                        "单件仿真 · 型号识别正确|Single parts identified in simulation",
                      )}
                    </div>
                  </div>
                )}
                <b>
                  <ArrowUpRight />
                </b>
              </div>
              <div className="cutaways" aria-hidden>
                {(p.id === "rlt"
                  ? [p.media[9], p.media[12], p.media[17]]
                  : p.id === "reconstruction"
                    ? [p.media[2], p.media[4], p.media[6]]
                    : p.id === "campus"
                      ? [p.media[2], p.media[6], p.media[10]]
                      : p.id === "go2"
                        ? [p.media[1], p.media[2], p.media[p.media.length - 1]]
                        : p.media.slice(1, 4)
                ).map(([f]) => (
                  <img loading="lazy" key={f} src={thumb(f)} alt="" />
                ))}
              </div>
              <div className="cardtitle">
                <h3>{p.name}</h3>
                <span>{t(p.subtitle)}</span>
              </div>
              <div className="cardnote">
                <span>
                  {fmt(i + 1)} / {p.area}
                </span>
                {t(results[i])}
                <small className="mediaCount">
                  {p.id === "modular" ? (
                    <>
                      <Route size={13} />
                      SIM
                    </>
                  ) : (
                    <>
                      <Play size={11} fill="currentColor" />
                      {fmt(
                        p.media.filter(([url]) => /\.(mp4|webm)$/.test(url))
                          .length,
                      )}
                    </>
                  )}
                </small>
              </div>
            </a>
          ) : null,
        )}
      </div>
    </section>
  );
}
const recordedActions: [string, string, number[]][] = [
  [
    "等待|Wait",
    "首次读牌，停车复核 · 左：东园宿舍1栋 ｜ 右：东教学楼1栋|First sign reading. Teaching Building 1 is to the right.",
    [17],
  ],
  [
    "等待|Wait",
    "已记住：左：东园宿舍1栋 ｜ 右：东教学楼1栋，下一轮开始导航|Two readings agree. Store the sign and wait for route selection.",
    [59],
  ],
  [
    "前进|Move",
    "按起点牌向右侧通道发点，途中复核东教学楼1栋|Take the right branch and check the building name along the way.",
    [101],
  ],
  [
    "前进|Move",
    "按导览记忆沿通道推进|Follow the stored street direction.",
    [143, 311, 353, 647, 689, 899, 1067],
  ],
  [
    "前进|Move",
    "保留起点读图方向，继续核对楼栋|Keep the original heading and check the next building sign.",
    [185],
  ],
  [
    "前进|Move",
    "沿途复核 · 东教学楼1栋|Building sign confirmed along the route.",
    [
      227, 269, 395, 437, 479, 521, 563, 605, 731, 773, 815, 857, 941, 983,
      1025, 1109, 1151, 1193, 1235, 1277, 1319,
    ],
  ],
  [
    "前进|Move",
    "沿电梯入口居中驶入|Center on the elevator entrance.",
    [1361, 1403],
  ],
  [
    "等待|Wait",
    "停稳候梯，等待开门与楼层标识|Hold position until the doors open and floor signs are visible.",
    [1445],
  ],
  [
    "前进|Move",
    "目标楼层开门 · 门牌：203 / 202 / 204|Rooms 203, 202 and 204 confirm the second floor.",
    [1487],
  ],
  [
    "前进|Move",
    "出梯后沿走廊确认门牌 · 门牌：203 / 201|Check corridor signs after leaving the cabin.",
    [1529],
  ],
  [
    "前进|Move",
    "门牌复核通过 · 门牌：203|Room 203 confirmed at close range.",
    [1571],
  ],
  [
    "前进|Move",
    "按已复核门牌进入 203，激光复核过道|Enter Room 203 after checking aisle clearance.",
    [1613],
  ],
  [
    "停车|Stop",
    "已越过复核的 203 门口，教室内停车|Stop inside Room 203 after crossing the doorway.",
    [1655],
  ],
];
function WalkReplay({ src, poster }: { src: string; poster: string }) {
  const t = useText(),
    [frame, setFrame] = useState(1);
  const latest = recordedActions
    .map(([action, detail, frames]) => ({
      action,
      detail,
      at: frames.filter((f) => f <= frame).at(-1) ?? 0,
    }))
    .sort((a, b) => b.at - a.at)[0];
  return (
    <div className="walkReplay">
      <video
        controls
        playsInline
        autoPlay
        muted
        loop
        src={src}
        poster={poster}
        onTimeUpdate={(ev) =>
          setFrame(
            Math.floor(
              ev.currentTarget.currentTime *
                (src.endsWith("walk25.mp4") ? 250 : 10),
            ) + 1,
          )
        }
      />
      <div className="walkLog">
        <small>
          JAVIS　/　{t("决策回放|Decision replay")}　·　
          {(latest.at / 10).toFixed(1)} s
        </small>
        <strong>{latest.at ? t(latest.action) : t("观测|Observe")}</strong>
        <span>
          {latest.at
            ? t(latest.detail)
            : t("起点全景采集|Capture the starting panorama")}
        </span>
      </div>
    </div>
  );
}
const walkChapters: [string, number][] = [
  ["校园总图|Map", 1.6],
  ["转向|Turn", 10.1],
  ["楼口|Entrance", 127.7],
  ["进梯|Board", 136.1],
  ["出梯|Exit", 148.7],
  ["教室|Class", 161.3],
];
function Gallery({ p }: { p: Study }) {
  const [active, pick] = useState(0),
    [expanded, expand] = useState(false);
  const t = useText(),
    { locale } = useLocale(),
    bar = useRef<HTMLDivElement>(null);
  const [file, label] = p.media[active],
    src = resolve(file);
  const switchMedia = (i: number) => {
    pick(i);
    if (
      !expanded &&
      bar.current &&
      bar.current.parentElement!.getBoundingClientRect().top < 50
    )
      bar.current.parentElement!.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
  };
  const move = (d: number) =>
    switchMedia((active + d + p.media.length) % p.media.length);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (document.querySelector(".figureModal[open]")) return;
      if (e.key === "Escape") expand(false);
      if (["INPUT", "VIDEO"].includes((e.target as HTMLElement)?.tagName))
        return;
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [p, active, expanded]);
  useEffect(() => {
    const b = bar.current,
      el = b?.children[active] as HTMLElement;
    if (b && el) {
      b.scrollLeft = el.offsetLeft - b.clientWidth / 2 + el.clientWidth / 2;
      b.scrollTop = el.offsetTop - b.clientHeight / 2 + el.clientHeight / 2;
    }
  }, [active, expanded]);
  useEffect(() => {
    if (!expanded) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [expanded]);
  const groups: Record<string, [number, string][]> = {
    campus: [
      [0, "原速全程|Full walk"],
      [1, "25×"],
      [2, "前版 8×|Earlier 8×"],
      [3, "短程乘梯|Short route"],
      [4, "旧版五房间|Earlier trials"],
      [9, "仪表盘|Dashboard"],
      [13, "校园漫游|Flythrough"],
      [21, "避障|Obstacles"],
    ],
    rlt: [
      [0, "策略对照|Comparison"],
      [9, "π0.5 · LIBERO-10"],
      [19, "真机|Hardware"],
    ],
    go2: [
      [0, "17 cm"],
      [1, "平地|Flat"],
      [3, "楼梯|Stairs"],
      [8, "侧推|Push"],
      [10, "ABS / NP3O"],
      [13, "实机|Hardware"],
    ],
    reconstruction: [
      [0, "胡歌人像|Hu Ge"],
      [3, "室内建图|Mapping"],
      [7, "实例|Instances"],
      [8, "物体|Objects"],
    ],
    javis: [
      [0, "事件检测|Events"],
      [2, "V24 选帧|V24 frames"],
      [12, "实验图|Figures"],
    ],
  };
  return (
    <>
      {groups[p.id] && !expanded && (
        <div className="mediaGroups">
          {groups[p.id].map(([idx, txt], j, arr) => (
            <button
              key={idx}
              aria-pressed={
                active >= idx && active < (arr[j + 1]?.[0] ?? p.media.length)
              }
              onClick={() => switchMedia(idx)}
            >
              {t(txt)}
            </button>
          ))}
        </div>
      )}
      <div className={"gallery " + (expanded ? "expanded" : "")}>
        <div className="stage" key={file}>
          {file === "flight.json" ? (
            <FlightReplay en={locale === "en"} />
          ) : file.endsWith("ksplat") ? (
            <SplatViewer src={src} className="w-full h-full" />
          ) : file.endsWith("html") ? (
            <iframe src={src} sandbox="allow-scripts" title={t(label)} />
          ) : /^\/research\/walk(203|25)\.mp4$/.test(file) ? (
            <WalkReplay src={src} poster={thumb(file)} />
          ) : file.match(/mp4$|webm$/) ? (
            <video
              controls
              playsInline
              autoPlay
              muted
              loop
              src={src}
              poster={thumb(file)}
            />
          ) : (
            <img src={src} alt={t(label)} onClick={() => expand(!expanded)} />
          )}
        </div>
        <div className="caption">
          <span>
            {fmt(active + 1)} / {fmt(p.media.length)}
          </span>
          <strong>{t(label)}</strong>
          <button aria-label="Previous" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next" onClick={() => move(1)}>
            <ChevronRight />
          </button>
          <button aria-label="Expand" onClick={() => expand(!expanded)}>
            {expanded ? <X /> : <Maximize2 size={17} />}
          </button>
        </div>
        {(file === "/research/classroom.mp4" ||
          file === "/research/walk203.mp4") &&
          !expanded && (
            <div className="chapters">
              {(file.endsWith("walk203.mp4")
                ? walkChapters
                : [
                    ["读牌|Read sign", 1.7],
                    ["选路|Turn", 10.1],
                    ["进梯|Enter lift", 47.9],
                    ["候梯|Wait", 52.1],
                    ["出梯|Exit lift", 60.5],
                    ["停车|Stop", 81.5],
                  ]
              ).map(([label, sec]) => (
                <button
                  key={sec}
                  onClick={() => {
                    const video =
                      bar.current?.parentElement?.querySelector("video");
                    if (video) {
                      video.currentTime = Number(sec);
                      void video.play().catch(() => {});
                    }
                  }}
                >
                  {t(String(label))}
                  <small>{sec}s</small>
                </button>
              ))}
            </div>
          )}
        <div className="strip" ref={bar}>
          {p.media.map(([f, l], i) => (
            <button
              key={f}
              title={t(l)}
              aria-pressed={i === active}
              onClick={() => switchMedia(i)}
            >
              <img alt="" src={thumb(f)} />
              <span>{t(l)}</span>
              {/mp4|webm|gif/.test(f) && <Play size={14} />}
            </button>
          ))}
        </div>
      </div>
      {p.id === "campus" && !expanded && (
        <section className="roomBench longBench">
          <div className="eyebrow">GO2-W　/　MUJOCO　/　ORIGIN → CLASSROOM</div>
          <h3>{t("百米路线 · 分房间记录|Long route · individual trials")}</h3>
          <p>
            {t(
              "下表是更换轿厢与课桌前的四次独立仿真。楼栋与起点相同，每个目标只跑一次。到达要求乘梯、主动停车、无非地面接触，水平误差小于 1.6 米，高度误差小于 0.25 米。|Four simulations before the cabin and classroom refit. Each room was tested once from the same origin. Passing requires a lift ride, intentional stop, no non-ground contacts and errors below 1.6 m horizontally and 0.25 m vertically.",
            )}
          </p>
          <div className="trialRow">
            {[
              "房号|Room",
              "里程|Path",
              "终点误差|Error",
              "乘梯层数|Floors",
            ].map((l) => (
              <span key={l}>{t(l)}</span>
            ))}
          </div>
          {[
            ["202", "104.33 m", "76.2 cm", "1"],
            ["203", "100.24 m", "31.2 cm", "1"],
            ["204", "105.12 m", "35.4 cm", "1"],
            ["303", "100.44 m", "10.1 cm", "2"],
          ].map((r) => (
            <div key={r[0]} className="trialRow">
              {r.map((v) => (
                <span key={v}>{v}</span>
              ))}
            </div>
          ))}
        </section>
      )}
      {p.id === "campus" && !expanded && (
        <section className="roomBench">
          <div className="eyebrow">GO2-W　/　SEED 03　/　MUJOCO</div>
          <h3>
            {t("早期短路线 · 3 / 5 通过|Earlier short route · 3 of 5 passed")}
          </h3>
          <p>
            {t(
              "五次闭环仿真共享相同的初始传感器观测，每个房号各跑一次。点选下方记录可查看四向相机、速度指令和高度变化。曲线取自事后记录，导航端无法读取仿真真值。|All five closed-loop trials began with identical sensor observations, one trial per room. Select a row to replay all four cameras, velocity commands and height change. The plots use post-run logs. Simulation ground truth was withheld from the navigator.",
            )}
          </p>
          <div className="trialRow">
            {[
              "房号|Room",
              "里程|Path",
              "终点误差|Goal error",
              "结果|Outcome",
            ].map((l) => (
              <span key={l}>{t(l)}</span>
            ))}
          </div>
          {roomTrials.map((r, j) => (
            <button
              className="trialRow"
              key={r.room}
              aria-pressed={active === j + 4}
              onClick={() => {
                switchMedia(j + 4);
                bar.current?.parentElement?.scrollIntoView({ block: "start" });
              }}
            >
              <b>
                <Play size={13} fill="currentColor" />
                {r.room}
              </b>
              <span>{r.meters.toFixed(2)} m</span>
              <span>{r.error.toFixed(3)} m</span>
              <strong className={r.passed ? "" : "miss"}>
                {r.passed ? t("通过|Pass") : t("未通过|Miss")}
              </strong>
            </button>
          ))}
          <p>
            {t(
              "通过条件为乘梯后主动停车、距房间中心小于 1.6 米、高度误差小于 0.25 米且无非地面接触。201 和 205 在乘梯后多次等待，达到 1,150 步上限仍未确认目标。|Passing requires an elevator ride, an explicit stop within 1.6 m of room center, less than 0.25 m vertical error and no non-ground contacts. The 201 and 205 trials repeatedly waited after the lift and reached the 1,150-step limit without confirming the target.",
            )}
          </p>
        </section>
      )}
    </>
  );
}
function Detail({ p }: { p: Study }) {
  const t = useText(),
    i = studies.indexOf(p),
    next = studies[(i + 1) % studies.length];
  return (
    <article className="detail wrap">
      <a href="#work" className="back">
        <ArrowLeft size={17} />
        {t("全部项目|All projects")}
      </a>
      <div className="eyebrow">
        {fmt(i + 1)} / {p.area.toUpperCase()}
      </div>
      <h1>{p.name}</h1>
      <h2>{t(p.subtitle)}</h2>
      <nav className="paperNav">
        {[
          "Abstract",
          "Method Overview",
          t("视频与演示|Gallery"),
          t("实验结果|Results"),
        ].map((s, i) => (
          <button
            key={i}
            onClick={() =>
              document
                .getElementById("part" + i)
                ?.scrollIntoView({ block: "start" })
            }
          >
            {s}
          </button>
        ))}
      </nav>
      <section id="part0" className="abstract">
        <h3>Abstract</h3>
        <p>{t(abstracts[p.id])}</p>
      </section>
      <Method id={p.id} t={t} />
      {p.id === "javis" && <JavisResults t={t} />}
      <div id="part2" className="filmHeader">
        <h3>{t("视频与演示|Gallery")}</h3>
        <span>
          {fmt(p.media.length)} {t("项展示|items")}
        </span>
      </div>
      {p.media.length > 0 && <Gallery p={p} />}
      {notes[p.id] && <aside className="reelNote">{t(notes[p.id])}</aside>}
      <ExperimentNotes id={p.id} t={t} />
      {p.id === "cad" && <PoseResults en={t("中|en") === "en"} />}
      <div id="part3" className="story">
        <div>
          <div className="eyebrow">{t("研究方法|METHOD")}</div>
          <h3>{t(p.headline)}</h3>
          <p>{t(p.story)}</p>
        </div>
        <div>
          <div className="eyebrow">{t("实验记录|EXPERIMENTS")}</div>
          {p.metrics.map(([name, value, note], n) => (
            <div key={name} className="metric">
              <span>{t(name)}</span>
              <b>{value}</b>
              <small>{t(note)}</small>
              {p.id === "javis" && (
                <i
                  style={{
                    width: (parseInt(value) / 204) * 100 + "%",
                    background: n === 0 ? "#ff682d" : "#65a99e",
                  }}
                />
              )}
            </div>
          ))}
          <p className="fine">{t(p.evidence)}</p>
        </div>
      </div>
      {p.id === "campus" && <Campus en={t("中|en") === "en"} />}
      {p.links && (
        <div className="links">
          {p.links.map(([name, link]) => (
            <a href={link} key={link} target="_blank" rel="noreferrer">
              {t(name)}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      )}
      <a href={"#" + next.id} className="nextproject">
        <span>NEXT / {fmt(((i + 1) % studies.length) + 1)}</span>
        {next.name}
        <ArrowUpRight />
      </a>
    </article>
  );
}
function Contact() {
  const t = useText(),
    [copied, mark] = useState(false);
  return (
    <section id="contact" className="wrap reach">
      <div className="eyebrow">CONTACT</div>
      <h2>{t("聊聊机器人。|Let’s talk robotics.")}</h2>
      <div className="links">
        <a href={"mailto:" + email}>
          {email}
          <ArrowUpRight />
        </a>
        <button
          aria-label="Copy email"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email);
              mark(true);
              setTimeout(() => mark(false), 1800);
            } catch {
              location.href = "mailto:" + email;
            }
          }}
        >
          {copied ? <Check /> : <Copy size={18} />}
        </button>
        <a href="https://github.com/jokeringothem-cmyk">
          GitHub <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function Studio() {
  const t = useText(),
    [hash, set] = useState(""),
    [top, atTop] = useState(true),
    [filter, choose] = useState("All");
  const p = studies.find((x) => x.id === (aliases[hash] || hash));
  useEffect(() => {
    const change = () => {
        set(location.hash.slice(1));
        if (location.hash === "#work") choose("All");
      },
      scroll = () => atTop(window.scrollY < 50);
    change();
    scroll();
    window.addEventListener("hashchange", change);
    window.addEventListener("scroll", scroll);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    document.title =
      (p ? p.name + " · " : "") + "Steven Sun | AI & Robotics Research";
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, p]);
  return (
    <div className="studio">
      <NavBar top={top && !p} />
      <main>
        {p ? (
          <Detail p={p} key={p.id} />
        ) : (
          <>
            <Home />
            <Contributions />
            <Index filter={filter} choose={choose} />
          </>
        )}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
export function AppShell() {
  return (
    <LocaleProvider>
      <Studio />
    </LocaleProvider>
  );
}
