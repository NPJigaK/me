import type { DetailId } from "./portal-data";

type OpenDetail = (id: DetailId) => void;

export function PortalBar({ signedIn, onOpenDetail }: { signedIn: boolean; onOpenDetail: OpenDetail }) {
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

export function SiteNavigation({ section, onOpenDetail }: { section: string; onOpenDetail: OpenDetail }) {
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

export function Masthead() {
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

export function SiteFooter({ onOpenDetail }: { onOpenDetail: OpenDetail }) {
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
