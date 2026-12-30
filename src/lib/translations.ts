export type Locale = "zh" | "en";

export const translations: Record<string, Record<Locale, string>> = {
  // Nav
  "nav.portfolio": { zh: "Portfolio", en: "Portfolio" },

  // Hero
  "hero.label": { zh: "Steven Sun · Research Portfolio 2026", en: "Steven Sun · Research Portfolio 2026" },
  "hero.title1": { zh: "AI & Robotics", en: "AI & Robotics" },
  "hero.title2": { zh: "Research", en: "Research" },
  "hero.subtitle": { zh: "强化学习 · 基础模型 · 自主系统", en: "Reinforcement Learning · Foundation Models · Autonomous Systems" },
  "hero.desc": { zh: "{n} 个项目，从实时视频理解、机械臂装配到自主导航。", en: "{n} projects in streaming vision, robot manipulation and autonomous navigation." },
  "hero.scroll": { zh: "Scroll", en: "Scroll" },

  // ProjectSection buttons
  "project.github": { zh: "View on GitHub", en: "View on GitHub" },
  "project.results": { zh: "查看结果", en: "View Results" },
  "project.showAll": { zh: "展示全部 {n} 个创新点", en: "Show all {n} highlights" },
  "project.collapse": { zh: "收起", en: "Collapse" },

  // Bento card fallbacks
  "bento.coreInnovation": { zh: "核心创新", en: "Core Innovation" },
  "bento.highlight": { zh: "创新点 {n}", en: "Highlight {n}" },

  // Footer
  "footer.openSource": { zh: "Steven Sun", en: "Steven Sun" },
  "footer.license": { zh: "项目持续更新中", en: "Research in progress" },
  "footer.copyright": { zh: "© {year} Research Portfolio", en: "© {year} Research Portfolio" },

  // Loading
  "loading": { zh: "加载项目中...", en: "Loading projects..." },

  // Metadata
  "meta.title": { zh: "Research Portfolio — AI × Robotics", en: "Research Portfolio — AI × Robotics" },
  "meta.description": {
    zh: "个人研究作品集：强化学习、机器人运动控制、空中自主系统、多智能体系统与基础模型应用。",
    en: "Personal research portfolio: reinforcement learning, robot locomotion, aerial autonomy, multi-agent systems, and foundation model applications.",
  },
};

export function t(key: string, locale: Locale, vars?: Record<string, string | number>): string {
  const entry = translations[key];
  if (!entry) return key;
  let text = entry[locale] || entry.zh || key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}
