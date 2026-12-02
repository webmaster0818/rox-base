import Link from "next/link";
import { SITE_NAME, OPERATOR, OFFICIAL_JP } from "../lib/site";

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "サイトについて",
    links: [
      { href: "/about/", label: "運営者情報" },
      { href: "/verification-policy/", label: "情報の確認方法" },
      { href: "/contact/", label: "お問い合わせ" },
    ],
  },
  {
    title: "規約",
    links: [
      { href: "/terms/", label: "利用規約" },
      { href: "/privacy/", label: "プライバシーポリシー" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer mt-20 text-paper">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2">
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="display text-sm tracking-widest text-white/90 mb-3">{c.title}</p>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="footer-link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[12px] leading-relaxed text-white/55 space-y-2">
          <p>
            当サイトはHYROXおよびその運営会社とは関係のない、独自に運営する情報サイトです。公式の情報は
            <a href={OFFICIAL_JP} target="_blank" rel="noopener noreferrer" className="underline">
              HYROX Japan公式サイト
            </a>
            をご確認ください。
          </p>
          <p>
            掲載内容は各ジム・大会の公式サイトなどで確認した時点の情報です。申込の前に必ず公式サイトで最新の内容をご確認ください。
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_NAME}（{OPERATOR}）
          </p>
        </div>
      </div>
    </footer>
  );
}
