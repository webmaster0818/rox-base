import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { SITE_NAME, OPERATOR, OFFICIAL_JP } from "../lib/site";

export const metadata: Metadata = {
  title: "運営者情報",
  description: `${SITE_NAME}の運営者情報です。運営会社、サイトの位置づけ（公式サイトではないこと）、掲載の基準、広告（PR）の開示、免責事項をご案内します。`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: "運営者情報" }]} />
      <h1 className="mt-4 text-3xl rule-blue">運営者情報</h1>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
        {SITE_NAME} の運営会社と、当サイトがどのような立場で情報を掲載しているかをご案内します。
      </p>

      <h2 className="mt-10 text-xl rule-blue">運営会社</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="table-spec">
          <tbody>
            <tr>
              <th>サイト名</th>
              <td>{SITE_NAME}（rox-base.com）</td>
            </tr>
            <tr>
              <th>運営会社</th>
              <td>{OPERATOR}</td>
            </tr>
            <tr>
              <th>所在地</th>
              <td>東京都渋谷区</td>
            </tr>
            <tr>
              <th>事業内容</th>
              <td>Webメディアの企画・運営</td>
            </tr>
            <tr>
              <th>お問い合わせ</th>
              <td>
                <Link href="/contact/" className="underline text-blue">
                  お問い合わせ
                </Link>
                をご覧ください
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl rule-blue">当サイトの位置づけ</h2>
      <div className="notice mt-4 p-5">
        <p className="text-sm leading-relaxed">
          {SITE_NAME} は、HYROXおよびその運営会社とは関係のない、独自に運営している情報サイトです。
          大会の主催者・公式窓口ではなく、エントリーの受付や問い合わせの代行は行っていません。
          公式の発表・申込は
          <a href={OFFICIAL_JP} target="_blank" rel="noopener noreferrer" className="underline mx-1">
            HYROX Japan公式サイト
          </a>
          をご確認ください。
        </p>
      </div>

      <h2 className="mt-10 text-xl rule-blue">掲載の基準</h2>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
        <li>
          <strong className="text-ink">出典を示します。</strong>
          競技の条件、料金、日程、ジムの情報などは、公式サイトなど確認できた場所へのリンクを添えて掲載します。
        </li>
        <li>
          <strong className="text-ink">確認日を書きます。</strong>
          いつ時点の情報かを明記します。内容が変わっていた場合は、確認し直したうえで書き換えます。
        </li>
        <li>
          <strong className="text-ink">確認できないことは書きません。</strong>
          公式に記載のない項目は、推測で埋めずに「記載なし」と書きます。
        </li>
        <li>
          <strong className="text-ink">体験談・評価点を作りません。</strong>
          出典のない口コミ、当サイトが実施していないアンケートや調査の結果は掲載しません。
        </li>
      </ul>
      <p className="mt-4 text-sm text-muted">
        手順のくわしい内容は
        <Link href="/verification-policy/" className="underline text-blue mx-1">
          情報の確認方法
        </Link>
        にまとめています。
      </p>

      <h2 className="mt-10 text-xl rule-blue">広告（PR）の開示</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトには、広告（アフィリエイトプログラム）を利用したリンクを掲載する場合があります。
        その場合は、広告であることがわかる表記を行います。
        広告の有無によって、掲載するジムや大会の順番・評価を変えることはしません。
      </p>

      <h2 className="mt-10 text-xl rule-blue">免責事項</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        掲載内容は確認した時点のものであり、その後に変更される場合があります。
        エントリー・入会・購入などの前には、かならず各公式サイトで最新の内容をご確認ください。
        当サイトの情報を利用したことで生じた損害について、当社は責任を負いかねます。
      </p>
      <p className="mt-6 text-xs text-muted">最終更新：2026年12月2日</p>
    </main>
  );
}
