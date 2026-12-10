import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { getDetail, type DetailAction, type DetailId } from "./portal-data";

const setupGuide = [
  "STRIKE RELAY セットアップガイド（サンプル）",
  "",
  "1. 左のメンバーログイン欄で「ログイン」を押します。ゲストIDは入力済みです。",
  "2. RELAY_GUEST でログイン中と表示されたら、GAME START を押します。",
  "3. JP-01、JP-02のサーバー情報を確認します。",
  "",
  "このガイドは架空のオンラインゲームの画面見本です。",
].join("\r\n");

export function DetailDialog({
  detailId,
  signedIn,
  dialogRef,
  onClose,
  onAction,
}: {
  detailId: DetailId | null;
  signedIn: boolean;
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
  onAction: (action: DetailAction) => void;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const downloads = useRef(new Map<string, number>());
  const page = detailId === null ? undefined : getDetail(detailId, signedIn);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (detailId === null) {
      if (dialog.open) dialog.close();
    } else {
      if (!dialog.open) dialog.showModal();
      titleRef.current?.focus();
    }
  }, [detailId, dialogRef, page]);

  useEffect(() => {
    const pending = downloads.current;
    return () => {
      for (const [url, timer] of pending) {
        window.clearTimeout(timer);
        URL.revokeObjectURL(url);
      }
      pending.clear();
    };
  }, []);

  function handleAction(action: DetailAction) {
    if (!("action" in action) || action.action !== "download-guide") {
      onAction(action);
      return;
    }

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", setupGuide], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "strike-relay-setup-sample.txt";
    document.body.append(link);
    link.click();
    link.remove();

    const pending = downloads.current;
    const timer = window.setTimeout(() => {
      URL.revokeObjectURL(url);
      pending.delete(url);
    }, 1000);
    pending.set(url, timer);
  }

  return (
    <dialog
      ref={dialogRef}
      id="detail"
      aria-labelledby="detail-title"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
    >
      <div className="dialog-header">
        <span>STRIKE RELAY</span>
        <form method="dialog">
          <button type="submit" aria-label="閉じる">
            ×
          </button>
        </form>
      </div>
      <div className="dialog-body">
        <p className="dialog-meta" id="detail-meta">{page?.meta}</p>
        <h2 id="detail-title" ref={titleRef} tabIndex={-1}>{page?.title}</h2>
        <div id="detail-body">
          {detailId?.startsWith("item-") && (
            <span className={`item-thumb detail-thumb ${detailId}`} aria-hidden="true"></span>
          )}
          {page?.body.map((line) => <p key={line}>{line}</p>)}
          {page?.list && (
            <ol className="guide-steps">
              {page.list.map((line) => <li key={line}>{line}</li>)}
            </ol>
          )}
          {page?.links && (
            <p className="credit-links">
              {page.links.map(({ label, url }) => <a key={url} href={url}>{label}</a>)}
            </p>
          )}
        </div>
        <div className="dialog-actions" id="detail-actions">
          {page?.actions?.map((action) => (
            <button
              key={action.label}
              className="metal-button"
              type="button"
              onClick={() => handleAction(action)}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
