import { Fragment, useState, type MouseEventHandler, type RefObject } from "react";
import {
  categories,
  displayDate,
  getArticle,
  getDetail,
  getNewsRows,
  type Article,
  type DetailId,
} from "./portal-data";
import { SectionTabs } from "./section-tabs";

type OpenDetail = (id: DetailId) => void;
type ArticleLinkClick = MouseEventHandler<HTMLAnchorElement>;

const newsTabs = [
  { value: "all", label: "すべて" },
  { value: "notice", label: categories.notice },
  { value: "update", label: categories.update },
  { value: "event", label: categories.event },
  { value: "maintenance", label: categories.maintenance },
] as const;

type NewsFilter = (typeof newsTabs)[number]["value"];

export function News({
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

export function ClanBoard({ hidden, onOpenDetail }: { hidden: boolean; onOpenDetail: OpenDetail }) {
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
