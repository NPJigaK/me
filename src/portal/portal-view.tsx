import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { categories, getNewsRows, getNextTabIndex, getRankingRows, mountPortal } from "./portal";

export function PortalView() {
  useEffect(mountPortal, []);

  return (
    <>
      <a className="skip-link" href="#news">
        お知らせへスキップ
      </a>
      <PortalBar />
      <div className="site-width site">
        <SiteNavigation />
        <Masthead />
        <main>
          <div className="columns">
            <PlayColumn />
            <CenterColumn />
            <EventsColumn />
          </div>
        </main>
        <SiteFooter />
      </div>
      <DetailDialog />
    </>
  );
}

function PortalBar() {
  return (
    <div className="portal-bar">
      <div className="site-width portal-inner">
        <span className="network">
          <i aria-hidden="true">RN</i> RELAY NETWORK
        </span>
        <div className="portal-links">
          <button type="button" id="portal-member" data-detail="register">
            無料会員登録
          </button>
          <button type="button" data-detail="support">
            よくある質問
          </button>
        </div>
      </div>
    </div>
  );
}

function SiteNavigation() {
  return (
    <nav className="site-nav" aria-label="メインメニュー">
      <ul>
        <li>
          <a className="is-current" href="#top" aria-current="page">
            トップ<small>TOP</small>
          </a>
        </li>
        <li>
          <a href="#news">
            お知らせ<small>NEWS</small>
          </a>
        </li>
        <li>
          <button type="button" data-detail="guide">
            ゲームガイド<small>GUIDE</small>
          </button>
        </li>
        <li>
          <a href="#clans">
            クラン<small>CLAN</small>
          </a>
        </li>
        <li>
          <a href="#rankings">
            ランキング<small>RANKING</small>
          </a>
        </li>
        <li>
          <button type="button" data-detail="download">
            ダウンロード<small>DOWNLOAD</small>
          </button>
        </li>
        <li>
          <button type="button" data-detail="support">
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

function PlayColumn() {
  return (
    <aside className="play-column" aria-label="プレイとサーバー情報">
      <div className="member-area">
        <div className="launcher-panel">
          <button className="game-start" type="button" data-detail="launcher">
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
              ゲストIDでログインできます
            </p>
            <div className="account-fields" id="account-fields">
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
            <button type="button" className="metal-button" id="account-toggle">
              ログイン
            </button>
            <button className="small-link" type="button" data-detail="register">
              無料会員登録はこちら
            </button>
          </div>
        </section>
      </div>

      <div className="quick-links" aria-label="プレイの準備">
        <button type="button" data-detail="download">
          ゲームダウンロード
        </button>
        <button type="button" data-detail="guide">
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

function CenterColumn() {
  return (
    <div className="center-column">
      <Campaign />
      <News />
      <Bulletin />
      <ClanBoard />
    </div>
  );
}

function Campaign() {
  return (
    <section className="campaign" data-slide-axis="y" aria-label="トピックス">
      <div className="campaign-controls">
        <span className="campaign-label">トピックス</span>
        <button
          className="campaign-rotation"
          type="button"
          aria-label="自動切り替えを一時停止"
          title="自動切り替えを一時停止"
        >
          Ⅱ
        </button>
        <div
          className="campaign-tabs"
          role="tablist"
          aria-label="トピックスの切り替え"
        >
          <button
            id="campaign-tab-0"
            role="tab"
            aria-selected="true"
            aria-controls="campaign-panel"
            type="button"
            aria-label="霧の埠頭"
          >
            1
          </button>
          <button
            id="campaign-tab-1"
            role="tab"
            aria-selected="false"
            aria-controls="campaign-panel"
            tabIndex={-1}
            type="button"
            aria-label="冬の新兵応援"
          >
            2
          </button>
          <button
            id="campaign-tab-2"
            role="tab"
            aria-selected="false"
            aria-controls="campaign-panel"
            tabIndex={-1}
            type="button"
            aria-label="RELAY CUP 2013"
          >
            3
          </button>
        </div>
      </div>
      <div
        id="campaign-panel"
        className="campaign-stage"
        role="tabpanel"
        aria-labelledby="campaign-tab-0"
      >
        <div className="campaign-slide campaign-harbor" data-active="">
          <a className="campaign-link" href="#article/harbor">
            <span className="campaign-kicker">
              アップデート <span>11.27</span>
            </span>
            <strong className="campaign-title">
              <span>新マップ</span> 霧の埠頭
            </strong>
            <span className="campaign-caption">チームデスマッチに登場</span>
          </a>
        </div>
        <div className="campaign-slide campaign-recruit" inert>
          <a className="campaign-link" href="#article/winter">
            <span className="campaign-kicker">
              キャンペーン <span>11.27～12.11</span>
            </span>
            <strong className="campaign-title">冬の新兵応援</strong>
            <span className="campaign-caption">
              偵察ゴーグル（7日）プレゼント！
            </span>
          </a>
        </div>
        <div className="campaign-slide campaign-cup" inert>
          <a className="campaign-link" href="#article/cup">
            <span className="campaign-kicker">
              公式クラン大会 <span>12.8（日）締切</span>
            </span>
            <strong className="campaign-title">
              RELAY CUP <span>2013</span>
            </strong>
            <span className="campaign-caption">WINTER 参加クラン募集中</span>
          </a>
        </div>
      </div>
    </section>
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

function News() {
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
                  <a className="news-title" href={`#article/${row.id}`}>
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

function Bulletin() {
  return (
    <article
      className="panel bulletin"
      id="bulletin"
      aria-labelledby="bulletin-title"
      hidden
    >
      <div className="panel-heading">
        <h2>運営からのお知らせ</h2>
      </div>
      <div className="bulletin-sheet">
        <div className="bulletin-meta">
          <span className="news-kind" id="bulletin-kind"></span>
          <time id="bulletin-date"></time>
        </div>
        <h3 id="bulletin-title" tabIndex={-1}></h3>
        <div id="bulletin-copy"></div>
        <p className="bulletin-sign">STRIKE RELAY 運営チーム</p>
      </div>
      <p className="bulletin-return">
        <a href="#news">新着情報一覧に戻る</a>
      </p>
    </article>
  );
}

function ClanBoard() {
  return (
    <section
      className="panel clan"
      id="clans"
      tabIndex={-1}
      aria-labelledby="clan-heading"
    >
      <div className="panel-heading">
        <h2 id="clan-heading">クラン募集掲示板</h2>
        <button
          className="heading-action"
          type="button"
          data-detail="clan-board"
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
            <button type="button" data-detail="clan-brass">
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
            <button type="button" data-detail="clan-north">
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
            <button type="button" data-detail="clan-relay">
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

function EventsColumn() {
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
              data-detail="item-goggles"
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
              data-detail="item-boost"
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
              data-detail="item-supply"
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

      <a className="promo promo-cup" href="#article/cup">
        <span>公式クラン大会</span>
        <strong>RELAY CUP</strong>
        <b>2013 WINTER</b>
        <small>開催日程・参加要項</small>
      </a>
      <a className="promo promo-recruit promo-cafe" href="#article/cafe">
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

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <button type="button" data-detail="guide">
          プレイガイド
        </button>
        <button type="button" data-detail="support">
          よくある質問
        </button>
        <button type="button" data-detail="credits">
          素材クレジット
        </button>
        <a href="#top">ページの先頭</a>
      </div>
      <p>© 2013 RELAY NETWORK. STRIKE RELAY は架空のゲームです。</p>
    </footer>
  );
}

function DetailDialog() {
  return (
    <dialog id="detail" aria-labelledby="detail-title">
      <div className="dialog-header">
        <span>STRIKE RELAY</span>
        <form method="dialog">
          <button type="submit" aria-label="閉じる">
            ×
          </button>
        </form>
      </div>
      <div className="dialog-body">
        <p className="dialog-meta" id="detail-meta"></p>
        <h2 id="detail-title" tabIndex={-1}></h2>
        <div id="detail-body"></div>
        <div className="dialog-actions" id="detail-actions"></div>
      </div>
    </dialog>
  );
}
