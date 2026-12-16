import type { FocusItem } from "@/lib/types";
import { SidebarBody } from "./sidebar-body";

export function Sidebar({
  focusItems,
  counts,
}: {
  focusItems: FocusItem[];
  counts: Record<string, number | undefined>;
}) {
  return (
    <aside className="hidden w-[272px] shrink-0 lg:flex xl:w-[288px] print:hidden">
      <div className="sidebar-glow flex h-full w-full flex-col overflow-hidden rounded-[28px] ring-1 ring-white/10 shadow-[0_40px_90px_-50px_rgba(8,21,60,0.9)]">
        <SidebarBody focusItems={focusItems} counts={counts} />
      </div>
    </aside>
  );
}
