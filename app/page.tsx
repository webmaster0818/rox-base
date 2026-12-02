import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE, PLANNED, OFFICIAL_JP, OFFICIAL_GLOBAL } from "./lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      {/* ヒーロー */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <p className="eyebrow">HYROX INFORMATION PORTAL</p>
          <h1 className="mt-3 text-3xl sm:text-5xl leading-tight">
            HYROX（ハイロックス）のことを、
            <br className="hidden sm:block" />
            出典と確認日つきで調べられる場所に。
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
            {SITE_NAME} は、HYROXの競技内容・部門・大会日程・エントリー方法・トレーニングできるジムをまとめている{SITE_TAGLINE}です。
            掲載する内容は、公式サイトや各ジム・大会の公式ページで確認できた範囲だけにし、どこで確認したのか（出典）と、いつ確認したのか（確認日）を必ず書きます。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/verification-policy/" className="btn-blue">
              情報の確認方法を見る
            </Link>
            <Link href="/about/" className="btn-outline">
              運営者情報
            </Link>
          </div>
        </div>
      </section>

      {/* 公式ではないことの説明 */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="notice p-5 sm:p-6">
          <h2 className="text-lg rule-blue">当サイトは公式サイトではありません</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            {SITE_NAME} はHYROXおよびその運営会社とは関係のない、独自に運営している情報サイトです。
            大会の申込・受付・問い合わせの窓口ではありません。申込や公式の発表は、かならず公式サイトをご確認ください。
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <a href={OFFICIAL_JP} target="_blank" rel="noopener noreferrer" className="underline text-blue">
                HYROX Japan 公式サイト
              </a>
            </li>
            <li>
              <a href={OFFICIAL_GLOBAL} target="_blank" rel="noopener noreferrer" className="underline text-blue">
                HYROX グローバル公式サイト
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* 掲載の方針 */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <p className="eyebrow">EDITORIAL POLICY</p>
        <h2 className="mt-2 text-2xl rule-blue">掲載するときに守っていること</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "出典を書く",
              d: "数字や条件は、公式サイトなど確認できた場所へのリンクを添えて掲載します。",
            },
            {
              t: "確認日を書く",
              d: "いつ時点の情報かを明記します。古くなった情報は、確認し直してから書き換えます。",
            },
            {
              t: "確認できないことは書かない",
              d: "公式に記載がない項目は、推測で埋めず「記載なし」と書きます。",
            },
            {
              t: "体験談を作らない",
              d: "出典のない口コミ・評価点・体験談は掲載しません。引用するときは出典を示します。",
            },
          ].map((c) => (
            <div key={c.t} className="card p-5">
              <h3 className="text-base">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">
          くわしい手順は
          <Link href="/verification-policy/" className="underline text-blue mx-1">
            情報の確認方法
          </Link>
          にまとめています。
        </p>
      </section>

      {/* これから公開するもの */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <p className="eyebrow">COMING SOON</p>
        <h2 className="mt-2 text-2xl rule-blue">これから公開するページ</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          現在、下記の内容を公式サイトおよび各ジム・大会の公式ページで1件ずつ確認しています。
          確認が取れたものから順に公開します。確認が取れていない段階で、それらしい数字を先に出すことはしません。
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="table-spec">
            <thead>
              <tr>
                <th>ページ</th>
                <th>掲載する内容</th>
                <th>状態</th>
              </tr>
            </thead>
            <tbody>
              {PLANNED.map((p) => (
                <tr key={p.label}>
                  <td className="font-bold whitespace-nowrap">{p.label}</td>
                  <td>{p.detail}</td>
                  <td className="whitespace-nowrap">
                    <span className="tag tag--muted">準備中</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
