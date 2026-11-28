# 正式発表後の差し替えリスト

このサイトは「発表前に外に出していい内容」だけで組んでいます。
下記は、発表のタイミングに合わせて差し替える／追加する項目です。

正式表記：
- 日本語：**遠藤新太**（えんどう あらた）
- 英語：**Arata Endo**

---

## 1. 写真の差し替え

| 置き場 | 現在（仮） | 差し替え後 | 用途 |
|---|---|---|---|
| `img/hero-pc.jpg` | 雨粒のついたヘルメット写真（PC・1600×1066 程度） | 本人の顔と F4 マシンが分かる横向き写真 | トップ最上部（PC） |
| `img/hero-mobile.jpg` | 同上（縦トリミング用） | スマホで縦画面に耐える縦向き or 中央寄せの顔写真 | トップ最上部（スマホ） |
| `img/profile-pc.jpg` | パドック・スマイル写真 | （差し替え任意）F4 時代の静止写真があれば置き換え | プロフィール左カラム（PC） |
| `img/profile-mobile.jpg` | 同上 | スマホ用トリミング | プロフィール（スマホ） |

**メモ**
- ヒーロー画像は `<picture>` で PC / スマホを分けています。差し替えは `img/hero-pc.jpg` と `img/hero-mobile.jpg` を置き換えるだけ。
- トリミング微調整は CSS の `.hero picture img { object-position }` と、`@media (max-width: 768px)` 下のオーバーライドで。
- 既存の karting 時代の写真（`bahrain-2021.jpg` ほか）はそのまま温存しています。将来ニュース・ギャラリーで使えます。
- **LN4（ランド・ノリス関連）プレスキット写真**は、常設トップ・協賛・背景・サポーター限定ページには入れない。参戦発表記事に使う場合も、用途とクレジットを確認してから。

---

## 2. 文章の差し替え

### トップ（ヒーロー直下）のメタ行
`index.html` の `.hero-meta` 内：
```html
<span data-ja="2026シーズン・欧州カート参戦中"
      data-en="2026 Season · European Karting">2026シーズン・欧州カート参戦中</span>
```
→ F4 デビュー発表後：
```html
<span data-ja="2027シーズン・【チーム名】で【シリーズ名】参戦"
      data-en="2027 Season · 【Team Name】, 【Series Name】">...</span>
```
※ 承認されたチーム名・シリーズ名のみ使う。

### トップ・ヒーローのコピー候補（発表後）
チーム正式発表後は「**F4から、その先へ。**」をコピー候補に。
その場合は `.hero-sub` を以下に差し替え：
```html
<p class="hero-sub only-ja">F4から、その先へ。<br>長期の目標はF1。まずは F4 で、一戦ずつ結果を積み重ねる。</p>
<p class="hero-sub only-en">F4, and beyond.<br>Formula 1 is the long-term goal. Next step: F4, one race at a time.</p>
```

### プロフィール 2026 ハイライト
`.highlights` 内の 2026 セルを、公開範囲に合わせて更新。
F4 移行発表後は「2027」セルを追加。

### 年別戦績 2026 行
`<div class="race-row highlight">` の 2026 の行を、シーズン結果を踏まえて書き直し。

### 2027 F4 の正式発表
`.timeline` の最上部に新しい `<div class="race-row highlight">` を追加：
```html
<div class="race-row highlight">
  <div class="race-year">2027<span class="age">15歳</span></div>
  <div class="race-tag eu">EU</div>
  <div class="race-event">
    <span class="only-ja"><strong>【チーム名】 F4 参戦</strong><br>【シリーズ名】</span>
    <span class="only-en"><strong>【Team Name】 — F4</strong><br>【Series Name】</span>
  </div>
  <div class="race-result">CURRENT</div>
</div>
```

---

## 3. NEWS セクション

NEWS は **自前発信**（参戦発表・レース報告）だけを載せる場所。
現状は `<section id="news" hidden>` で非表示。

最初の記事が決まったら：
1. `<section id="news" class="news" hidden>` の `hidden` を外す
2. `.news-empty` を記事カードに置き換え
3. ナビの `<li hidden><a href="#news" …>` と、フッターの `<a href="#news" … hidden>` の `hidden` を外す

記事フォーマット：日付・大会名・結果・写真1〜3枚・本人コメント・公式結果リンク。
サポーター限定の深い内容は NEWS ではなく `/supporters/` へ。

---

## 4. PRESS セクション（新規）

PRESS は **外部媒体の掲載実績** だけを載せる場所（NEWS とは分ける）。
現状はレビュー用に **サンプル3件** を入れています。公開前に以下のいずれかを実施：

- 本物の掲載実績がある場合：`.press-grid` 内の3件を差し替え、`.press-sample-banner` の `<div>` ごと削除
- 掲載実績がない場合：`<section id="press" class="press" hidden>` にして、ナビ・フッターの `#press` リンクにも `hidden` を付ける

PRESS に入れるのは **媒体名・掲載日・記事タイトル・元記事リンク** のみ。記事本文や媒体写真は転載しない。

```html
<a class="press-item" href="https://媒体サイト/記事URL" target="_blank" rel="noopener">
  <span class="press-media">媒体名（例：AUTOSPORT web）</span>
  <span class="press-meta">2027.03.15 · JP</span>
  <span class="press-title only-ja">記事のタイトル（媒体掲載時のまま）</span>
  <span class="press-title only-en">Article title (as published)</span>
  <span class="press-link" data-ja="元記事を読む" data-en="Read original">元記事を読む</span>
</a>
```

---

## 5. パートナー掲載

PARTNERS セクションは「**この先の挑戦を、ともに。**」の見出しと
「協賛について相談する」CTA で構成。料金表・ランク表は掲載しない。

承認済みパートナーが揃ったら、`.partners-head` の下に承認済み企業のロゴ・リンクのグリッドを追加（別途テンプレを用意）。
掲載範囲（ロゴ・社名・リンク有無）はパートナー側と要確認。

---

## 6. サポーター限定ページ（本番切替）

現状、`supporters/` 配下は **UI プロトタイプ**です。
本番で動かすにはサーバー側認証の追加が必要。詳細設計と切替手順は：

→ **`docs/AUTH-ARCHITECTURE.md`** 参照（Cloudflare Workers + 共通パスワードの推奨構成）

切替作業は Worker 1 本と Secret 設定で済む想定。公開サイト（GH Pages）は変更不要。

---

## 7. SNS / 外部リンク

今回、Instagram 等の公式アカウントリンクは未掲載。
運用アカウントが決まったら、フッターと `#contact` に追加。

---

## 8. 問い合わせ先の確認

`#contact` の AAA motor sports 窓口：
- Email: `info@arataendo.com`（改修前と同じ）

実際にこのアドレスで受信するか、転送先、別アドレスに差し替えるかは
確定次第ご指示ください（必要なら協賛と取材を別アドレスに分けることも可能）。
TEL や住所は現在の表示には含めていません。追加する場合は原稿をいただければ反映します。

---

## 9. パスワードゲート

今の公開 `index.html` にパスワードゲート（SHA-256 ハッシュ）が入っています。
正式公開のタイミングで、`<script>` と `<style id="gate-style">` のブロックを削除。

サポーター限定ページ (`supporters/`) のパスワードはこれとは別物で、Cloudflare Worker の Secret として設定します（上記 §6 参照）。

---

## 10. SEO / メタ

`<meta name="robots" content="noindex,nofollow">` を正式公開時に外す。
`<title>` と `<meta name="description">` を公開用に整える（現状：「遠藤新太 — Arata Endo | Racing Driver」）。
OG / Twitter メタは `profile` タイプで「遠藤新太 — Arata Endo」を設定済。
正式発表後、OG 画像（`og:image` / `twitter:image`、推奨 1200×630）を追加（例：`img/og.jpg`）。

---

## 11. ドメインと配信

現状の `CNAME` は `arataendo.com`。
`endoarata.com` でも運用する場合は、別途ドメイン設定と CNAME 戦略を確認。

サポーター限定ページは `supporters.arataendo.com` を新たに Cloudflare に向ける想定（AUTH-ARCHITECTURE.md §切替手順 参照）。
