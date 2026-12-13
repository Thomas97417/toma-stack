import { m } from "@/paraglide/messages.js";
import { FolderKanban, Image, LayoutDashboard, Settings } from "lucide-react";
import { useFeatures } from "@/hooks/use-features";

const pages = [
  { to: "/dashboard", title: m.dashboard, Icon: LayoutDashboard },
  { to: "/projects", title: m.projects, Icon: FolderKanban },
  { to: "/upload", title: m.images_library, Icon: Image },
  { to: "/settings", title: m.settings, Icon: Settings },
] as const;

export function useWorkspacePages() {
  const { uploads } = useFeatures();
  return pages
    .filter(({ to }) => to !== "/upload" || uploads)
    .map((page) => ({ ...page, title: page.title() }));
}
