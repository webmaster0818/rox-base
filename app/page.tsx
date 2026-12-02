import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE, PLANNED, OFFICIAL_JP, OFFICIAL_GLOBAL } from "./lib/site";
import { GYMS, PREFS, TIERS, AREA_MIN } from "./lib/gyms";
import { RACES } from "./lib/races";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // 数字はすべて掲載データから数える（手で書かない）
  const areaPrefs = PREFS.filter((p) => p.count >= AREA_MIN);
  const otherPrefCount = PREFS.length - areaPrefs.length;
  const tierCounts = TIERS.map((t) => ({
    ...t,
    count: GYMS.filter((g) => g.tier === t.key).length,
  }));
  // trial は公式サイトの記載をそのまま入れた自由文なので、先頭の語で数える
  const trialCount = GYMS.filter((g) => g.trial.startsWith("体験")).length;
  const visitorOnlyCount = GYMS.filter((g) => g.trial.startsWith("ビジター")).length;
  const trialNoneCount = GYMS.filter((g) => g.trial.startsWith("なし")).length;
  const trialUnknownCount = GYMS.filter((g) => g.trial.startsWith("記載なし")).length;
  const checkedDate = GYMS[0]?.checked ?? "";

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
            <Link href="/gyms/" className="btn-blue">
              ジムを探す（全国{GYMS.length}施設）
            </Link>
            <Link href="/verification-policy/" className="btn-outline">
              情報の確認方法を見る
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

      {/* ジムを探す（公開済みのセクション） */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <p className="eyebrow">GYM DIRECTORY</p>
        <h2 className="mt-2 text-2xl rule-blue">HYROXのトレーニングができるジムを探す</h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
          全国{GYMS.length}施設を{PREFS.length}都道府県で掲載しています。
          各施設のページには、公式サイトに書かれている内容の引用・その出典リンク・確認した日・所在地・体験の有無・料金・設備をまとめています
          （{checkedDate}確認）。公式に書かれていない項目は、推測で埋めずに「記載なし」と書いています。
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {tierCounts.map((t) => (
            <div key={t.key} className="card p-5">
              <p className="text-2xl font-bold text-blue">{t.count}</p>
              <h3 className="mt-1 text-base">{t.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-8 text-base">都道府県から探す</h3>
        <p className="mt-2 text-sm text-ink-soft">
          掲載が{AREA_MIN}件以上ある{areaPrefs.length}都府県は、まとめたページを用意しています。
          ほかの{otherPrefCount}道県（各{AREA_MIN - 1}件以下）は、
          <Link href="/gyms/" className="underline text-blue mx-1">
            ジム一覧
          </Link>
          の表からお探しください。地名だけを差し替えたページは作っていません。
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {areaPrefs.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/gyms/area/${p.slug}/`}
                className="inline-flex items-center gap-1 rounded border border-line bg-white px-3 py-1.5 text-sm hover:border-blue"
              >
                {p.ja}
                <span className="text-muted">{p.count}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="notice mt-6 p-5">
          <p className="text-sm leading-relaxed text-ink-soft">
            口コミ・星の評価は掲載していません。当サイトは利用者の投稿を受け付けていないため、点数を付けられる根拠を持っていないからです。
            体験の受付があると公式に書かれている施設は{trialCount}件、ビジター利用のみの記載が{visitorOnlyCount}件、
            体験なしと書かれているのが{trialNoneCount}件、記載が見つからなかったのが{trialUnknownCount}件です。
            申し込みの前に、料金や受付状況をかならず各施設の公式サイトでご確認ください。当サイトは予約・問い合わせの窓口ではありません。
          </p>
          <p className="mt-4">
            <Link href="/gyms/" className="btn-blue">
              ジム一覧を見る
            </Link>
          </p>
        </div>
      </section>

      {/* 大会日程（公開済みのセクション） */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <p className="eyebrow">RACE SCHEDULE</p>
        <h2 className="mt-2 text-2xl rule-blue">日本の大会日程</h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
          日本で開催されるHYROXの大会を{RACES.length}件まとめています。開催日・会場・参加区分に、
          出どころのページへのリンクと確認した日を付けました。
          <strong>出どころが主催の発表か、ジムや媒体の記事かも分けて書いています。</strong>
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="table-spec">
            <thead>
              <tr>
                <th>大会</th>
                <th>開催日</th>
                <th>会場</th>
              </tr>
            </thead>
            <tbody>
              {RACES.map((r) => (
                <tr key={r.id}>
                  <td className="whitespace-nowrap">{r.name}</td>
                  <td>{r.date.split("※")[0].split("［")[0]}</td>
                  <td>{r.venue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5">
          <Link href="/races/" className="btn-outline">
            大会日程の詳細と出典を見る
          </Link>
        </p>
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
