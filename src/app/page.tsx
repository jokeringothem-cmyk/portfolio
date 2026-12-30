import { getProjects } from "@/lib/api";
import { AppShell } from "./app-shell";

export default function Home() {
  const projects = getProjects().filter((p) =>
    ["wishnav", "research-assistant", "rrllm"].includes(p.slug),
  );

  return <AppShell projects={projects} />;
}
