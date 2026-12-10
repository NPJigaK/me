import { useState, type MouseEventHandler } from "react";
import { getRankingRows, type DetailId } from "./portal-data";
import { SectionTabs } from "./section-tabs";

type OpenDetail = (id: DetailId) => void;
type ArticleLinkClick = MouseEventHandler<HTMLAnchorElement>;

const rankTabs = [
  { value: "players", label: "個人" },
  { value: "clans", label: "クラン" },
] as const;

export function EventsColumn({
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
