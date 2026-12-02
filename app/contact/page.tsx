import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { SITE_NAME, OFFICIAL_JP } from "../lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: `${SITE_NAME}へのお問い合わせについてご案内します。大会・エントリーに関するお問い合わせは公式サイトの窓口をご利用ください。`,
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: "お問い合わせ" }]} />
      <h1 className="mt-4 text-3xl rule-blue">お問い合わせ</h1>

      <div className="notice-signal mt-6 p-5">
        <h2 className="text-lg">大会・エントリーについてのお問い合わせ</h2>
        <p className="mt-3 text-sm leading-relaxed">
          {SITE_NAME} は大会の主催者ではありません。エントリー、参加資格、当日の運営に関するお問い合わせには
          お答えできませんので、
          <a href={OFFICIAL_JP} target="_blank" rel="noopener noreferrer" className="underline mx-1">
            HYROX Japan公式サイト
          </a>
          の窓口をご利用ください。
        </p>
      </div>

      <h2 className="mt-10 text-xl rule-blue">当サイトへのお問い合わせ</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        掲載内容の誤りのご指摘、掲載内容の修正・削除のご依頼、取材・掲載に関するご連絡を承ります。
      </p>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        お問い合わせ窓口は現在準備中です。実在しない窓口を掲載することはせず、
        正式な連絡手段が整い次第、本ページでご案内します。
      </p>

      <h2 className="mt-10 text-xl rule-blue">掲載されているジム・大会の運営者の方へ</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        掲載内容は、公開されている公式サイトの記載にもとづいて作成しています（
        <Link href="/verification-policy/" className="underline text-blue">
          情報の確認方法
        </Link>
        ）。内容に誤りがある場合や、掲載を希望されない場合は、上記の窓口が整い次第ご連絡ください。確認のうえ対応します。
      </p>
      <p className="mt-6 text-xs text-muted">最終更新：2026年12月2日</p>
    </main>
  );
}
