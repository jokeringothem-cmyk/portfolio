import { useState } from 'react';
import styles from './JavisResults.module.css';

type Translate = (value: string) => string;

// V46 tasks.csv, grouped by scenario ID; Seed: pinned SVI-Bench leaderboard.
const scenarios = [
  ['A1', '监控提醒|Alerts', 12, 44.44, 45.83],
  ['A2', '应用指导|Guidance', 6, 69.44, 22.22],
  ['A3', '实时解说|Commentary', 9, 46.30, 12.96],
  ['A4', '视觉交互|Visual interaction', 5, 53.33, 40],
  ['B1', '翻译|Translation', 11, 46.97, 0],
  ['B2', '实时计数|Counting', 12, 73.61, 12.50],
  ['B3', '时间感知|Timing', 10, 65, 30.83],
  ['C1', '长期记忆|Memory', 8, 47.92, 16.67],
  ['C2', '任务委派|Delegation', 2, 66.67, 0],
] as const;

const measurements = [
  ['全部 84|All 84', 932.44, 810.45],
  ['命中 36|Hits 36', 917.75, 128.96],
  ['未命中 48|Misses 48', 936.82, 905.02],
] as const;

function FlashResults({ t }: { t: Translate }) {
  const [group, setGroup] = useState(0);
  const [, before, after] = measurements[group];
  return (
    <div className={styles.lab} id="javis-flash">
      <div className={styles.kicker}>LongVideoBench · RTX 4070 SUPER</div>
      <h3>{t('84 题答案一致，推理省下 31 秒|Same answers across 84 questions, 31 seconds saved')}</h3>
      <p>{t('连续提问时，如果视频和选帧完全相同，Javis 就能复用上次的视觉计算。用原来的 48 段视频回放，84 题中有 36 题命中缓存。两版逐题答案一致，均答对 46 题（54.76%）。|When two consecutive questions use identical video data and frame indices, Javis reuses the visual prefix. Across 48 videos, 36 of 84 questions hit the cache. Both versions returned identical answers and got 46 right (54.76%).')}</p>
      <figure className={styles.chart}>
        <figcaption>{t('每题推理耗时中位数|Median inference per question')}<span>ms</span></figcaption>
        <nav className={styles.filters} aria-label={t('缓存分组|Cache group')}>
          {measurements.map(([label], i) => (
            <button type="button" key={label} aria-pressed={group === i} onClick={() => setGroup(i)}>{t(label)}</button>
          ))}
        </nav>
        {[before, after].map((ms, i) => (
          <div key={i}>
            <label>{i ? 'Javis · Flash' : t('原版 Javis|Original Javis')}</label>
            <strong aria-live="polite">{ms.toFixed(2)}</strong>
            <i style={{width: ms / 10 + '%'}} />
          </div>
        ))}
      </figure>
      <small>{t('Qwen3-VL-4B NF4，固定题序、画面、截止时间和提示。累计模型推理从 82.03 秒降至 50.84 秒，减少 38.0%。同时启用视觉缓存和单字母短答，不计文件读取和视频解码。|Qwen3-VL-4B NF4 with fixed order, frames, cutoffs and prompts. Visual caching and single-letter decoding cut cumulative model time by 38.0%, from 82.03 s to 50.84 s. File reads and video decoding are excluded.')}</small>
      <details>
        <summary>{t('各视频时长组的正确数|Correct answers by video duration')}</summary>
        <div className={styles.bins}>{['15 s','60 s','600 s','3,600 s'].map((label,i)=><div key={label}>{label}<strong>{['9 / 12','9 / 12','14 / 24','14 / 36'][i]}</strong></div>)}</div>
      </details>
      <h4>{t('简单提醒可以先于解说发出|Alerts can go out before the caption')}</h4>
      <p>{t('在 UCF101 的 100 段测试视频上，V29 的三分类决策仍答对 84 次。18 次正确触发的简单提醒，从画面窗口就绪到进入事件处理的中位时间由 822.06 ms 降至 29.34 ms。50 次需要回应或委派的任务中仍漏掉 16 次。|The V29 router kept 84 of 100 three-way decisions correct on UCF101. For 18 correctly triggered alerts, median time from a ready window to event handling fell from 822.06 to 29.34 ms. It missed 16 of 50 required responses or delegations.')}</p>
      <small>{t('完整解说仍需约 822 ms。提醒耗时不含采集、等待视频窗口和设备播报。|Full captions still took about 822 ms. Alert timing excludes capture, window accumulation and playback.')}</small>
      <h4>{t('哪些任务仍保留原方案？|Where the original path still works better')}</h4>
      <p>{t('OVO-Bench REC 计数复测中，40 段视频的 3,264 个帧位置有 764 个复用了视觉特征。重新跑 8 帧和 16 帧问答、沿用旧时序头输出后，精确命中 87/204，原 V47 为 88/204。平均绝对误差从 1.29 次升至 1.33 次。|On OVO-Bench REC, 764 of 3,264 frame slots reused visual features across 40 videos. Rerunning the 8- and 16-frame branches with archived temporal scores yielded 87/204 exact counts, compared with 88/204 for V47. Mean absolute error rose from 1.29 to 1.33.')}</p>
      <p>{t('SVI-Bench 每项任务只取第一个窗口，两版 75 次输出全部一致。提前判断静默让 54 个静默窗口的中位耗时从 156 降到 136 ms，但另外 21 个窗口需要继续解码，中位耗时从 372 增至 434 ms。部分测试与计数实验共用显卡。以下 V46 评分来自历史完整回放。|Across the first window of each SVI-Bench task, all 75 outputs matched. Early stopping cut the median for 54 silent windows from 156 to 136 ms. The other 21 needed further decoding and rose from 372 to 434 ms. Part of the run shared the GPU with the counting experiment. V46 scores below come from the earlier full replay.')}</p>
      <details id="javis-protocol">
        <summary>{t('评测方法与结果核对|Evaluation protocol and results')}</summary>
        <p>{t('LongVideoBench 的两版测试交替先后顺序。加速版只缓存上一题的视觉前缀，按帧文件摘要和有序帧索引匹配。首个词元为有效选项时直接返回，84 题均无需回退。|The LongVideoBench runs alternated which version went first. Only the previous visual prefix was cached, keyed by the frame file digest and ordered indices. All 84 first tokens were valid choices and required no fallback.')}</p>
        <p>{t('缓存命中的 36 题累计从 34.516 秒降至 5.256 秒，其余 48 题从 47.515 秒降至 45.586 秒。两组耗时按题相加，不用中位数估算总时间。|Across 36 hits, total time fell from 34.516 s to 5.256 s. The other 48 went from 47.515 s to 45.586 s. Totals sum individual measurements.')}</p>
        <p>{t('计数的两条分支共输出 408 个答案，其中 395 个与历史记录一致。SVI 只对比基础分支首个窗口，没有重新评分全部 5,058 个窗口。|Of 408 counting branch outputs, 395 matched the archive. SVI compared only the first window of the base model per task. The full 5,058 windows were not rescored.')}</p>
      </details>
    </div>
  );
}

function Comparison({ t }: { t: Translate }) {
  return (
    <div className={styles.bench}>
      <div className={styles.kicker}>SVI-BENCH　/　75 {t('项任务|TASKS')}</div>
      <h3>{t('Javis 与 Seed 2.1 Pro：实时计数表现如何？|Javis and Seed 2.1 Pro: Counting in a live stream')}</h3>
      <p>{t('在 12 项实时计数任务中，Javis V46 的本地代理分为 73.61，Seed 2.1 Pro 的官方录屏评审分为 12.50。两者的评分方式不同，不能据此断言 Javis 击败了 Seed。|On 12 counting tasks, Javis V46 scored 73.61 with a local proxy, while Seed 2.1 Pro scored 12.50 under official screen-recording evaluation. These scores do not establish a head-to-head win.')}</p>
      <details open>
        <summary>{t('全部九类任务与评分条件|All nine task families and evaluation conditions')}</summary>
        <p>{t('Javis 使用已知任务类别选择专家，规则开发时接触过这批任务。评审模型只看文字记录，不能核实所有画面、工具执行和端到端时延。Seed 数值来自 SVI-Bench 官方榜单。|Javis used known task categories to select experts. These tasks informed rule development. The text-only judge could not verify all visual events, tool executions or end-to-end timing. Seed scores come from the SVI-Bench leaderboard.')}</p>
        <table>
          <thead><tr><th>{t('场景|Scenario')}</th><th>n</th><th>Javis V46<small>{t('本地代理|Local proxy')}</small></th><th>Seed 2.1 Pro<small>{t('官方录屏|Official video')}</small></th></tr></thead>
          <tbody>{scenarios.map(([id,label,n,javis,seed])=>(
            <tr key={id}><th scope="row"><span>{id}</span> {t(label)}</th><td>{n}</td><td>{javis.toFixed(2)}</td><td>{seed.toFixed(2)}</td></tr>
          ))}</tbody>
          <tfoot><tr><th scope="row">{t('综合|Overall')}</th><td>75</td><td>56.00</td><td>21.22</td></tr>
          <tr><th scope="row">{t('不计时机 D3|Without D3')}</th><td>75</td><td>52.67</td><td>29.44</td></tr></tfoot>
        </table>
        <a href="https://github.com/YidanHAI/SVI-Bench/blob/3944bd546ee28b767b317c207f3539826ee8168e/README.md#leaderboard">{t('核对 SVI-Bench 评测协议与公开成绩|SVI-Bench protocol and public scores')} ↗</a>
      </details>
    </div>
  );
}

export function JavisResults({ t }: { t: Translate }) {
  return (
    <section className={styles.results} id="javis-results">
      <FlashResults t={t} />
      <div className={styles.lab}>
        <div className={styles.kicker}>JAVIS　/　EDGE VIDEO　·　12 GB</div>
        <h3>{t('用四分之一的视觉 Token，多答对 14 题|14 more correct answers on a quarter of the visual tokens')}</h3>
        <p>{t('本次复核封存预测，未重新推理。原实验在同一台机器上，用相同的 Qwen3-VL-4B NF4 主干回答 OVO-S-Bench 的 1,582 道题。Javis V47 把每题最多 128 帧减至 32 帧，平均视觉 Token 减少 74.3%。|We rescored archived predictions. On the same GPU and Qwen3-VL-4B NF4 backbone, Javis V47 reduced the frame budget from 128 to 32 on 1,582 OVO-S-Bench questions. Average visual token use fell by 74.3%.')}</p>
        <figure className={styles.chart}>
          <figcaption>{t('每题平均视觉 Token|Mean visual tokens per question')}<span>{t('正确数|Correct')}</span></figcaption>
          {[['Qwen3-VL · 128 '+t('帧|frames'),11554,718],['Javis V47 · ≤32 '+t('帧|frames'),2967,732]].map(([name,tokens,correct])=>(
            <div key={name}><label>{name} <b>{Number(tokens).toLocaleString('en-US')}</b></label><strong>{correct}</strong><i style={{width:`${Number(tokens)/11554*100}%`}} /></div>
          ))}
        </figure>
        <h4>{t('从视频流到一次本地记录|From video stream to a local record')}</h4>
        <div className={styles.flow}>{[
          ['01　/　V27', '参考帧与运动残差|Reference frames and motion residuals', '解说保留完整参考帧，后续画面编码变化。压缩实验中漏报从 1 次增至 14 次，因此告警分支仍独立编码两张选中帧。|Commentary encodes changes relative to a full reference frame. Missed alerts rose from 1 to 14 in the compression study, so alerts encode two selected frames independently.'],
          ['02　/　JoyAI · V29', '静默、回应或委派|Wait, respond or delegate', '冻结 4B 主干，用 JoyAI 公开指令和动作标签学习用户意图，用 UCF101 视频监督事件匹配。训练的是约 390 万参数的决策头，没有加载 JoyAI 8B 权重。|With the 4B backbone frozen, JoyAI public instructions and labels teach intent, while UCF101 clips teach event matching. The decision head has 3.9M parameters. No JoyAI 8B weights were loaded.'],
          ['03　/　SimpleTool', '共享前缀，并行生成参数|Shared prefix, parallel slots', '函数名与两个参数槽共享前缀，并行解码后校验 record(description)。154 次请求的串并行输出完全一致，工具阶段均值从 194.0 降到 93.8 ms，不含写库。|The function name and two argument slots share a prefix and decode in parallel. All 154 outputs matched serial decoding. Mean tool time fell from 194.0 to 93.8 ms, excluding database writes. Only record(description) was tested.'],
        ].map(([id,title,body])=><div key={id}><span>{id}</span><h5>{t(title)}</h5><p>{t(body)}</p></div>)}</div>
        <small>{t('各模块来自独立版本的实验。工具阶段加速 2.07 倍，不代表整套系统加速 2.07 倍。|Modules were tested in separate versions. The 2.07× tool-stage speedup is not an end-to-end speedup.')}</small>
      </div>
      <Comparison t={t} />
    </section>
  );
}
