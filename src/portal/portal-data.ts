export const categories = {
  notice: "お知らせ",
  update: "アップデート",
  event: "イベント",
  maintenance: "メンテナンス",
};

type NewsCategory = keyof typeof categories;

export type DetailId =
  | "credits"
  | "item-goggles"
  | "item-boost"
  | "item-supply"
  | "register"
  | "launcher"
  | "guide"
  | "download"
  | "support"
  | "clan-board"
  | "clan-brass"
  | "clan-north"
  | "clan-relay";

export type DetailAction =
  | { label: string; detail: DetailId }
  | { label: string; action: "login" | "login-launcher" | "download-guide" };

export type Article = {
  id: string;
  type: NewsCategory;
  date: string;
  isNew?: boolean;
  title: string;
  body: readonly string[];
  facts?: readonly (readonly [label: string, value: string])[];
  rewards?: readonly Extract<DetailId, "item-goggles" | "item-boost" | "item-supply">[];
  note?: string;
  related?: readonly string[];
};

type DetailPage = {
  title: string;
  meta: string;
  body: readonly string[];
  list?: readonly string[];
  links?: readonly { label: string; url: string }[];
  actions?: readonly DetailAction[];
};

const articles: readonly Article[] = [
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
} as const;

const detailPages: Record<DetailId, DetailPage> = {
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
  launcher: {
    title: "ゲームスタート",
    meta: "メンバーログイン",
    body: ["起動にはメンバーログインが必要です。ローカル版のゲストIDでログインします。"],
    actions: [{ label: "ゲストでログイン", action: "login-launcher" }],
  },
  guide: { title: "はじめての方へ", meta: "プレイガイド", body: ["はじめてログインされる方は、次の手順でお進みください。"], list: ["メンバーログイン欄の「ログイン」を押します。ゲストIDは入力済みです。", "自分のIDが表示されたら、その上の GAME START を押します。", "起動画面にログインIDとサーバーの稼働状況が表示されます。"], actions: [{ label: "セットアップガイドを開く", detail: "download" }] },
  download: { title: "ゲームダウンロード", meta: "プレイの準備", body: ["ローカル版では、ログインから起動画面までの手順をテキストで保存できます。ゲーム本体の配布はありません。"], actions: [{ label: "セットアップガイドを保存（TXT）", action: "download-guide" }] },
  support: { title: "よくある質問", meta: "サポート", body: ["Q. 初回のログインに使うIDは？", "A. ローカル版のゲストIDは「RELAY_GUEST」です。左のログインボタンを押してお進みください。", "Q. 定期メンテナンスはいつですか？", "A. 毎週水曜日の10:00～13:00です。終了時刻に変更があった場合は、新着情報でお知らせします。"] },
  "clan-board": { title: "クラン募集掲示板", meta: "コミュニティ", body: ["プレイする曜日・時間帯や募集条件を見て、一緒に遊ぶクランを探せます。"], actions: [{ label: "BRASS OWLS", detail: "clan-brass" }, { label: "NORTH PIER", detail: "clan-north" }, { label: "RELAY 07", detail: "clan-relay" }] },
  "clan-brass": { title: "BRASS OWLS", meta: "クラン募集 / 2013.11.27", body: ["平日は22時ごろから3～4人で集まってます。始めたばかりの方もどうぞ。水曜と金曜は知り合いのクランと交流戦をしています。"] },
  "clan-north": { title: "NORTH PIER", meta: "クラン募集 / 2013.11.25", body: ["土曜21時からのクラン戦にあと2名募集します。活動はだいたい24時まで。まずは一緒に1戦いかがですか？"] },
  "clan-relay": { title: "RELAY 07", meta: "クラン募集 / 2013.11.22", body: ["夜に4人ほどで遊んでます。連絡はゲーム内チャットで。時間が合う日に顔を出してくれる方をお待ちしてます。"] },
};

const memberDetails: Partial<Record<DetailId, DetailPage>> = {
  register: {
    title: "メンバー情報",
    meta: "ログイン中",
    body: ["メンバーID　RELAY_GUEST"],
    actions: [{ label: "ゲーム起動画面へ", detail: "launcher" }],
  },
  launcher: {
    title: "ゲーム起動画面",
    meta: "ログイン中 / RELAY_GUEST",
    body: ["JP-01、JP-02 ともに稼働中です。", "ローカル版には、この起動画面までを収録しています。"],
    actions: [{ label: "セットアップガイド", detail: "download" }],
  },
};

export function displayDate(date: string) {
  return date.replaceAll("-", "/");
}

export function getArticle(id: string): Article | undefined {
  return articles.find((entry) => entry.id === id);
}

export function getNewsRows(filter: NewsCategory | "all" = "all", expanded = false) {
  const results = filter === "all" ? articles : articles.filter((entry) => entry.type === filter);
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

export function getRankingRows(type: keyof typeof rankings = "players") {
  return rankings[type];
}

export function getDetail(id: DetailId, signedIn: boolean): DetailPage {
  return (signedIn ? memberDetails[id] : undefined) ?? detailPages[id];
}
