# 正式発表後の差し替えリスト

このサイトは「発表前に外に出していい内容」だけで組んでいます。
下記は、発表のタイミングに合わせて差し替える／追加する項目です。

---

## 0. 公開前に名称を確定

いただいた指示文では **遠藤新た**（新=kanji、た=hiragana）と書かれていました。
一方、改修前の `index.html` や過去の資料は **遠藤新太**（新太=kanji）表記です。
現状は「遠藤 新た」で反映していますが、公開前にどちらが正式か必ず確定してください：

- 日本語版の氏名表記（新た / 新太 / Arata — どれを前面に出すか）
- ふりがな（えんどう あらた）
- 英語版ローマ字（Arata Endo）

該当箇所は `index.html` 内の以下：
- hero の `.hero-name-ja`（1 箇所）
- プロフィール本文の冒頭（1 箇所）
- パートナー・お問い合わせセクションの「新たの挑戦」「新たの活動」（2 箇所）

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

### プロフィール 2026 ハイライト
`.highlights` 内の 2026 セルを、公開範囲に合わせて更新。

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

## 3. ニュース記事の追加

現状は「準備中」の空状態。参戦発表の時点で、`#news` セクションの `.news-empty` を記事カードに置き換え。
最初の投稿は参戦発表記事。次からレース報告（日付・大会名・結果・写真1〜3枚・本人コメント・公式結果リンク）。

**LN4 プレスキット**（https://www.ln4fusion.com/press）の写真は、各使用ごとに用途・クレジットを個別確認してから掲載。常設トップや協賛ページ、背景には入れない。

---

## 4. パートナー掲載

現状は空状態。承認済みパートナーのみ、ロゴ・リンクを `#partners` セクションに追加。
掲載範囲（ロゴ・社名・リンク有無）はパートナー側と要確認。

---

## 5. SNS / 外部リンク

今回、Instagram 等の公式アカウントリンクは未掲載。
運用アカウントが決まったら、フッターと `#contact` に追加。

---

## 6. 問い合わせ先の確認

`#contact` の AAA motor sports 情報：
- Email: `info@kidskart.org`
- TEL: 092-927-1177
- 住所: 福岡県筑紫野市大字原田1338 エーワンサーキット内

→ スポンサー・取材窓口として最終確認。分離する場合は別メールを用意。

---

## 7. パスワードゲート

今の `index.html` にパスワードゲート（SHA-256 ハッシュ）が入っています。
正式公開のタイミングで、`<script>` と `<style id="gate-style">` のブロックを削除。

---

## 8. SEO / メタ

`<meta name="robots" content="noindex,nofollow">` を正式公開時に外す。
`<title>` と `<meta name="description">` を公開用に整える（例：「Arata Endo — Racing Driver / 遠藤 新た オフィシャルサイト」）。
OG 画像・Twitter カードは別途用意（差し替え写真が出てから）。

---

## 9. ドメインと配信

現状の `CNAME` は `arataendo.com`。
`endoarata.com` でも運用する場合は、別途ドメイン設定と CNAME 戦略を確認。
