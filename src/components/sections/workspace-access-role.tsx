"use client";

import { useI18n } from "@/i18n/provider";
import { useSession } from "@/components/shell/auth-context";

export function WorkspaceAccessRole() {
  const { t } = useI18n();
  const { session } = useSession();
  const role = session?.user.accountRole ?? "member";

  return <>{t(role === "admin" ? "common.roleAdmin" : "common.roleMember")}</>;
}
