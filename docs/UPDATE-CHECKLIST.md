# 公開前・差し替えチェックリスト

このサイトは「現時点で外に出していい内容」だけで組んでいます。
下記は、発表のタイミングに合わせて差し替える／追加する項目です。

正式表記：
- 日本語：**遠藤新太**（えんどう あらた）
- 英語：**Arata Endo**

---

# A. F4 本人写真の撮影後に差し替えるもの

F4 時代の本人写真が揃った時点で、以下の仮画像とレビュー用バッジを差し替え／削除します。

## A-1. ヒーロー写真（トップ）

| 置き場 | 現在（仮） | 差し替え後 |
|---|---|---|
| `img/hero-pc.jpg` | 雨粒のついたヘルメット写真 | 本人の顔と F4 マシンが分かる横向き写真（PC） |
| `img/hero-mobile.jpg` | 同上 | スマホで縦画面に耐える縦向き写真 |

- `<picture>` で PC / スマホを分けているので、2 ファイル差し替えるだけで両端末に反映
- トリミング微調整は CSS の `.hero picture img { object-position }` と `@media (max-width: 768px)` 下のオーバーライドで

## A-2. プロフィール写真

| 置き場 | 現在（仮） | 差し替え後 |
|---|---|---|
| `img/profile-pc.jpg` | パドック・カートスーツ着用の写真 | F4 時代の写真（PC） |
| `img/profile-mobile.jpg` | 同上 | F4 時代の写真（スマホ） |

## A-3. 「写真はF4撮影後に差し替え予定」バッジを削除

ヒーローとプロフィール写真に赤いバッジが重なっています。
撮影後に以下を削除：

- `index.html`：`<span class="photo-badge hero-badge" ...>` 全部
- `index.html`：`.about-photo` 内の `<span class="photo-badge" ...>`

---

# B. チーム正式発表後に掲載・更新するもの

F4 参戦の正式発表のタイミングで以下を追加・更新します。

## B-1. 参戦発表カード（トップ直下）と NEWS 詳細ページ

現在は「2027、F4へ。」のサンプル文言と、プレースホルダの F4 シルエット SVG が入っています。

1. **プレースホルダ画像を差し替え**
   - 対象ファイル：`img/f4-debut-placeholder.svg`
   - 差し替え先：使用確認＋クレジットが取れた LN4 Fusion の F4 カラーリング写真。
     例：`img/news/2027-f4-car.jpg`（1600×900 相当、JPG か WebP）
   - `index.html` の参戦発表カード `<img src>` と、`news/f4-debut.html` の `.hero-photo img src` の両方を新ファイル名に更新
   - `index.html` 参戦発表カード下の `.prev-note`、および `news/f4-debut.html` の `.hero-photo-caption` と `.sample-banner` を、確定したクレジット表記（例：「© LN4 Fusion」）に更新。「プレビュー用・使用確認待ち」の文言は削除

2. **トップのカード本文を実際のチーム名・シリーズ名に更新**
   - `index.html` の `.debut-text h2` の「2027、F4へ。」を、必要なら「2027 / 【シリーズ名】」等に更新
   - `.lead` 本文を、確定情報で書き直す

3. **NEWS 詳細ページを実記事に差し替え**
   - `news/f4-debut.html` の `.title`、`.body`、`.pullquote`（本人コメント）を本物に
   - `.sample-banner` を削除
   - タグから `SAMPLE` を外す

4. **NEWS セクションを公開**
   - 複数記事になった段階で、`index.html` の `<section id="news" hidden>` から `hidden` を外し、`.news-empty` を記事カード一覧に置き換え
   - ナビ `<li hidden><a href="#news">`、フッター `<a href="#news" hidden>` の `hidden` を外す

5. **トップ・ヒーローの肩書きとコピー（任意）**
   - 現状：肩書き「レーシングドライバー / Japanese Racing Driver」、サブコピー「フォーミュラで、世界へ。/ From Japan to the world of single-seater racing.」
   - カテゴリー・シリーズ名は現在の肩書きに含めていない方針（選手サイトのため）
   - 必要があれば `.hero-meta` 内の `data-ja/data-en` を更新

## B-2. 年別戦績の 2027 行追加

```html
<div class="race-row highlight">
  <div class="race-year">2027<span class="age" data-ja="F4" data-en="F4">F4</span></div>
  <div class="race-tag eu">EU</div>
  <div class="race-event">
    <span class="only-ja"><strong>【チーム名】 / F4</strong><br>【シリーズ名】</span>
    <span class="only-en"><strong>【Team Name】 — F4</strong><br>【Series Name】</span>
  </div>
  <div class="race-result">CURRENT</div>
</div>
```

## B-3. PRESS セクションの本物差し替え

現在、`#press` セクションには **サンプル3件**（赤帯「※ 下記はレビュー用のサンプルです」付き）が入っています。公開前に以下のいずれかを実施：

- **本物の掲載実績がある場合**：`.press-grid` 内の 3 件を差し替え、`.press-sample-banner` の `<div>` ごと削除
- **掲載実績がない場合**：`<section id="press" class="press" hidden>` にして、ナビの `<li><a href="#press">` にも `hidden` を付ける

PRESS に入れるのは **媒体名・掲載日・記事タイトル・元記事リンク** のみ。記事本文・媒体写真は転載しない。

```html
<a class="press-item" href="https://媒体サイト/記事URL" target="_blank" rel="noopener">
  <span class="press-media">媒体名（例：AUTOSPORT web）</span>
  <span class="press-meta">2027.03.15 · JP</span>
  <span class="press-title only-ja">記事のタイトル（媒体掲載時のまま）</span>
  <span class="press-title only-en">Article title (as published)</span>
  <span class="press-link" data-ja="元記事を読む" data-en="Read original">元記事を読む</span>
</a>
```

## B-4. サポーター限定ページ（サーバー側認証の切替）

現在は `/supporters/` 配下に **UI プロトタイプ** が入っています。
本番で動かすにはサーバー側の合言葉検証と Cookie 発行、画像／PDF の保護が必要。

→ **`docs/AUTH-ARCHITECTURE.md`** 参照（Cloudflare Workers + 合言葉の推奨構成、R2 で写真／PDF 配信）。

切替作業：
1. Cloudflare アカウント、`arataendo.com` の DNS 委譲
2. `supporters.arataendo.com` を Worker に割り当て
3. 合言葉を Secret に設定、Cookie 署名鍵を設定
4. プロトタイプの `supporters/*.html` を Worker のアセットとしてデプロイ
5. 未ログインで 401/302 になることを確認

## B-5. パートナー掲載

PARTNERS セクションは「この先の挑戦を、ともに。」と CTA のみ。
承認済みパートナーが揃ったら、`.partners-head` の下に承認済み企業のロゴ・リンクのグリッドを追加（別途テンプレを用意）。
掲載範囲（ロゴ・社名・リンク有無）はパートナー側と要確認。

---

# C. 公開ゲートの解除

## C-1. パスワードゲート

現在、公開 `index.html` と `news/f4-debut.html` に SHA-256 ハッシュ方式のパスワードゲートが入っています。
正式公開のタイミングで、両ファイル先頭の `<style id="gate-style">` と `<script>` ブロックを削除。

サポーター限定ページ (`supporters/`) の合言葉は別物（`docs/AUTH-ARCHITECTURE.md` 参照）。

## C-2. SEO / メタ

- `<meta name="robots" content="noindex,nofollow">` を外す（`index.html` と `news/f4-debut.html`）
- `<title>` / `<meta name="description">` を公開版に（現状は「遠藤新太 — Arata Endo | Racing Driver」）
- OG / Twitter メタは `profile` タイプで設定済
- OG 画像（`og:image` / `twitter:image`、推奨 1200×630）を追加（例：`img/og.jpg`）

## C-3. SNS / 外部リンク

現状、Instagram 等の公式アカウントリンクは未掲載。
運用アカウントが決まったら、フッターと `#contact` に追加。

---

# D. 常時確認

## D-1. 問い合わせ先

`#contact` の AAA motor sports 窓口：
- Email: `info@arataendo.com`

実際にこのアドレスで受信するか、転送先、別アドレスに差し替えるかは
確定次第ご指示ください（必要なら協賛と取材を別アドレスに分けることも可能）。
TEL や住所は現在の表示には含めていません。追加する場合は原稿をいただければ反映します。

## D-2. ドメインと配信

現状の `CNAME` は `arataendo.com`。
`endoarata.com` でも運用する場合は、別途ドメイン設定と CNAME 戦略を確認。
サポーター限定ページは `supporters.arataendo.com` を新たに Cloudflare に向ける想定。
