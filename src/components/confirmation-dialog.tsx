"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type ConfirmationDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  busy?: boolean;
  children?: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmationDialog({
  open,
  title,
  description,
  confirmLabel,
  busy = false,
  children,
  onCancel,
  onConfirm,
}: ConfirmationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const detailsId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={`${descriptionId} ${detailsId}`}
      className="confirmation-dialog"
      style={{
        position: "fixed",
        inset: 0,
        margin: "auto",
        width: "min(32rem, calc(100% - 2rem))",
        maxWidth: "none",
        height: "fit-content",
        maxHeight: "calc(100dvh - 2rem)",
        padding: 0,
        overflowY: "auto",
        color: "inherit",
        background: "transparent",
        border: 0,
      }}
      onClose={onCancel}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div className="surface-card space-y-5 p-5 sm:p-6">
        <div className="space-y-2">
          <h2 id={titleId} className="display-title text-xl font-semibold">{title}</h2>
          <p id={descriptionId} className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            {description}
          </p>
        </div>

        {children && <div id={detailsId}>{children}</div>}

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" className="button-tonal" onClick={onCancel} autoFocus>
            Cancelar
          </button>
          <button type="button" className="button sm:w-auto" onClick={onConfirm} disabled={busy}>
            {busy ? "Procesando…" : confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
