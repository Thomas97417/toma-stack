import { FolderKanban, Image, LayoutDashboard, Settings } from "lucide-react";
import { useFeatures } from "@/hooks/use-features";

const pages = [
  { to: "/dashboard", title: "Dashboard", Icon: LayoutDashboard },
  { to: "/projects", title: "Projects", Icon: FolderKanban },
  { to: "/upload", title: "Image library", Icon: Image },
  { to: "/settings", title: "Settings", Icon: Settings },
] as const;

export function useWorkspacePages() {
  const { uploads } = useFeatures();
  return pages.filter(({ to }) => to !== "/upload" || uploads);
}
