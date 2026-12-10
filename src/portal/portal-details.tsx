import { Fragment, useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import {
  categories,
  displayDate,
  getArticle,
  getDetail,
  type Article,
  type DetailAction,
  type DetailId,
} from "./portal-data";

export function Bulletin({
  article,
  articleRef,
  headlineRef,
  onOpenDetail,
}: {
  article: Article | undefined;
  articleRef: RefObject<HTMLElement | null>;
  headlineRef: RefObject<HTMLHeadingElement | null>;
  onOpenDetail: (id: DetailId) => void;
}) {
  return (
    <article
      ref={articleRef}
      className="panel bulletin"
      id="bulletin"
      aria-labelledby="bulletin-title"
      hidden={!article}
    >
      <div className="panel-heading">
        <h2>運営からのお知らせ</h2>
      </div>
      <div className="bulletin-sheet">
        <div className="bulletin-meta">
          <span className="news-kind" id="bulletin-kind" data-kind={article?.type}>
            {article && categories[article.type]}
          </span>
          <time id="bulletin-date" dateTime={article?.date}>
            {article && displayDate(article.date)}
          </time>
        </div>
        <h3 id="bulletin-title" ref={headlineRef} tabIndex={-1}>{article?.title}</h3>
        <div id="bulletin-copy">
          {article?.body.map((line) => <p key={line}>{line}</p>)}
          {article?.facts && (
            <dl className="bulletin-facts">
              {article.facts.map(([label, value]) => (
                <Fragment key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </Fragment>
              ))}
            </dl>
          )}
          {article?.rewards && (
            <ul className="bulletin-rewards">
              {article.rewards.map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => onOpenDetail(id)}>
                    <span className={`item-thumb ${id}`} aria-hidden="true"></span>
                    <span>{getDetail(id, false).title}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {article?.note && <p className="bulletin-note">{article.note}</p>}
          {article?.related && (
            <>
              <h3 className="related-heading">関連のお知らせ</h3>
              <ul className="bulletin-related">
                {article.related.map((id) => {
                  const related = getArticle(id);
                  return related && (
                    <li key={id}>
                      <a className="bulletin-link" href={`#article/${id}`}>{related.title}</a>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
        <p className="bulletin-sign">STRIKE RELAY 運営チーム</p>
      </div>
      <p className="bulletin-return">
        <a href="#news">新着情報一覧に戻る</a>
      </p>
    </article>
  );
}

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
