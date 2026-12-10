import type { RefObject } from "react";
import type { DetailId } from "./portal-data";

type OpenDetail = (id: DetailId) => void;

export function PlayColumn({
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
