import { useLayoutEffect, useRef, useState, type MouseEventHandler } from "react";
import { Campaign } from "./campaign";
import { Bulletin, ClanBoard, News } from "./center-column";
import { DetailDialog } from "./detail-dialog";
import { EventsColumn } from "./events-column";
import { PlayColumn } from "./play-column";
import { getArticle, type DetailAction, type DetailId } from "./portal-data";
import { Masthead, PortalBar, SiteFooter, SiteNavigation } from "./site-frame";

export function PortalView({ fragment }: { fragment: string }) {
  const [signedIn, setSignedIn] = useState(false);
  const [detailId, setDetailId] = useState<DetailId | null>(null);
  const accountToggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const returnLink = useRef<HTMLAnchorElement | null>(null);
  const wasReadingArticle = useRef(false);

  const articlePrefix = "article/";
  const article = fragment.startsWith(articlePrefix)
    ? getArticle(fragment.slice(articlePrefix.length))
    : undefined;
  const readingArticle = article !== undefined;
  const section = readingArticle ? "news" : fragment || "top";
  const title = article
    ? `${article.title}｜STRIKE RELAY`
    : "STRIKE RELAY｜メンバーサイト（縦送り版）";

  useLayoutEffect(() => {
    if (article) {
      headlineRef.current?.focus({ preventScroll: true });
      const panel = articleRef.current;
      if (panel) {
        const top = panel.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight / 2) panel.scrollIntoView();
      }
    } else if (wasReadingArticle.current) {
      const target = fragment && document.getElementById(fragment);
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView();
      } else if (returnLink.current?.isConnected) {
        returnLink.current.focus({ preventScroll: true });
      }
      returnLink.current = null;
    }
    wasReadingArticle.current = article !== undefined;
  }, [article, fragment]);

  const rememberArticleLink: MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (!readingArticle && event.button === 0 &&
        !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
      returnLink.current = event.currentTarget;
    }
  };

  function handleDetailAction(action: DetailAction) {
    if ("detail" in action) {
      setDetailId(action.detail);
      return;
    }
    if (action.action === "login-launcher") {
      setSignedIn(true);
      setDetailId("launcher");
    } else if (action.action === "login") {
      setSignedIn(true);
      setDetailId(null);
      dialogRef.current?.close();
      accountToggleRef.current?.focus();
    }
  }

  return (
    <>
      <title>{title}</title>
      <a className="skip-link" href="#news">
        お知らせへスキップ
      </a>
      <PortalBar signedIn={signedIn} onOpenDetail={setDetailId} />
      <div className="site-width site">
        <SiteNavigation section={section} onOpenDetail={setDetailId} />
        <Masthead />
        <main>
          <div className="columns">
            <PlayColumn
              signedIn={signedIn}
              accountToggleRef={accountToggleRef}
              onToggleAccount={() => setSignedIn((current) => !current)}
              onOpenDetail={setDetailId}
            />
            <div className="center-column">
              <Campaign
                hidden={readingArticle}
                dialogOpen={detailId !== null}
                onArticleLinkClick={rememberArticleLink}
              />
              <News hidden={readingArticle} onArticleLinkClick={rememberArticleLink} />
              <Bulletin
                article={article}
                articleRef={articleRef}
                headlineRef={headlineRef}
                onOpenDetail={setDetailId}
              />
              <ClanBoard hidden={readingArticle} onOpenDetail={setDetailId} />
            </div>
            <EventsColumn onOpenDetail={setDetailId} onArticleLinkClick={rememberArticleLink} />
          </div>
        </main>
        <SiteFooter onOpenDetail={setDetailId} />
      </div>
      <DetailDialog
        detailId={detailId}
        signedIn={signedIn}
        dialogRef={dialogRef}
        onClose={() => setDetailId(null)}
        onAction={handleDetailAction}
      />
    </>
  );
}
