<p align="center">
  <a href="https://rubyspins.org/ja/"><img src="https://github.com/rubyspins/.github/raw/main/profile/logo.png" alt="Ruby Spins" width="180"></a>
</p>

<h1 align="center">さあ、Ruby をスピンアップ！</h1>

<p align="center">
  いつもの Ruby をそのまま書く。ネイティブバイナリで届ける。<br>
  <a href="https://rubyspins.org/ja/">rubyspins.org</a> · <a href="https://github.com/rubyspins">English</a>
</p>

## 少ないほど、いい。

CRuby で動き、[Spinel](https://github.com/matz/spinel) でコンパイルできる、小さく独立したライブラリ。

💎 **Ruby ファースト** · ⚡ **標準で高速** · 🪶 **小さく設計**

## ライブラリ

| | | |
| --- | --- | --- |
| **[Spin Road](https://github.com/rubyspins/spin-road)** | 小型 Web フレームワーク：ルーティング、型付きパラメータ、セッション、事前コンパイル ERB | `gem "spin-road"` |
| **[Spinoff](https://github.com/rubyspins/spinoff)** | Sequel 風の SQLite データセットとマイグレーション | `gem "spin-off"` |
| **[spinel-check](https://github.com/rubyspins/spinel-check)** | Spinel でビルド・テストする GitHub Action | Action |

```ruby
class App < Road
  get "/items/:id(int)" do |id|
    item = DB[:items].where(id: id).first
    halt 404, { error: "not_found" } unless item
    { id: item["id"], name: item["name"] }
  end
end
```

開発中は `ruby` で実行し、小さなバイナリ 1 つで届ける。

## 一緒に作る

gem を試す、最小の再現例で Issue を開く、小さな PR を送る。セキュリティ上の問題は各リポジトリの **Security** タブから非公開で報告してください。

[Spinel](https://github.com/matz/spinel)（Matz さんとコントリビューターの皆さん）の上に成り立っています · [SpinelGems](https://spinelgems.org) · [spin-index](https://github.com/matz/spin-index) · [awesome-spinel](https://github.com/aristotelesbr/awesome-spinel)
