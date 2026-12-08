import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { AssistantStatus } from "./assistant-status";
import { NotificationMenu } from "./notification-menu";
import { UserMenu } from "./user-menu";

export function HeaderActions() {
  return (
    <div className="flex items-center gap-2 sm:gap-2.5">
      <LanguageSwitcher />
      <AssistantStatus />
      <NotificationMenu />
      <UserMenu />
    </div>
  );
}
