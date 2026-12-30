#!/usr/bin/env python3
"""掲載している事実が、出典のページで今も同じか確かめる。

やることは2つ。
  1. 主催（Hybrid Fitness Racing HK Limited）の発表に新しいものが出ていないか
     → PR TIMES の企業RSS を見る。新しい大会・日程の変更はここに出る。
  2. いま載せている引用が、出典のページに今もそのまま書かれているか
     → 消えている／書き換わっていれば、公式側が更新した可能性がある。

公式サイト（hyrox.com・hyroxjapan.com）は robots.txt で自動取得を断っているため、
ここでは見ない。主催の発表・会場運営者・ジム・メディアの各ページだけを確認する。

使い方:
  python3 scripts/check_sources.py            # 確認して結果を表示
  python3 scripts/check_sources.py --save     # 既知のリリース一覧を更新する
"""
import argparse, json, re, sys, time, unicodedata
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATE = ROOT / "data" / "source-check-state.json"
RSS = "https://prtimes.jp/companyrdf.php?company_id=157719"  # 主催の発表
GAP = 3  # ページ取得の間隔（秒）
# 2026-12-30: 外部サイトの取得は polite.py を通す（robots確認・ブラウザを名乗らない・403/429/503/ボット画面で止める）
sys.path.insert(0, str(Path.home() / ".openclaw" / "workspace" / "tools"))
from polite import get as _polite_get


def fetch(url: str, timeout=30) -> str:
    return _polite_get(url, timeout=timeout, sleep=0)


def norm(s: str) -> str:
    """表記ゆれ（全角半角・空白）を吸収して突き合わせる。"""
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", s))


def page_text(html_src: str) -> str:
    h = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", html_src, flags=re.S)
    import html as H
    return H.unescape(re.sub("<[^>]+>", " ", h))


def load_races():
    """app/lib/races.ts から URL と引用の組を取り出す。"""
    ts = (ROOT / "app" / "lib" / "races.ts").read_text(encoding="utf-8")
    pairs = []
    # 主となる出典（sourceUrl と quote が別の行にある）
    for m in re.finditer(r'sourceUrl: "([^"]+)",\s*\n\s*quote: "((?:[^"\\]|\\.)*)"', ts):
        pairs.append((m.group(1), json.loads(f'"{m.group(2)}"')))
    # そのほかの出典（1行に url と text）
    for m in re.finditer(r'\{ url: "([^"]+)", text: "((?:[^"\\]|\\.)*)"', ts):
        pairs.append((m.group(1), json.loads(f'"{m.group(2)}"')))
    return pairs


def check_releases(save: bool):
    known = {}
    if STATE.exists():
        known = json.loads(STATE.read_text(encoding="utf-8")).get("releases", {})
    s = fetch(RSS)
    items = re.findall(
        r'<item[^>]*rdf:about="([^"]+)"[\s\S]*?<title>(.*?)</title>[\s\S]*?<dc:date>(.*?)</dc:date>', s)
    import html as H
    now = {u: {"title": H.unescape(t), "date": d[:10]} for u, t, d in items}
    new = [u for u in now if u not in known]
    print(f"■ 主催の発表（PR TIMES）: {len(now)}件 / 新着 {len(new)}件")
    for u in new:
        print(f"  ★新着 {now[u]['date']} {now[u]['title'][:70]}")
        print(f"        {u}")
    if save:
        STATE.parent.mkdir(exist_ok=True)
        STATE.write_text(json.dumps({"releases": now}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"  （{STATE.name} を更新しました）")
    return len(new)


def check_quotes():
    pairs = load_races()
    by_url = {}
    for u, q in pairs:
        by_url.setdefault(u, []).append(q)
    print(f"\n■ 掲載中の引用: {len(pairs)}件 / 出典ページ {len(by_url)}件")
    gone, err = [], []
    for i, (u, quotes) in enumerate(sorted(by_url.items())):
        if i:
            time.sleep(GAP)
        try:
            body = norm(page_text(fetch(u)))
        except Exception as e:
            err.append((u, str(e)[:60]))
            continue
        for q in quotes:
            if norm(q) not in body:
                gone.append((u, q))
    if err:
        print(f"  取得できなかったページ {len(err)}件（次回に持ち越し）")
        for u, e in err:
            print(f"    - {u} … {e}")
    if gone:
        print(f"  ⚠ 出典ページで見つからなくなった引用 {len(gone)}件")
        for u, q in gone:
            print(f"    - {q[:60]}")
            print(f"      {u}")
    else:
        print("  すべて出典ページに今も同じ文があります")
    return len(gone), len(err)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--save", action="store_true", help="既知のリリース一覧を更新する")
    a = ap.parse_args()
    n_new = check_releases(a.save)
    n_gone, n_err = check_quotes()
    print("\n--- まとめ ---")
    print(f"主催の新しい発表 {n_new}件 / 消えた引用 {n_gone}件 / 取得できず {n_err}件")
    if n_new or n_gone:
        print("→ 内容を確かめてページを直してください")
        sys.exit(1)


if __name__ == "__main__":
    main()
