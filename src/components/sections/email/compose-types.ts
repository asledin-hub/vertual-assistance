import type { EmailAttachment } from "@/lib/types";

export type ComposeMode = "new" | "reply" | "replyAll" | "forward" | "draft";

export interface ComposeDraft {
  mode: ComposeMode;
  sourceId: string | null;
  draftId: string | null;
  to: string;
  cc: string;
  bcc: string;
  subject: string;
  body: string;
  attachments: EmailAttachment[];
  showCc: boolean;
}
