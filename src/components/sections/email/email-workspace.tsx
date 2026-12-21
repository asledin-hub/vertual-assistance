"use client";

import { useMemo, useState } from "react";
import { CheckCheck, MailOpen, TriangleAlert } from "lucide-react";
import type { Email, EmailAttachment, EmailFolder } from "@/lib/types";
import { getEmails } from "@/lib/mock/emails";
import { getUser } from "@/lib/mock/user";
import { useI18n } from "@/i18n/provider";
import { useSession } from "@/components/shell/auth-context";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { FolderRail } from "./folder-rail";
import { MessageList } from "./message-list";
import { ReadingPane } from "./reading-pane";
import { ComposerPane } from "./composer-pane";
import type { ComposeDraft, ComposeMode } from "./compose-types";
import {
  formatFileSize,
  initialsFrom,
  mailboxIcons,
  mailboxLabelKey,
  mailboxes,
  parseAddress,
  shortPreview,
  sortByUnread,
  stripSubjectPrefix,
  type EmailFilter,
  type Mailbox,
} from "./email-meta";

type View = "read" | "compose";

function inMailbox(email: Email, mailbox: Mailbox) {
  if (mailbox === "starred") {
    return email.starred && email.folder !== "trash";
  }
  return email.folder === mailbox;
}

export function EmailWorkspace({
  totalHandled,
  initialEmailId,
}: {
  totalHandled: number;
  initialEmailId?: string;
}) {
  const { locale, t } = useI18n();
  const { toast } = useToast();
  const { session } = useSession();
  const user = session?.user ?? getUser(locale);

  const [items, setItems] = useState<Email[]>(() => {
    const seed = getEmails(locale);
    if (!initialEmailId) return seed;
    return seed.map((email) =>
      email.id === initialEmailId ? { ...email, unread: false } : email,
    );
  });
  const [folder, setFolder] = useState<Mailbox>(() => {
    const target = initialEmailId
      ? getEmails(locale).find((email) => email.id === initialEmailId)
      : undefined;
    return target?.folder ?? "inbox";
  });
  const [filter, setFilter] = useState<EmailFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const seed = getEmails(locale);
    if (initialEmailId && seed.some((email) => email.id === initialEmailId)) {
      return initialEmailId;
    }
    const first = seed.find((email) => email.folder === "inbox");
    return first?.id ?? null;
  });
  const [view, setView] = useState<View>("read");
  const [compose, setCompose] = useState<ComposeDraft | null>(null);
  const [mobileOpen, setMobileOpen] = useState(() =>
    Boolean(
      initialEmailId &&
        getEmails(locale).some((email) => email.id === initialEmailId),
    ),
  );
  const [tasks, setTasks] = useState<string[]>([]);
  const [followUps, setFollowUps] = useState<Record<string, string>>({});
  const [handledBoost, setHandledBoost] = useState(0);

  const counts = useMemo(() => {
    const result = {} as Record<Mailbox, number>;

    for (const mailbox of mailboxes) {
      if (mailbox === "starred") {
        result[mailbox] = items.filter(
          (email) => email.starred && email.folder !== "trash",
        ).length;
      } else if (mailbox === "inbox") {
        result[mailbox] = items.filter(
          (email) => email.folder === "inbox" && email.unread,
        ).length;
      } else {
        result[mailbox] = items.filter(
          (email) => email.folder === mailbox,
        ).length;
      }
    }

    return result;
  }, [items]);

  const mailboxItems = useMemo(
    () => items.filter((email) => inMailbox(email, folder)),
    [items, folder],
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = mailboxItems.filter((email) => {
      if (filter === "unread" && !email.unread) return false;
      if (filter === "urgent" && !email.urgent) return false;
      if (!needle) return true;

      const haystack =
        `${email.sender} ${email.senderEmail} ${email.subject} ${email.preview} ${email.body.join(" ")}`.toLowerCase();
      return haystack.includes(needle);
    });

    return sortByUnread(filtered);
  }, [mailboxItems, filter, query]);

  const selectedEmail = useMemo(
    () => items.find((email) => email.id === selectedId) ?? null,
    [items, selectedId],
  );

  const composeSource = useMemo(
    () =>
      compose?.sourceId
        ? (items.find((email) => email.id === compose.sourceId) ?? null)
        : null,
    [compose?.sourceId, items],
  );

  const unreadCount = items.filter(
    (email) => email.folder === "inbox" && email.unread,
  ).length;
  const urgentCount = items.filter(
    (email) => email.folder === "inbox" && email.urgent,
  ).length;
  const ActiveIcon = mailboxIcons[folder];

  function selectMailbox(mailbox: Mailbox) {
    setFolder(mailbox);
    setFilter("all");
    setQuery("");
    setView("read");
    setCompose(null);
    setMobileOpen(false);

    const first = sortByUnread(items.filter((email) => inMailbox(email, mailbox)))[0];
    setSelectedId(first?.id ?? null);
  }

  function selectEmail(email: Email) {
    if (email.folder === "drafts") {
      editDraft(email);
      return;
    }

    setSelectedId(email.id);
    setView("read");
    setMobileOpen(true);

    if (email.unread) {
      setItems((prev) =>
        prev.map((entry) =>
          entry.id === email.id ? { ...entry, unread: false } : entry,
        ),
      );
    }
  }

  function buildReplyDraft(
    email: Email,
    mode: "reply" | "replyAll" | "forward",
  ): ComposeDraft {
    const subject = stripSubjectPrefix(email.subject);
    const prefix =
      mode === "forward"
        ? t("email.compose.forwardPrefix")
        : t("email.compose.rePrefix");

    return {
      mode,
      sourceId: email.id,
      draftId: null,
      to:
        mode === "forward"
          ? ""
          : `${email.sender} <${email.senderEmail}>`,
      cc: "",
      bcc: "",
      subject: `${prefix} ${subject}`,
      body: "",
      attachments: [],
      showCc: mode === "replyAll",
    };
  }

  function ariaReplyBody(email: Email) {
    const name =
      email.sender.split(" ")[0] || t("email.compose.ariaFallbackName");
    return t("email.compose.ariaBody", { name, user: user.firstName });
  }

  function draftReplyWithAria(email: Email) {
    const draft = buildReplyDraft(email, "reply");
    draft.body = ariaReplyBody(email);

    setSelectedId(email.id);
    setCompose(draft);
    setView("compose");
    setMobileOpen(true);

    toast({
      title: t("email.toast.ariaDraftTitle"),
      description: t("email.toast.ariaDraftBody"),
      tone: "violet",
    });
  }

  function startCompose(mode: ComposeMode) {
    if (
      (mode === "reply" || mode === "replyAll" || mode === "forward") &&
      selectedEmail
    ) {
      setCompose(buildReplyDraft(selectedEmail, mode));
    } else {
      setCompose({
        mode: "new",
        sourceId: null,
        draftId: null,
        to: "",
        cc: "",
        bcc: "",
        subject: "",
        body: "",
        attachments: [],
        showCc: false,
      });
    }

    setView("compose");
    setMobileOpen(true);
  }

  function editDraft(email: Email) {
    setCompose({
      mode: "draft",
      sourceId: null,
      draftId: email.id,
      to: email.senderEmail,
      cc: "",
      bcc: "",
      subject: email.subject,
      body: email.body.join("\n\n"),
      attachments: email.attachments ?? [],
      showCc: false,
    });
    setSelectedId(email.id);
    setView("compose");
    setMobileOpen(true);
  }

  function closeCompose() {
    setCompose(null);
    setView("read");
    if (!selectedId) setMobileOpen(false);
  }

  function updateDraft(patch: Partial<ComposeDraft>) {
    setCompose((prev) => (prev ? { ...prev, ...patch } : prev));
  }

  function validateDraft(draft: ComposeDraft) {
    if (!draft.to.trim()) {
      toast({
        title: t("email.toast.errorTo"),
        description: t("email.toast.errorToBody"),
        tone: "rose",
      });
      return false;
    }

    if (!draft.subject.trim()) {
      toast({
        title: t("email.toast.errorSubject"),
        description: t("email.toast.errorSubjectBody"),
        tone: "rose",
      });
      return false;
    }

    return true;
  }

  function paragraphsOf(body: string) {
    return body
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
  }

  function deliver(later: boolean) {
    if (!compose || !validateDraft(compose)) return;

    const recipient = parseAddress(compose.to);
    const name = recipient.name || recipient.email;
    const source = compose.sourceId
      ? (items.find((email) => email.id === compose.sourceId) ?? null)
      : null;
    const id = compose.draftId ?? `sent-${Date.now()}`;
    const body = paragraphsOf(compose.body);

    const sent: Email = {
      id,
      sender: name,
      senderEmail: recipient.email,
      initials: initialsFrom(name),
      subject: compose.subject.trim(),
      preview: shortPreview(compose.body, compose.subject.trim()),
      time: later ? t("email.time.tomorrow") : t("email.time.justNow"),
      tag: source?.tag ?? "Team",
      urgent: false,
      unread: false,
      tone: source?.tone ?? "blue",
      folder: "sent",
      starred: false,
      body: body.length > 0 ? body : [compose.body.trim() || compose.subject.trim()],
      summary: [],
      attachments:
        compose.attachments.length > 0 ? compose.attachments : undefined,
    };

    setItems((prev) => [sent, ...prev.filter((email) => email.id !== id)]);
    setCompose(null);
    setView("read");

    if (compose.sourceId) {
      setSelectedId(compose.sourceId);
      setMobileOpen(true);
    } else if (compose.draftId) {
      setFolder("sent");
      setSelectedId(id);
      setMobileOpen(false);
    } else {
      setSelectedId(null);
      setMobileOpen(false);
    }

    toast({
      title: later
        ? t("email.toast.scheduledTitle")
        : t("email.toast.sentTitle"),
      description: later
        ? t("email.toast.scheduledBody", { name })
        : t("email.toast.sentBody", { name }),
      tone: "mint",
    });
  }

  function saveDraft() {
    if (!compose) return;

    const recipient = parseAddress(compose.to);
    const name = recipient.name || t("email.list.noRecipient");
    const source = compose.sourceId
      ? (items.find((email) => email.id === compose.sourceId) ?? null)
      : null;
    const id = compose.draftId ?? `draft-${Date.now()}`;
    const body = paragraphsOf(compose.body);

    const saved: Email = {
      id,
      sender: name,
      senderEmail: recipient.email,
      initials: initialsFrom(name),
      subject: compose.subject.trim() || t("email.list.untitledDraft"),
      preview: shortPreview(compose.body, t("email.list.noContent")),
      time: t("email.time.justNow"),
      tag: source?.tag ?? "Team",
      urgent: false,
      unread: false,
      tone: source?.tone ?? "slate",
      folder: "drafts",
      starred: false,
      body,
      summary: [],
      attachments:
        compose.attachments.length > 0 ? compose.attachments : undefined,
    };

    setItems((prev) => [saved, ...prev.filter((email) => email.id !== id)]);
    setCompose(null);
    setView("read");
    setFolder("drafts");
    setSelectedId(id);
    setMobileOpen(false);

    toast({
      title: t("email.toast.draftTitle"),
      description: t("email.toast.draftBody"),
      tone: "amber",
    });
  }

  function discardCompose() {
    setCompose(null);
    setView("read");

    if (!selectedId) setMobileOpen(false);

    toast({
      title: t("email.toast.discardTitle"),
      description: t("email.toast.discardBody"),
      tone: "slate",
    });
  }

  function draftWithAria() {
    if (!compose) return;

    const source = compose.sourceId
      ? (items.find((email) => email.id === compose.sourceId) ?? null)
      : null;
    const fallback = t("email.compose.ariaFallbackName");
    const toName = parseAddress(compose.to).name;
    const name = source
      ? source.sender.split(" ")[0]
      : toName.split(/[\s@]/)[0] || fallback;

    setCompose((prev) =>
      prev
        ? {
            ...prev,
            body: t("email.compose.ariaBody", {
              name: name || fallback,
              user: user.firstName,
            }),
          }
        : prev,
    );

    toast({
      title: t("email.toast.ariaDraftTitle"),
      description: t("email.toast.ariaDraftBody"),
      tone: "violet",
    });
  }

  function attachFiles(files: FileList) {
    const attachments: EmailAttachment[] = Array.from(files).map(
      (file, index) => ({
        id: `attachment-${Date.now()}-${index}`,
        name: file.name,
        size: formatFileSize(file.size),
      }),
    );

    setCompose((prev) =>
      prev
        ? { ...prev, attachments: [...prev.attachments, ...attachments] }
        : prev,
    );
  }

  function removeAttachment(id: string) {
    setCompose((prev) =>
      prev
        ? {
            ...prev,
            attachments: prev.attachments.filter(
              (attachment) => attachment.id !== id,
            ),
          }
        : prev,
    );
  }

  function toggleStar(email: Email) {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === email.id
          ? { ...entry, starred: !entry.starred }
          : entry,
      ),
    );
  }

  function markUnread(email: Email) {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === email.id ? { ...entry, unread: true } : entry,
      ),
    );
    setView("read");
    setMobileOpen(false);

    toast({
      title: t("email.toast.unreadTitle"),
      description: t("email.toast.unreadBody", { subject: email.subject }),
      tone: "blue",
    });
  }

  function moveEmail(
    email: Email,
    target: EmailFolder,
    title: string,
    description: string,
    tone: "slate" | "rose" | "amber" | "mint",
  ) {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === email.id
          ? { ...entry, folder: target, unread: false }
          : entry,
      ),
    );

    if (selectedId === email.id) {
      setSelectedId(null);
      setView("read");
    }

    setMobileOpen(false);
    toast({ title, description, tone });
  }

  function archiveEmail(email: Email) {
    setHandledBoost((count) => count + 1);
    moveEmail(
      email,
      "archive",
      t("email.toast.archivedTitle"),
      t("email.toast.archivedBody", { subject: email.subject }),
      "slate",
    );
  }

  function trashEmail(email: Email) {
    setHandledBoost((count) => count + 1);
    moveEmail(
      email,
      "trash",
      t("email.toast.trashedTitle"),
      t("email.toast.trashedBody", { subject: email.subject }),
      "rose",
    );
  }

  function restoreEmail(email: Email) {
    moveEmail(
      email,
      "inbox",
      t("email.toast.restoredTitle"),
      t("email.toast.restoredBody", { subject: email.subject }),
      "mint",
    );
  }

  function snoozeEmail(email: Email, when: string) {
    setHandledBoost((count) => count + 1);
    moveEmail(
      email,
      "snoozed",
      t("email.toast.snoozedTitle"),
      t("email.toast.snoozedBody", { subject: email.subject, when }),
      "amber",
    );
  }

  function addTask(email: Email) {
    setTasks((prev) =>
      prev.includes(email.id) ? prev : [...prev, email.id],
    );
    setHandledBoost((count) => count + 1);

    toast({
      title: t("email.toast.taskTitle"),
      description: t("email.toast.taskBody", { subject: email.subject }),
      tone: "blue",
    });
  }

  function scheduleFollowUp(email: Email) {
    const when = t("email.time.tomorrow");
    setFollowUps((prev) => ({ ...prev, [email.id]: when }));
    setHandledBoost((count) => count + 1);

    toast({
      title: t("email.toast.followUpTitle"),
      description: t("email.toast.followUpBody", { subject: email.subject }),
      tone: "violet",
    });
  }

  return (
    <section className="panel flex min-h-[640px] flex-col overflow-hidden lg:min-h-0 lg:flex-1">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line bg-white px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#edf1ff] text-primary">
            <ActiveIcon className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-[12.5px] font-bold text-ink">
              {t(mailboxLabelKey[folder])}
            </p>
            <p className="text-[10px] font-medium text-ink-muted">
              {t("email.workspace.conversations", {
                count: mailboxItems.length,
              })}
            </p>
          </div>
        </div>

        <div className="no-scrollbar ms-auto flex items-center gap-1.5 overflow-x-auto">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#edf1ff] px-2 py-1 text-[10px] font-bold text-[#3d5ff0]">
            <MailOpen className="size-3" />
            {unreadCount}
            <span className="hidden sm:inline">{t("email.workspace.unread")}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#feeceb] px-2 py-1 text-[10px] font-bold text-[#e0453a]">
            <TriangleAlert className="size-3" />
            {urgentCount}
            <span className="hidden sm:inline">{t("email.workspace.urgent")}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e8f9f1] px-2 py-1 text-[10px] font-bold text-[#2fa873]">
            <CheckCheck className="size-3" />
            {totalHandled + handledBoost}
            <span className="hidden sm:inline">
              {t("email.workspace.handled")}
            </span>
          </span>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[72px_minmax(280px,340px)_minmax(0,1fr)] xl:grid-cols-[188px_minmax(320px,380px)_minmax(0,1fr)]">
        <FolderRail
          active={folder}
          counts={counts}
          triagedCount={totalHandled}
          syncedAt={user.lastSync}
          onSelect={selectMailbox}
          onCompose={() => startCompose("new")}
        />

        <div
          className={cn(
            "min-h-0 min-w-0 overflow-hidden border-line lg:border-e",
            mobileOpen && "hidden lg:block",
          )}
        >
          <MessageList
            active={folder}
            counts={counts}
            items={visible}
            total={mailboxItems.length}
            query={query}
            filter={filter}
            selectedId={selectedId}
            onQuery={setQuery}
            onFilter={setFilter}
            onSelectMailbox={selectMailbox}
            onSelect={selectEmail}
            onToggleStar={toggleStar}
            onCompose={() => startCompose("new")}
          />
        </div>

        <div
          className={cn(
            "min-h-0 min-w-0 overflow-hidden",
            !mobileOpen && "hidden lg:block",
          )}
        >
          {view === "compose" && compose ? (
            <ComposerPane
              draft={compose}
              source={composeSource}
              onChange={updateDraft}
              onSend={() => deliver(false)}
              onSendLater={() => deliver(true)}
              onSaveDraft={saveDraft}
              onDiscard={discardCompose}
              onClose={closeCompose}
              onAriaDraft={draftWithAria}
              onAttach={attachFiles}
              onRemoveAttachment={removeAttachment}
            />
          ) : (
            <ReadingPane
              email={selectedEmail}
              userEmail={user.email}
              onBack={() => setMobileOpen(false)}
              onReply={(email) => {
                setSelectedId(email.id);
                setCompose(buildReplyDraft(email, "reply"));
                setView("compose");
                setMobileOpen(true);
              }}
              onReplyAll={(email) => {
                setSelectedId(email.id);
                setCompose(buildReplyDraft(email, "replyAll"));
                setView("compose");
                setMobileOpen(true);
              }}
              onForward={(email) => {
                setSelectedId(email.id);
                setCompose(buildReplyDraft(email, "forward"));
                setView("compose");
                setMobileOpen(true);
              }}
              onArchive={archiveEmail}
              onTrash={trashEmail}
              onRestore={restoreEmail}
              onSnooze={snoozeEmail}
              onToggleStar={toggleStar}
              onMarkUnread={markUnread}
              onAriaReply={draftReplyWithAria}
              onAddTask={addTask}
              onFollowUp={scheduleFollowUp}
              onEditDraft={editDraft}
              taskAdded={
                selectedEmail ? tasks.includes(selectedEmail.id) : false
              }
              followUpAt={
                selectedEmail ? (followUps[selectedEmail.id] ?? null) : null
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
