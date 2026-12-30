"use client";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { VisitorMap } from "./VisitorMap";
export function Footer() {
  const { locale } = useLocale();
  return (
    <footer className="py-12">
      <div className="wrap">
        <div className="grid gap-8 sm:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl tracking-tight font-medium">Steven Sun</h2>
            <p className="text-sm text-teal-100/80 mt-3">
              {locale === "en"
                ? "Open to positions in embodied AI and robotics."
                : "正在寻找具身智能与机器人方向的工作机会。"}
            </p>
            <a
              href="#home"
              className="inline-flex gap-2 mt-8 text-sm items-center"
            >
              <ArrowUp size={16} />
              {locale === "en" ? "Back to desktop" : "回到桌面"}
            </a>
          </div>
          <VisitorMap />
        </div>
        <div className="text-xs border-t border-white/15 pt-5 mt-8 flex justify-between text-teal-50/70">
          <span>© {new Date().getFullYear()} Steven Sun</span>
          <span>
            {locale === "en"
              ? "AI-generated cover illustration"
              : "封面为 AI 生成插画"}
          </span>
        </div>
      </div>
    </footer>
  );
}
