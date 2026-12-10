/** @type {Record<string, string>} */
const categories = {
  notice: "お知らせ",
  update: "アップデート",
  event: "イベント",
  maintenance: "メンテナンス",
};

const articles = [
  {
    id: "maintenance", type: "maintenance", date: "2013-11-27", isNew: true,
    title: "【終了】11月27日（水）定期メンテナンス",
    body: ["本日10:00から実施しておりました定期メンテナンスは、予定を20分早め、12:40に終了いたしました。現在は両サーバーにログインできます。", "メンテナンスにご協力いただき、ありがとうございました。"],
    related: ["harbor", "winter"],
  },
  {
    id: "harbor", type: "update", date: "2013-11-27", isNew: true,
    title: "新マップ「霧の埠頭」を追加しました",
    body: ["夜明け前のコンテナヤードが、新しい対戦マップになりました。ルーム作成時に「チームデスマッチ」を選ぶと、マップ一覧に「霧の埠頭」が表示されます。"],
    facts: [["対応モード", "チームデスマッチ"], ["実装日", "11月27日（水）定期メンテナンス後"]],
    note: "今回の更新で、待機室から装備のプレビューも開けるようになりました。",
  },
  {
    id: "winter", type: "event", date: "2013-11-27", isNew: true,
    title: "冬の新兵応援キャンペーン開催！",
    body: ["はじめてチュートリアルをクリアした方に、偵察ゴーグル（7日）とEXPブースト（1日）をセットでプレゼントします。"],
    facts: [["対象期間", "11月27日（水）メンテナンス終了後 ～ 12月11日（水）メンテナンス開始前"], ["受け取り方", "チュートリアル終了後、ロビーの「プレゼントBOX」を開いてください。"]],
    rewards: ["item-goggles", "item-boost"],
    note: "プレゼントは1つのIDにつき1回です。アイテムの有効期間は使用を開始した時点から数えます。",
  },
  {
    id: "cup", type: "event", date: "2013-11-26",
    title: "RELAY CUP 2013 WINTER 参加クラン募集",
    body: ["冬の公式クラン大会の受付を開始しました。1チーム5名、同じクランに所属するメンバーでご参加ください。"],
    facts: [["募集期間", "11月26日（火）～ 12月8日（日）23:59"], ["予選", "12月14日（土）20:00 開始"], ["決勝", "12月21日（土）20:00 開始"]],
    note: "集合は試合開始の30分前です。対戦表と集合チャンネルは、受付終了後に発表します。",
  },
  {
    id: "cafe", type: "notice", date: "2013-11-25",
    title: "12月の公認ネットカフェ店舗対戦会",
    body: ["12月の店舗対戦会は港南店と西町店で開催します。当日集まった方でチームを組みますので、おひとりでもご参加いただけます。"],
    facts: [["港南店", "12月7日（土）13:30 受付 ／ 14:00 開始"], ["西町店", "12月15日（日）12:30 受付 ／ 13:00 開始"]],
    note: "受付は各店のカウンターにて、先着10名まで。普段お使いのメンバーIDをご用意ください。",
  },
  {
    id: "rules", type: "notice", date: "2013-11-22",
    title: "迷惑行為のご報告について",
    body: ["対戦中の迷惑行為をお知らせいただく際は、発生時刻、サーバー名、ルーム名をお書き添えください。スクリーンショットを添付する場合は、チャット欄を表示した状態で撮影をお願いします。"],
  },
  {
    id: "weekend", type: "event", date: "2013-11-22",
    title: "23・24日は獲得経験値が1.5倍！",
    body: ["11月23日（土）と24日（日）の19:00～23:00は、一般チャンネルで対戦を終了したときの獲得経験値が1.5倍になります。"],
    note: "練習モード、途中退室した試合は対象外です。",
  },
  {
    id: "balance", type: "update", date: "2013-11-20",
    title: "クラン戦ロビーとマップ投票の表示を変更",
    body: ["クラン戦ロビーで相手チームの準備状況が分かるよう、チーム名の横に準備完了マークを追加しました。マップ投票の残り時間は、候補マップの右上に表示されます。"],
  },
  {
    id: "previous-maintenance", type: "maintenance", date: "2013-11-20",
    title: "11月20日（水）定期メンテナンス終了のお知らせ",
    body: ["本日の定期メンテナンスは12:55に終了しました。クラン戦ロビーの変更点は、下記のお知らせをご覧ください。"],
    related: ["balance"],
  },
  {
    id: "gallery", type: "event", date: "2013-11-19",
    title: "スクリーンショットコンテスト 入賞作品発表",
    body: ["お題「チームの一瞬」へのご応募ありがとうございました。入賞した3作品を、11月26日までゲーム内ロビーでご紹介します。"],
  },
  {
    id: "guide-update", type: "notice", date: "2013-11-18",
    title: "はじめての方へ　プレイガイド更新",
    body: ["プレイガイドに、ログインから初回起動までの手順を掲載しました。左メニューの「はじめての方へ」からご覧いただけます。"],
  },
  {
    id: "autumn", type: "event", date: "2013-11-15",
    title: "秋のログインスタンプ 景品配布のお知らせ",
    body: ["スタンプを7個集めた方に、秋季限定のクラン用エンブレムをお届けしました。ロビーの「プレゼントBOX」でお受け取りください。"],
  },
];

const rankings = {
  players: [["KITE-06", "14,720"], ["Nox_72", "13,950"], ["mikan9", "12,380"], ["Sable_JP", "11,860"], ["renga", "10,600"]],
  clans: [["NORTH PIER", "3,460"], ["BRASS OWLS", "3,215"], ["RELAY 07", "2,940"], ["DEEP BLUE", "2,750"], ["NIGHT FERRY", "2,420"]],
};

const detailPages = {
  credits: {
    title: "素材クレジット",
    meta: "STRIKE RELAY",
    body: [
      "港湾夜景　Martin Damboldt「Colombo Express in Altenwerder at night」（2009年、CC0）",
      "港湾夕景　Tvabutzku1234「Sunset Container Terminal」（2010年、パブリックドメイン）",
      "夕景のシルエット　Andrew Smith / Afghanistan Matters「Silhouette」（2009年、CC BY 2.0）。トリミング、反転、色調変更、ヘッダー写真との合成を行っています。",
    ],
    links: [
      { label: "シルエット写真の出典", url: "https://commons.wikimedia.org/wiki/File:Silhouette_(4244247387).jpg" },
      { label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
    ],
  },
  "item-goggles": { title: "偵察ゴーグル", meta: "人気アイテム / 7日", body: ["薄青色のレンズが付いた偵察部隊仕様の外見装備。キャラクターの頭部に装着できます。"] },
  "item-boost": { title: "EXPブースト", meta: "人気アイテム / 1日", body: ["有効期間中、対戦終了時に獲得する経験値が1.5倍になります。"] },
  "item-supply": { title: "補給キット", meta: "人気アイテム / 3個", body: ["補給ケース3個のセット。開封するとゲーム内ポイントや期間装備を受け取れます。"] },
  register: { title: "無料会員登録のご案内", meta: "メンバーログイン", body: ["ローカル版にはゲストID「RELAY_GUEST」を用意しています。下のボタンからログインすると、メンバーメニューをご利用いただけます。"], actions: [{ label: "ゲストでログイン", action: "login" }] },
  guide: { title: "はじめての方へ", meta: "プレイガイド", body: ["はじめてログインされる方は、次の手順でお進みください。"], list: ["メンバーログイン欄の「ログイン」を押します。ゲストIDは入力済みです。", "自分のIDが表示されたら、その上の GAME START を押します。", "起動画面にログインIDとサーバーの稼働状況が表示されます。"], actions: [{ label: "セットアップガイドを開く", detail: "download" }] },
  download: { title: "ゲームダウンロード", meta: "プレイの準備", body: ["ローカル版では、ログインから起動画面までの手順をテキストで保存できます。ゲーム本体の配布はありません。"], actions: [{ label: "セットアップガイドを保存（TXT）", action: "download-guide" }] },
  support: { title: "よくある質問", meta: "サポート", body: ["Q. 初回のログインに使うIDは？", "A. ローカル版のゲストIDは「RELAY_GUEST」です。左のログインボタンを押してお進みください。", "Q. 定期メンテナンスはいつですか？", "A. 毎週水曜日の10:00～13:00です。終了時刻に変更があった場合は、新着情報でお知らせします。"] },
  "clan-board": { title: "クラン募集掲示板", meta: "コミュニティ", body: ["プレイする曜日・時間帯や募集条件を見て、一緒に遊ぶクランを探せます。"], actions: [{ label: "BRASS OWLS", detail: "clan-brass" }, { label: "NORTH PIER", detail: "clan-north" }, { label: "RELAY 07", detail: "clan-relay" }] },
  "clan-brass": { title: "BRASS OWLS", meta: "クラン募集 / 2013.11.27", body: ["平日は22時ごろから3～4人で集まってます。始めたばかりの方もどうぞ。水曜と金曜は知り合いのクランと交流戦をしています。"] },
  "clan-north": { title: "NORTH PIER", meta: "クラン募集 / 2013.11.25", body: ["土曜21時からのクラン戦にあと2名募集します。活動はだいたい24時まで。まずは一緒に1戦いかがですか？"] },
  "clan-relay": { title: "RELAY 07", meta: "クラン募集 / 2013.11.22", body: ["夜に4人ほどで遊んでます。連絡はゲーム内チャットで。時間が合う日に顔を出してくれる方をお待ちしてます。"] },
};

function displayDate(date) {
  return date.replaceAll("-", "/");
}

export function getNewsRows(type = "all", expanded = false) {
  const results = type === "all" ? articles : articles.filter((entry) => entry.type === type);
  const visible = expanded ? results : results.slice(0, 8);
  return visible.map(({ id, type, date, title, isNew }) => ({
    id,
    type,
    date,
    title,
    isNew,
    dateLabel: displayDate(date),
    category: categories[type],
  }));
}

/** @param {keyof typeof rankings} [type] */
export function getRankingRows(type = "players") {
  return rankings[type];
}

export function mountPortal({ setNewsRows, setRankingRows }) {
  const lifecycle = new AbortController();
  const downloads = new Map();
  const portalTitle = document.title;
  let articleTitle;

  function listen(target, type, handler) {
    target.addEventListener(type, handler, { signal: lifecycle.signal });
  }

  const newsPanel = document.getElementById("news-panel");
  const allNews = document.getElementById("all-news");
  const allNewsTab = document.getElementById("news-tab-all");
  const rankPanel = document.getElementById("rank-panel");
  const detailDialog = document.getElementById("detail");
  const detailTitle = document.getElementById("detail-title");
  const accountState = document.getElementById("account-state");
  const accountToggle = document.getElementById("account-toggle");
  const accountFields = document.getElementById("account-fields");
  const portalMember = document.getElementById("portal-member");
  const bulletin = document.getElementById("bulletin");

  let activeNews = "all";
  let expandedNews = false;
  let signedIn = false;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function makeButton(label, options = {}) {
    const button = element("button", options.className, label);
    button.type = "button";
    if (options.detail) button.dataset.detail = options.detail;
    if (options.action) button.dataset.action = options.action;
    return button;
  }

  function articleControl(entry, className) {
    if (!bulletin) return makeButton(undefined, { className, detail: entry.id });
    const link = element("a", className);
    link.href = "#article/" + entry.id;
    return link;
  }

  function renderNews() {
    setNewsRows(getNewsRows(activeNews, expandedNews));
    allNews.textContent = expandedNews ? "最新8件へ" : (activeNews === "all" ? "一覧を見る" : "全件一覧へ");
    allNews.setAttribute("aria-expanded", String(expandedNews));
  }

  function connectTabs(list, panel, onChange) {
    const tabs = Array.from(list.querySelectorAll("button[role='tab']"));
    function activate(tab) {
      for (const item of tabs) {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
      }
      panel.setAttribute("aria-labelledby", tab.id);
      onChange(tab);
    }

    for (const tab of tabs) listen(tab, "click", () => activate(tab));
    listen(list, "keydown", (event) => {
      const current = tabs.indexOf(event.target);
      if (current < 0) return;
      let next;
      switch (event.key) {
        case "ArrowLeft": next = (current - 1 + tabs.length) % tabs.length; break;
        case "ArrowRight": next = (current + 1) % tabs.length; break;
        case "Home": next = 0; break;
        case "End": next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    });
    return activate;
  }

  const chooseNews = connectTabs(document.querySelector(".news-tabs"), newsPanel, (tab) => {
    activeNews = tab.dataset.news;
    expandedNews = false;
    renderNews();
  });
  const chooseRankings = connectTabs(document.querySelector(".rank-tabs"), rankPanel, (tab) => {
    setRankingRows(getRankingRows(tab.dataset.rank));
  });

  const campaignPanel = document.getElementById("campaign-panel");
  const verticalCampaign = campaignPanel.closest(".campaign").dataset.slideAxis === "y";
  const campaignTranslation = verticalCampaign ? "translateY" : "translateX";
  const campaignTabList = document.querySelector(".campaign-tabs");
  const campaignTabs = Array.from(campaignTabList.querySelectorAll("button"));
  const campaignSlides = Array.from(campaignPanel.querySelectorAll(".campaign-slide"));
  const campaignRotation = document.querySelector(".campaign-rotation");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentCampaign = 0;
  let campaignPaused = false;
  let campaignTimer;
  const campaignAnimations = [];

  function cancelCampaignAnimations() {
    for (const animation of campaignAnimations) animation.cancel();
    campaignAnimations.length = 0;
  }

  function scheduleCampaign() {
    if (lifecycle.signal.aborted) return;
    window.clearTimeout(campaignTimer);
    if (campaignPaused || document.hidden || detailDialog.open || (bulletin && !bulletin.hidden) ||
        campaignPanel.matches(":hover, :focus-within") || campaignTabList.matches(":focus-within")) return;

    campaignTimer = window.setTimeout(() => {
      chooseCampaign(campaignTabs[(currentCampaign + 1) % campaignTabs.length]);
    }, verticalCampaign ? 6000 : 5500);
  }

  const chooseCampaign = connectTabs(campaignTabList, campaignPanel, (tab) => {
    const next = campaignTabs.indexOf(tab);
    if (next !== currentCampaign) {
      cancelCampaignAnimations();
      const outgoing = campaignSlides[currentCampaign];
      const incoming = campaignSlides[next];
      const direction = next === (currentCampaign + 1) % campaignSlides.length ? 1 : -1;
      outgoing.removeAttribute("data-active");
      outgoing.inert = true;
      incoming.setAttribute("data-active", "");
      incoming.inert = false;
      currentCampaign = next;

      if (!reducedMotion.matches) {
        const options = verticalCampaign
          ? { duration: 500, easing: "cubic-bezier(.165, .84, .44, 1)" }
          : { duration: 620, easing: "ease-in-out" };
        const outgoingMotion = {
          visibility: ["visible", "visible"],
          transform: [`${campaignTranslation}(0)`, `${campaignTranslation}(${-direction * 100}%)`],
        };
        if (verticalCampaign) {
          outgoingMotion.zIndex = ["1", "1"];
        } else {
          campaignAnimations.push(incoming.animate({
            transform: [`${campaignTranslation}(${direction * 100}%)`, `${campaignTranslation}(0)`],
          }, options));
        }
        campaignAnimations.push(outgoing.animate(outgoingMotion, options));
      }
    }
    scheduleCampaign();
  });

  function setCampaignPaused(paused) {
    campaignPaused = paused;
    const label = paused ? "自動切り替えを再生" : "自動切り替えを一時停止";
    campaignRotation.textContent = paused ? "▶" : "Ⅱ";
    campaignRotation.setAttribute("aria-label", label);
    campaignRotation.title = label;
    scheduleCampaign();
  }

  listen(campaignRotation, "click", () => setCampaignPaused(!campaignPaused));
  listen(campaignPanel, "pointerenter", scheduleCampaign);
  listen(campaignPanel, "pointerleave", scheduleCampaign);
  for (const region of [campaignPanel, campaignTabList]) {
    listen(region, "focusin", scheduleCampaign);
    listen(region, "focusout", () => queueMicrotask(scheduleCampaign));
  }
  listen(document, "visibilitychange", scheduleCampaign);
  listen(detailDialog, "close", scheduleCampaign);
  listen(reducedMotion, "change", (event) => setCampaignPaused(event.matches));

  listen(allNews, "click", () => {
    if (activeNews !== "all") chooseNews(allNewsTab);
    expandedNews = !expandedNews;
    renderNews();
  });

  function updateAccount() {
    accountState.textContent = signedIn ? "RELAY_GUEST でログイン中" : "ゲストIDでログインできます";
    accountFields.hidden = signedIn;
    accountToggle.textContent = signedIn ? "ログアウト" : "ログイン";
    const accountLink = accountToggle.parentElement.querySelector(".small-link");
    accountLink.textContent = signedIn ? "メンバー情報を見る" : "無料会員登録はこちら";
    if (portalMember) portalMember.textContent = signedIn ? "メンバー情報" : "無料会員登録";
  }

  listen(accountToggle, "click", () => {
    signedIn = !signedIn;
    updateAccount();
  });

  function getDetail(id) {
    if (id === "register" && signedIn) {
      return {
        title: "メンバー情報", meta: "ログイン中", body: ["メンバーID　RELAY_GUEST"],
        actions: [{ label: "ゲーム起動画面へ", detail: "launcher" }],
      };
    }
    if (id === "launcher") {
      return signedIn ? {
        title: "ゲーム起動画面",
        meta: "ログイン中 / RELAY_GUEST",
        body: ["JP-01、JP-02 ともに稼働中です。", "ローカル版には、この起動画面までを収録しています。"],
        actions: [{ label: "セットアップガイド", detail: "download" }],
      } : {
        title: "ゲームスタート",
        meta: "メンバーログイン",
        body: ["起動にはメンバーログインが必要です。ローカル版のゲストIDでログインします。"],
        actions: [{ label: "ゲストでログイン", action: "login-launcher" }],
      };
    }
    const article = articles.find((entry) => entry.id === id);
    if (article) return { ...article, meta: categories[article.type] + " / " + displayDate(article.date) };
    return detailPages[id];
  }

  function renderArticleBody(body, entry) {
    body.replaceChildren(...entry.body.map((line) => element("p", "", line)));
    if (entry.facts) {
      const facts = element("dl", "bulletin-facts");
      for (const [label, value] of entry.facts) {
        facts.append(element("dt", "", label), element("dd", "", value));
      }
      body.append(facts);
    }
    if (entry.rewards) {
      const rewards = element("ul", "bulletin-rewards");
      for (const id of entry.rewards) {
        const item = element("li");
        const button = makeButton(undefined, { detail: id });
        const thumb = element("span", "item-thumb " + id);
        thumb.setAttribute("aria-hidden", "true");
        button.append(thumb, element("span", "", detailPages[id].title));
        item.append(button);
        rewards.append(item);
      }
      body.append(rewards);
    }
    if (entry.note) body.append(element("p", "bulletin-note", entry.note));
    if (entry.related) {
      const links = element("ul", "bulletin-related");
      for (const id of entry.related) {
        const related = articles.find((article) => article.id === id);
        const item = element("li");
        const link = articleControl(related, "bulletin-link");
        link.textContent = related.title;
        item.append(link);
        links.append(item);
      }
      body.append(element("h3", "related-heading", "関連のお知らせ"), links);
    }
  }

  function connectArticleNavigation() {
    const homeSections = Array.from(bulletin.parentElement.children).filter((node) => node !== bulletin);
    const title = document.getElementById("bulletin-title");
    const date = document.getElementById("bulletin-date");
    const kind = document.getElementById("bulletin-kind");
    const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
    let returnLink;

    listen(document, "click", (event) => {
      const link = event.target.closest?.("a[href^='#article/']");
      if (bulletin.hidden && link) returnLink = link;
    });

    function displayRoute() {
      const hash = window.location.hash;
      const entry = hash.startsWith("#article/") && articles.find((article) => "#article/" + article.id === hash);
      const leavingArticle = articleTitle !== undefined && !entry;
      const navHash = entry ? "#news" : (hash || "#top");
      for (const link of navLinks) {
        const current = link.hash === navHash;
        link.classList.toggle("is-current", current);
        if (current) link.setAttribute("aria-current", navHash === "#top" ? "page" : "location");
        else link.removeAttribute("aria-current");
      }
      for (const section of homeSections) section.hidden = Boolean(entry);
      bulletin.hidden = !entry;
      articleTitle = entry ? entry.title + "｜STRIKE RELAY" : undefined;
      document.title = articleTitle ?? portalTitle;

      if (entry) {
        kind.textContent = categories[entry.type];
        kind.dataset.kind = entry.type;
        date.dateTime = entry.date;
        date.textContent = displayDate(entry.date);
        title.textContent = entry.title;
        renderArticleBody(document.getElementById("bulletin-copy"), entry);
        title.focus({ preventScroll: true });
        const top = bulletin.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight / 2) bulletin.scrollIntoView();
      } else if (leavingArticle) {
        const target = hash && document.getElementById(hash.slice(1));
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView();
        } else if (returnLink && returnLink.isConnected) {
          returnLink.focus({ preventScroll: true });
        }
        returnLink = undefined;
      }
      scheduleCampaign();
    }

    listen(window, "hashchange", displayRoute);
    displayRoute();
  }

  function showDetail(id) {
    const page = getDetail(id);
    if (!page) return;
    document.getElementById("detail-meta").textContent = page.meta;
    detailTitle.textContent = page.title;
    const body = document.getElementById("detail-body");
    if (page.type) renderArticleBody(body, page);
    else body.replaceChildren(...page.body.map((line) => element("p", "", line)));
    if (id.startsWith("item-")) {
      const thumb = element("span", "item-thumb detail-thumb " + id);
      thumb.setAttribute("aria-hidden", "true");
      body.prepend(thumb);
    }
    if (page.list) {
      const list = element("ol", "guide-steps");
      list.append(...page.list.map((line) => element("li", "", line)));
      body.append(list);
    }
    if (page.links) {
      const links = element("p", "credit-links");
      for (const source of page.links) {
        const link = element("a", "", source.label);
        link.href = source.url;
        links.append(link);
      }
      body.append(links);
    }
    const actions = document.getElementById("detail-actions");
    actions.replaceChildren(...(page.actions ?? []).map((action) => makeButton(action.label, { ...action, className: "metal-button" })));
    if (!detailDialog.open) detailDialog.showModal();
    detailTitle.focus();
    scheduleCampaign();
  }

  function downloadGuide() {
    const guide = [
      "STRIKE RELAY セットアップガイド（サンプル）",
      "",
      "1. 左のメンバーログイン欄で「ログイン」を押します。ゲストIDは入力済みです。",
      "2. RELAY_GUEST でログイン中と表示されたら、GAME START を押します。",
      "3. JP-01、JP-02のサーバー情報を確認します。",
      "",
      "このガイドは架空のオンラインゲームの画面見本です。",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", guide], { type: "text/plain;charset=utf-8" }));
    const link = element("a");
    link.href = url;
    link.download = "strike-relay-setup-sample.txt";
    document.body.append(link);
    link.click();
    link.remove();
    const timer = window.setTimeout(() => {
      URL.revokeObjectURL(url);
      downloads.delete(url);
    }, 1000);
    downloads.set(url, timer);
  }

  listen(document, "click", (event) => {
    const button = event.target.closest?.("button[data-detail], button[data-action]");
    if (!button) return;
    if (button.dataset.detail) {
      showDetail(button.dataset.detail);
      return;
    }
    if (button.dataset.action === "download-guide") {
      downloadGuide();
      return;
    }
    signedIn = true;
    updateAccount();
    if (button.dataset.action === "login-launcher") showDetail("launcher");
    else {
      detailDialog.close();
      accountToggle.focus();
    }
  });

  chooseNews(allNewsTab);
  chooseRankings(document.getElementById("rank-tab-players"));
  updateAccount();
  for (const [index, slide] of campaignSlides.entries()) {
    slide.toggleAttribute("data-active", index === 0);
    slide.inert = index !== 0;
  }
  chooseCampaign(campaignTabs[0]);
  if (bulletin) connectArticleNavigation();
  setCampaignPaused(reducedMotion.matches);

  return () => {
    lifecycle.abort();
    window.clearTimeout(campaignTimer);
    cancelCampaignAnimations();
    for (const [url, timer] of downloads) {
      window.clearTimeout(timer);
      URL.revokeObjectURL(url);
    }
    downloads.clear();

    if (detailDialog.open) detailDialog.close();
    if (articleTitle !== undefined && document.title === articleTitle) {
      document.title = portalTitle;
    }
  };
}
