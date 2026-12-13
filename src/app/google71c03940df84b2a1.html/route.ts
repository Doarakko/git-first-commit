// Search Console の HTML ファイル確認。public/ に置くと Workers のアセット層が
// /google….html を拡張子なしの URL へ 307 で寄せてしまい、決まった URL で 200 を
// 返す必要がある確認ファイルとして使えない（本番で 307 になっていた）。Worker から直接返す。
// 確認が済んだあとも消さないこと（消すと確認が外れる）。

export function GET() {
  return new Response("google-site-verification: google71c03940df84b2a1.html", {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
