// サイト共通定数 — ドメイン変更時はここ1箇所を直せば全ページに反映される
export const SITE_URL = "https://rox-base.com"; // 本番ドメイン（2026-12-02 取得）
export const SITE_NAME = "ROX BASE";
export const SITE_TAGLINE = "HYROX（ハイロックス）の情報ポータル";
export const OPERATOR = "株式会社MediaX";

// 公式サイト（当サイトは公式ではない。言及・リンクのみ行う）
export const OFFICIAL_JP = "https://hyroxjapan.com/ja/";
export const OFFICIAL_GLOBAL = "https://hyrox.com/";

// 当サイトが公式ではないことの開示文（全ページのヘッダー下に表示する）
export const DISCLOSURE =
  "当サイトはHYROXおよびその運営会社とは関係のない、独自に運営する情報サイトです。";

// ヘッダー・フッターに出すのは「公開済みのページだけ」。
// 準備中のセクションをリンクにすると404になるので、公開したらここに足す。
export const NAV: { href: string; label: string }[] = [
  { href: "/about/", label: "運営者情報" },
  { href: "/verification-policy/", label: "情報の確認方法" },
];

// 公開予定のセクション（トップページに文章として出す。リンクにはしない）
export const PLANNED: { label: string; detail: string }[] = [
  { label: "HYROXとは", detail: "競技の流れ、何をどの順番で行うのかを公式の記載にもとづいて整理します。" },
  { label: "8種目の解説", detail: "各種目の内容と重量区分を、部門ごとに分けてまとめます。" },
  { label: "部門（ディビジョン）", detail: "個人・ダブルス・リレーなどの違いと、選ぶときの考え方をまとめます。" },
  { label: "大会日程", detail: "日本国内および近隣の開催予定を、会場・日付・申込先の出典つきで掲載します。" },
  { label: "エントリー方法", detail: "申込の手順、必要なもの、締切の考え方をまとめます。" },
  { label: "トレーニング", detail: "種目ごとの練習方法と、本番までの組み立て方をまとめます。" },
  { label: "ジムを探す", detail: "HYROXのトレーニングができるジムを、所在地・料金・公式サイトの出典つきで掲載します。" },
  { label: "装備・シューズ", detail: "必要な装備と、選ぶときに確認する点をまとめます。" },
];
