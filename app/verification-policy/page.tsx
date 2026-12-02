import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { SITE_NAME } from "../lib/site";

export const metadata: Metadata = {
  title: "情報の確認方法",
  description: `${SITE_NAME}が掲載する情報を、どこで・どのように確認しているかをまとめたページです。出典の示し方、確認日の扱い、掲載しないものを公開しています。`,
  alternates: { canonical: "/verification-policy/" },
};

export default function VerificationPolicy() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: "情報の確認方法" }]} />
      <h1 className="mt-4 text-3xl rule-blue">情報の確認方法</h1>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
        {SITE_NAME} が掲載している内容を、どこで・どのように確認しているかをまとめています。
        読んだ方が同じ手順で確かめ直せる状態にしておくための公開です。
      </p>

      <h2 className="mt-10 text-xl rule-blue">1. 何を一次情報として扱うか</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="table-spec">
          <thead>
            <tr>
              <th>掲載する内容</th>
              <th>確認する場所</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>競技の内容・部門・規定</th>
              <td>HYROXの公式サイト</td>
            </tr>
            <tr>
              <th>大会の日程・会場・申込先</th>
              <td>大会の公式ページ、主催者の発表</td>
            </tr>
            <tr>
              <th>ジムの所在地・料金・提供内容</th>
              <td>各ジムの公式サイト、公式が出している案内</td>
            </tr>
            <tr>
              <th>法令・公的な制度</th>
              <td>官公庁などの公式ページ</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        まとめサイト・個人のブログ・SNSの投稿は、事実の出典としては使いません。
      </p>

      <h2 className="mt-10 text-xl rule-blue">2. 出典と確認日の書き方</h2>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
        <li>数字や条件を書くときは、確認した場所へのリンクを添えます。</li>
        <li>「2026年12月2日確認」のように、いつ時点の情報かを書きます。</li>
        <li>
          確認日を更新するのは、その項目を実際に見直したときだけです。見直していない項目の日付だけを新しくすることはしません。
        </li>
      </ul>

      <h2 className="mt-10 text-xl rule-blue">3. 確認できなかったときの書き方</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        公式に記載がない項目は、空欄にするか「記載なし」と書きます。
        他のジムや大会の例から推測して埋めることはしません。
        公式サイトが一時的に表示できない場合は、その旨と、前回確認できた日を書きます。
      </p>

      <h2 className="mt-10 text-xl rule-blue">4. 掲載しないもの</h2>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
        <li>出典のない口コミ・体験談・評価点</li>
        <li>当サイトが実施していないアンケートや調査の結果</li>
        <li>実在しない人物のプロフィール、監修者の表示</li>
        <li>公式に記載のない料金・日程・条件</li>
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        第三者が公開しているクチコミの点数や件数を紹介する場合は、どのサービスのどのページで、いつ確認したものかを示します。
        クチコミの本文そのものは、権利の関係から転載しません。
      </p>

      <h2 className="mt-10 text-xl rule-blue">5. 間違いを見つけた場合</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        掲載内容に誤りを見つけられた場合は
        <Link href="/contact/" className="underline text-blue mx-1">
          お問い合わせ
        </Link>
        からお知らせください。確認のうえ、修正します。
      </p>
      <p className="mt-6 text-xs text-muted">最終更新：2026年12月2日</p>
    </main>
  );
}
