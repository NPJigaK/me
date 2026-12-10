import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEventHandler,
  type RefObject,
} from "react";
import { Campaign } from "./campaign";
import {
  categories,
  getArticle,
  getNewsRows,
  getRankingRows,
  type DetailAction,
  type DetailId,
} from "./portal-data";
import { Bulletin, DetailDialog } from "./portal-details";
import { getNextTabIndex } from "./tab-keys";

type OpenDetail = (id: DetailId) => void;
type ArticleLinkClick = MouseEventHandler<HTMLAnchorElement>;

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

  const rememberArticleLink: ArticleLinkClick = (event) => {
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

function PortalBar({ signedIn, onOpenDetail }: { signedIn: boolean; onOpenDetail: OpenDetail }) {
  return (
    <div className="portal-bar">
      <div className="site-width portal-inner">
        <span className="network">
          <i aria-hidden="true">RN</i> RELAY NETWORK
        </span>
        <div className="portal-links">
          <button type="button" id="portal-member" onClick={() => onOpenDetail("register")}>
            {signedIn ? "メンバー情報" : "無料会員登録"}
          </button>
          <button type="button" onClick={() => onOpenDetail("support")}>
            よくある質問
          </button>
        </div>
      </div>
    </div>
  );
}

function SiteNavigation({ section, onOpenDetail }: { section: string; onOpenDetail: OpenDetail }) {
  return (
    <nav className="site-nav" aria-label="メインメニュー">
      <ul>
        <li>
          <a
            href="#top"
            className={section === "top" ? "is-current" : undefined}
            aria-current={section === "top" ? "page" : undefined}
          >
            トップ<small>TOP</small>
          </a>
        </li>
        <li>
          <a
            href="#news"
            className={section === "news" ? "is-current" : undefined}
            aria-current={section === "news" ? "location" : undefined}
          >
            お知らせ<small>NEWS</small>
          </a>
        </li>
        <li>
          <button type="button" onClick={() => onOpenDetail("guide")}>
            ゲームガイド<small>GUIDE</small>
          </button>
        </li>
        <li>
          <a
            href="#clans"
            className={section === "clans" ? "is-current" : undefined}
            aria-current={section === "clans" ? "location" : undefined}
          >
            クラン<small>CLAN</small>
          </a>
        </li>
        <li>
          <a
            href="#rankings"
            className={section === "rankings" ? "is-current" : undefined}
            aria-current={section === "rankings" ? "location" : undefined}
          >
            ランキング<small>RANKING</small>
          </a>
        </li>
        <li>
          <button type="button" onClick={() => onOpenDetail("download")}>
            ダウンロード<small>DOWNLOAD</small>
          </button>
        </li>
        <li>
          <button type="button" onClick={() => onOpenDetail("support")}>
            サポート<small>SUPPORT</small>
          </button>
        </li>
      </ul>
    </nav>
  );
}

function Masthead() {
  return (
    <header className="masthead">
      <h1 className="brand">
        <a href="#top" aria-label="STRIKE RELAY トップ">
          <span className="brand-lockup">
            <span className="brand-mark" aria-hidden="true">
              SR
            </span>
            <span className="brand-wordmark">
              STRIKE <b>RELAY</b>
            </span>
          </span>
          <small>基本プレイ無料オンラインFPS</small>
        </a>
      </h1>

      <p className="match-mode">
        <strong>5 vs 5</strong> チーム対戦
      </p>
    </header>
  );
}

function PlayColumn({
  signedIn,
  accountToggleRef,
  onToggleAccount,
  onOpenDetail,
}: {
  signedIn: boolean;
  accountToggleRef: RefObject<HTMLButtonElement | null>;
  onToggleAccount: () => void;
  onOpenDetail: OpenDetail;
}) {
  return (
    <aside className="play-column" aria-label="プレイとサーバー情報">
      <div className="member-area">
        <div className="launcher-panel">
          <button className="game-start" type="button" onClick={() => onOpenDetail("launcher")}>
            <strong>
              GAME
              <br />
              START
            </strong>
            <span className="start-jp">ゲームスタート</span>
          </button>
        </div>
        <section className="panel account" aria-labelledby="account-heading">
          <div className="panel-heading">
            <h2 id="account-heading">メンバーログイン</h2>
          </div>
          <div className="account-body">
            <p className="account-state" id="account-state" aria-live="polite">
              {signedIn ? "RELAY_GUEST でログイン中" : "ゲストIDでログインできます"}
            </p>
            <div className="account-fields" id="account-fields" hidden={signedIn}>
              <label>
                ID{" "}
                <input
                  type="text"
                  defaultValue="RELAY_GUEST"
                  readOnly
                  autoComplete="off"
                  aria-label="ゲスト用ログインID"
                />
              </label>
              <label>
                PASS{" "}
                <input
                  type="password"
                  defaultValue="relay-demo"
                  readOnly
                  autoComplete="off"
                  aria-label="ゲスト用パスワード"
                />
              </label>
            </div>
            <button
              type="button"
              className="metal-button"
              id="account-toggle"
              ref={accountToggleRef}
              onClick={onToggleAccount}
            >
              {signedIn ? "ログアウト" : "ログイン"}
            </button>
            <button className="small-link" type="button" onClick={() => onOpenDetail("register")}>
              {signedIn ? "メンバー情報を見る" : "無料会員登録はこちら"}
            </button>
          </div>
        </section>
      </div>

      <div className="quick-links" aria-label="プレイの準備">
        <button type="button" onClick={() => onOpenDetail("download")}>
          ゲームダウンロード
        </button>
        <button type="button" onClick={() => onOpenDetail("guide")}>
          はじめての方へ
        </button>
      </div>

      <section className="panel server" aria-labelledby="server-heading">
        <div className="panel-heading">
          <h2 id="server-heading">サーバー情報</h2>
        </div>
        <div className="server-body">
          <p>
            <span className="status-dot" aria-hidden="true"></span>
            <strong>稼働中</strong>
            <span className="server-name">JP-01 / JP-02</span>
          </p>
          <dl>
            <dt>定期メンテナンス</dt>
            <dd>毎週水曜 10:00〜13:00</dd>
          </dl>
        </div>
      </section>
    </aside>
  );
}


const newsTabs = [
  { value: "all", label: "すべて" },
  { value: "notice", label: categories.notice },
  { value: "update", label: categories.update },
  { value: "event", label: categories.event },
  { value: "maintenance", label: categories.maintenance },
] as const;

const rankTabs = [
  { value: "players", label: "個人" },
  { value: "clans", label: "クラン" },
] as const;

function SectionTabs<T extends string>({
  section,
  label,
  tabs,
  value,
  onSelect,
}: {
  section: "news" | "rank";
  label: string;
  tabs: readonly { value: T; label: string }[];
  value: T;
  onSelect: (value: T) => void;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = getNextTabIndex(event.key, index, tabs.length);
    if (next === undefined) return;

    event.preventDefault();
    buttons.current[next]?.focus();
    onSelect(tabs[next].value);
  }

  return (
    <div className={`${section}-tabs`} role="tablist" aria-label={label}>
      {tabs.map((tab, index) => (
        <button
          key={tab.value}
          ref={(button) => { buttons.current[index] = button; }}
          id={`${section}-tab-${tab.value}`}
          type="button"
          role="tab"
          aria-selected={value === tab.value}
          aria-controls={`${section}-panel`}
          tabIndex={value === tab.value ? 0 : -1}
          onClick={() => onSelect(tab.value)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

type NewsFilter = (typeof newsTabs)[number]["value"];

function News({
  hidden,
  onArticleLinkClick,
}: {
  hidden: boolean;
  onArticleLinkClick: ArticleLinkClick;
}) {
  const [{ filter, expanded }, setSelection] = useState<{
    filter: NewsFilter;
    expanded: boolean;
  }>({ filter: "all", expanded: false });
  const rows = getNewsRows(filter, expanded);
  const listLabel = expanded ? "最新8件へ" : filter === "all" ? "一覧を見る" : "全件一覧へ";

  return (
    <section
      className="panel news"
      id="news"
      hidden={hidden}
      tabIndex={-1}
      aria-labelledby="news-heading"
    >
      <div className="panel-heading">
        <h2 id="news-heading">新着情報</h2>
        <button
          id="all-news"
          className="heading-action"
          type="button"
          aria-expanded={expanded}
          aria-controls="news-panel"
          onClick={() =>
            setSelection((selection) => ({ filter: "all", expanded: !selection.expanded }))
          }
        >
          {listLabel}
        </button>
      </div>
      <SectionTabs
        section="news"
        label="お知らせの種類"
        tabs={newsTabs}
        value={filter}
        onSelect={(filter) => setSelection({ filter, expanded: false })}
      />
      <div id="news-panel" role="tabpanel" aria-labelledby={`news-tab-${filter}`}>
        <table className="news-table" aria-label="告知一覧">
          <colgroup>
            <col className="date-col" />
            <col className="kind-col" />
            <col />
          </colgroup>
          <thead className="visually-hidden">
            <tr>
              <th scope="col">日付</th>
              <th scope="col">種別</th>
              <th scope="col">件名</th>
            </tr>
          </thead>
          <tbody id="news-list">
            {rows.map((row) => (
              <tr key={row.id}>
                <td><time dateTime={row.date}>{row.dateLabel}</time></td>
                <td><span className="news-kind" data-kind={row.type}>{row.category}</span></td>
                <td>
                  <a
                    className="news-title"
                    href={`#article/${row.id}`}
                    onClick={onArticleLinkClick}
                  >
                    <span>{row.title}</span>
                    {row.isNew && <span className="news-new">NEW</span>}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}


function ClanBoard({ hidden, onOpenDetail }: { hidden: boolean; onOpenDetail: OpenDetail }) {
  return (
    <section
      className="panel clan"
      id="clans"
      hidden={hidden}
      tabIndex={-1}
      aria-labelledby="clan-heading"
    >
      <div className="panel-heading">
        <h2 id="clan-heading">クラン募集掲示板</h2>
        <button
          className="heading-action"
          type="button"
          onClick={() => onOpenDetail("clan-board")}
        >
          掲示板へ
        </button>
      </div>
      <ul className="clan-list">
        <li>
          <span className="clan-emblem emblem-rust" aria-hidden="true">
            B
          </span>
          <div>
            <button type="button" onClick={() => onOpenDetail("clan-brass")}>
              BRASS OWLS
            </button>
            <span>平日22時ごろから。初心者さん歓迎</span>
          </div>
          <time dateTime="2013-11-27">11/27</time>
        </li>
        <li>
          <span className="clan-emblem emblem-frost" aria-hidden="true">
            N
          </span>
          <div>
            <button type="button" onClick={() => onOpenDetail("clan-north")}>
              NORTH PIER
            </button>
            <span>土曜のクラン戦、あと2名募集！</span>
          </div>
          <time dateTime="2013-11-25">11/25</time>
        </li>
        <li>
          <span className="clan-emblem emblem-sand" aria-hidden="true">
            R
          </span>
          <div>
            <button type="button" onClick={() => onOpenDetail("clan-relay")}>
              RELAY 07
            </button>
            <span>VCなしでのんびり遊んでます</span>
          </div>
          <time dateTime="2013-11-22">11/22</time>
        </li>
      </ul>
    </section>
  );
}

function EventsColumn({
  onOpenDetail,
  onArticleLinkClick,
}: {
  onOpenDetail: OpenDetail;
  onArticleLinkClick: ArticleLinkClick;
}) {
  return (
    <aside
      className="events-column"
      aria-label="アイテム・イベント・ランキング"
    >
      <section className="panel popular-items" aria-labelledby="item-heading">
        <div className="panel-heading">
          <h2 id="item-heading">人気アイテム</h2>
        </div>
        <ul className="item-strip">
          <li>
            <button
              className="item-link"
              type="button"
              onClick={() => onOpenDetail("item-goggles")}
            >
              <span
                className="item-thumb item-goggles"
                aria-hidden="true"
              ></span>
              <span className="item-name">偵察ゴーグル</span>
              <small>7日</small>
            </button>
          </li>
          <li>
            <button
              className="item-link"
              type="button"
              onClick={() => onOpenDetail("item-boost")}
            >
              <span className="item-thumb item-boost" aria-hidden="true"></span>
              <span className="item-name">EXPブースト</span>
              <small>1日</small>
            </button>
          </li>
          <li>
            <button
              className="item-link"
              type="button"
              onClick={() => onOpenDetail("item-supply")}
            >
              <span
                className="item-thumb item-supply"
                aria-hidden="true"
              ></span>
              <span className="item-name">補給キット</span>
              <small>3個</small>
            </button>
          </li>
        </ul>
      </section>

      <a className="promo promo-cup" href="#article/cup" onClick={onArticleLinkClick}>
        <span>公式クラン大会</span>
        <strong>RELAY CUP</strong>
        <b>2013 WINTER</b>
        <small>開催日程・参加要項</small>
      </a>
      <a
        className="promo promo-recruit promo-cafe"
        href="#article/cafe"
        onClick={onArticleLinkClick}
      >
        <span>公認ネットカフェ</span>
        <strong>12月 店舗対戦会</strong>
        <small>開催日程・受付時間</small>
      </a>

      <Rankings />
    </aside>
  );
}

function Rankings() {
  const [group, setGroup] = useState<(typeof rankTabs)[number]["value"]>("players");
  const rows = getRankingRows(group);

  return (
    <section
      className="panel rankings"
      id="rankings"
      tabIndex={-1}
      aria-labelledby="rank-heading"
    >
      <div className="panel-heading">
        <h2 id="rank-heading">週間ランキング</h2>
      </div>
      <SectionTabs
        section="rank"
        label="ランキング種別"
        tabs={rankTabs}
        value={group}
        onSelect={setGroup}
      />
      <div id="rank-panel" role="tabpanel" aria-labelledby={`rank-tab-${group}`}>
        <ol className="rank-list" id="rank-list">
          {rows.map(([name, score], index) => (
            <li key={name}>
              <span className="rank-position" aria-hidden="true">{index + 1}</span>
              <span className="rank-name">{name}</span>
              <span className="rank-score">{score}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="rank-date">11/20～11/26 の獲得ポイント</p>
    </section>
  );
}

function SiteFooter({ onOpenDetail }: { onOpenDetail: OpenDetail }) {
  return (
    <footer className="site-footer">
      <div>
        <button type="button" onClick={() => onOpenDetail("guide")}>
          プレイガイド
        </button>
        <button type="button" onClick={() => onOpenDetail("support")}>
          よくある質問
        </button>
        <button type="button" onClick={() => onOpenDetail("credits")}>
          素材クレジット
        </button>
        <a href="#top">ページの先頭</a>
      </div>
      <p>© 2013 RELAY NETWORK. STRIKE RELAY は架空のゲームです。</p>
    </footer>
  );
}
