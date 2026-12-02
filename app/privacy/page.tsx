import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { SITE_NAME, OPERATOR } from "../lib/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: `${SITE_NAME}のプライバシーポリシーです。アクセス解析、広告（アフィリエイトプログラム）、Cookieの取り扱いについて説明しています。`,
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: "プライバシーポリシー" }]} />
      <h1 className="mt-4 text-3xl rule-blue">プライバシーポリシー</h1>
      <p className="mt-5 text-sm leading-relaxed text-ink-soft">
        {OPERATOR}（以下「当社」）は、{SITE_NAME}（以下「当サイト」）における利用者の情報の取り扱いについて、
        以下のとおり定めます。
      </p>

      <h2 className="mt-10 text-xl rule-blue">取得する情報</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトは、閲覧のみであれば氏名・住所・電話番号などの個人情報の入力を求めていません。
        アクセス状況の把握のため、閲覧されたページ、ブラウザの種類、参照元などの情報を取得する場合があります。
      </p>

      <h2 className="mt-10 text-xl rule-blue">アクセス解析ツール</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトでは、サイトの改善のためにアクセス解析ツールを利用する場合があります。
        これらのツールはCookieを使用して情報を収集しますが、個人を特定する情報は含まれません。
        収集を希望されない場合は、ブラウザの設定でCookieを無効にすることで拒否できます。
      </p>

      <h2 className="mt-10 text-xl rule-blue">広告（アフィリエイトプログラム）について</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトは、広告（アフィリエイトプログラム）を利用する場合があります。
        広告配信事業者が、利用者の興味に応じた広告を表示するためにCookieを使用することがあります。
        広告を掲載する場合は、広告であることがわかる表記を行います。
      </p>

      <h2 className="mt-10 text-xl rule-blue">第三者への提供</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当社は、法令にもとづく場合を除き、取得した情報を本人の同意なく第三者に提供することはありません。
      </p>

      <h2 className="mt-10 text-xl rule-blue">お問い合わせ</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        本ポリシーに関するお問い合わせは
        <Link href="/contact/" className="underline text-blue mx-1">
          お問い合わせ
        </Link>
        をご覧ください。
      </p>

      <h2 className="mt-10 text-xl rule-blue">改定について</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        本ポリシーの内容は、必要に応じて変更することがあります。変更後の内容は当サイトに掲載した時点で効力を生じます。
      </p>
      <p className="mt-6 text-xs text-muted">制定日：2026年12月2日</p>
    </main>
  );
}
