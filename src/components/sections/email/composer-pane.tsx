"use client";

import { useRef } from "react";
import {
  Bold,
  Clock3,
  FileText,
  Italic,
  Link2,
  List,
  Paperclip,
  PenLine,
  Save,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type { Email } from "@/lib/types";
import type { Dictionary } from "@/i18n/en";
import { useI18n } from "@/i18n/provider";
import type { ComposeDraft, ComposeMode } from "./compose-types";

const titleKey: Record<ComposeMode, keyof Dictionary> = {
  new: "email.compose.new",
  reply: "email.compose.reply",
  replyAll: "email.compose.replyAll",
  forward: "email.compose.forward",
  draft: "email.compose.editDraft",
};

export function ComposerPane({
  draft,
  source,
  onChange,
  onSend,
  onSendLater,
  onSaveDraft,
  onDiscard,
  onClose,
  onAriaDraft,
  onAttach,
  onRemoveAttachment,
}: {
  draft: ComposeDraft;
  source: Email | null;
  onChange: (patch: Partial<ComposeDraft>) => void;
  onSend: () => void;
  onSendLater: () => void;
  onSaveDraft: () => void;
  onDiscard: () => void;
  onClose: () => void;
  onAriaDraft: () => void;
  onAttach: (files: FileList) => void;
  onRemoveAttachment: (id: string) => void;
}) {
  const { t } = useI18n();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function wrapSelection(marker: string) {
    const element = textareaRef.current;
    if (!element) return;

    const start = element.selectionStart;
    const end = element.selectionEnd;
    const selected = element.value.slice(start, end);
    const next =
      element.value.slice(0, start) +
      marker +
      selected +
      marker +
      element.value.slice(end);

    onChange({ body: next });
    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(start + marker.length, end + marker.length);
    });
  }

  function insertBulletList() {
    const element = textareaRef.current;
    if (!element) return;

    const start = element.selectionStart;
    const end = element.selectionEnd;
    const selected = element.value.slice(start, end) || "";
    const replaced = selected
      ? selected
          .split("\n")
          .map((line) => (line.trim() ? `- ${line}` : line))
          .join("\n")
      : "- ";
    const next =
      element.value.slice(0, start) + replaced + element.value.slice(end);

    onChange({ body: next });
    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(start + replaced.length, start + replaced.length);
    });
  }

  function insertLink() {
    const element = textareaRef.current;
    if (!element) return;

    const start = element.selectionStart;
    const end = element.selectionEnd;
    const selected = element.value.slice(start, end) || "link";
    const replaced = `[${selected}](https://)`;
    const next =
      element.value.slice(0, start) + replaced + element.value.slice(end);

    onChange({ body: next });
    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(start + replaced.length, start + replaced.length);
    });
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2 sm:px-4">
        <span className="flex size-7 items-center justify-center rounded-lg bg-[#edf1ff] text-primary">
          <PenLine className="size-3.5" />
        </span>
        <p className="font-display text-[12.5px] font-bold text-ink">
          {t(titleKey[draft.mode])}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("email.compose.close")}
          title={t("email.compose.close")}
          className="ms-auto flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-[#f1f3fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4">
        <div className="space-y-0.5">
          <label className="flex items-center gap-2 border-b border-line py-1.5">
            <span className="w-12 shrink-0 text-[10.5px] font-bold uppercase tracking-[0.06em] text-ink-muted">
              {t("email.compose.to")}
            </span>
            <input
              type="text"
              value={draft.to}
              onChange={(event) => onChange({ to: event.target.value })}
              placeholder="name@example.com"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-0.5 text-[12.5px] text-ink placeholder:text-ink-muted focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onChange({ showCc: !draft.showCc })}
              aria-pressed={draft.showCc}
              className="shrink-0 rounded-md px-1.5 py-1 text-[10.5px] font-semibold text-primary transition-colors hover:bg-[#edf1ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              {t("email.compose.ccToggle")}
            </button>
          </label>

          {draft.showCc ? (
            <>
              <label className="flex items-center gap-2 border-b border-line py-1.5">
                <span className="w-12 shrink-0 text-[10.5px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                  {t("email.compose.cc")}
                </span>
                <input
                  type="text"
                  value={draft.cc}
                  onChange={(event) => onChange({ cc: event.target.value })}
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent py-0.5 text-[12.5px] text-ink placeholder:text-ink-muted focus:outline-none"
                />
              </label>
              <label className="flex items-center gap-2 border-b border-line py-1.5">
                <span className="w-12 shrink-0 text-[10.5px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                  {t("email.compose.bcc")}
                </span>
                <input
                  type="text"
                  value={draft.bcc}
                  onChange={(event) => onChange({ bcc: event.target.value })}
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent py-0.5 text-[12.5px] text-ink placeholder:text-ink-muted focus:outline-none"
                />
              </label>
            </>
          ) : null}

          <label className="flex items-center gap-2 border-b border-line py-1.5">
            <span className="w-12 shrink-0 text-[10.5px] font-bold uppercase tracking-[0.06em] text-ink-muted">
              {t("email.compose.subject")}
            </span>
            <input
              type="text"
              value={draft.subject}
              onChange={(event) => onChange({ subject: event.target.value })}
              placeholder={t("email.compose.subjectPlaceholder")}
              className="min-w-0 flex-1 bg-transparent py-0.5 text-[12.5px] font-semibold text-ink placeholder:font-normal placeholder:text-ink-muted focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-3 overflow-hidden rounded-xl border border-line">
          <div className="flex flex-wrap items-center gap-0.5 border-b border-line bg-[#fafbff] px-1.5 py-1">
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => wrapSelection("**")}
              aria-label={t("email.compose.bold")}
              title={t("email.compose.bold")}
              className="flex size-7 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <Bold className="size-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => wrapSelection("_")}
              aria-label={t("email.compose.italic")}
              title={t("email.compose.italic")}
              className="flex size-7 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <Italic className="size-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={insertBulletList}
              aria-label={t("email.compose.list")}
              title={t("email.compose.list")}
              className="flex size-7 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <List className="size-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={insertLink}
              aria-label={t("email.compose.link")}
              title={t("email.compose.link")}
              className="flex size-7 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <Link2 className="size-3.5" />
            </button>
            <span className="mx-1 h-4 w-px bg-line" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label={t("email.compose.attach")}
              title={t("email.compose.attach")}
              className="flex size-7 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <Paperclip className="size-3.5" />
            </button>
            <input
              ref={fileRef}
              type="file"
              multiple
              className="hidden"
              onChange={(event) => {
                if (event.target.files?.length) onAttach(event.target.files);
                event.target.value = "";
              }}
            />

            <button
              type="button"
              onClick={onAriaDraft}
              className="ms-auto inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10.5px] font-bold text-primary transition-colors hover:bg-[#edf1ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <Sparkles className="size-3" />
              {t("email.compose.ariaDraft")}
            </button>
          </div>

          <textarea
            ref={textareaRef}
            value={draft.body}
            onChange={(event) => onChange({ body: event.target.value })}
            placeholder={t("email.compose.bodyPlaceholder")}
            className="min-h-[200px] w-full resize-y bg-white px-3 py-3 text-[12.5px] leading-relaxed text-ink placeholder:text-ink-muted focus:outline-none sm:min-h-[240px]"
          />

          {source ? (
            <details className="border-t border-line bg-[#fafbff] px-3 py-2">
              <summary className="cursor-pointer text-[10.5px] font-semibold text-ink-muted">
                {t("email.compose.quoted", {
                  time: source.time,
                  name: source.sender,
                })}
              </summary>
              <div className="mt-2 space-y-2 text-[11.5px] leading-relaxed text-ink-soft">
                {source.body.map((paragraph, index) => (
                  <p key={`${source.id}-quote-${index}`} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </details>
          ) : null}
        </div>

        {draft.attachments.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {draft.attachments.map((attachment) => (
              <span
                key={attachment.id}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-[#fafbff] px-2 py-1.5 text-[10.5px] font-semibold text-ink-soft"
              >
                <FileText className="size-3.5 shrink-0 text-primary" />
                <span className="max-w-[160px] truncate">{attachment.name}</span>
                <span className="text-[9.5px] font-medium text-ink-muted">
                  {attachment.size}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveAttachment(attachment.id)}
                  aria-label={t("email.compose.removeAttachment")}
                  title={t("email.compose.removeAttachment")}
                  className="ms-0.5 flex size-4 items-center justify-center rounded text-ink-muted transition-colors hover:bg-white hover:text-urgent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-t border-line px-3 py-2.5 sm:px-4">
        <button
          type="button"
          onClick={onSendLater}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] font-semibold text-ink-soft transition-colors hover:bg-[#f4f5fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
        >
          <Clock3 className="size-3.5" />
          {t("email.compose.sendLater")}
        </button>
        <button
          type="button"
          onClick={onSaveDraft}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] font-semibold text-ink-soft transition-colors hover:bg-[#f4f5fb] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
        >
          <Save className="size-3.5" />
          {t("email.compose.saveDraft")}
        </button>

        <div className="ms-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={onDiscard}
            className="rounded-lg px-2.5 py-1.5 text-[10.5px] font-semibold text-ink-soft transition-colors hover:bg-[#feeceb] hover:text-urgent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
          >
            {t("email.compose.discard")}
          </button>
          <button
            type="button"
            onClick={onSend}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-[11.5px] font-bold text-white transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <Send className="size-3.5 rtl:-scale-x-100" />
            {t("email.compose.send")}
          </button>
        </div>
      </div>
    </div>
  );
}
