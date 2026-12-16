<p align="center">
  <a href="https://rubyspins.org"><img src="https://github.com/rubyspins/.github/raw/main/profile/logo.png" alt="Ruby Spins" width="180"></a>
</p>

<h1 align="center">Let's spin up Ruby!</h1>

<p align="center">
  Write the Ruby you know and love. Ship native binaries.<br>
  <a href="https://rubyspins.org">rubyspins.org</a> · <a href="https://github.com/rubyspins/.github/blob/main/profile/README.ja.md">日本語</a>
</p>

## Less is better.

Small, independent libraries that run on CRuby and compile with [Spinel](https://github.com/matz/spinel).

💎 **Ruby first** · ⚡ **Fast by default** · 🪶 **Small by design**

## Building blocks

Small gems that fit together. Use one, or combine the ones you need. [See them all with ready-made sets](https://rubyspins.org/gems/).

| Gem | What it does |
| --- | --- |
| **Web** | |
| [`spin-road`](https://github.com/rubyspins/spin-road) | Web framework: routes, typed params, sessions, precompiled ERB |
| [`spin-solid`](https://github.com/rubyspins/spin-solid) | Solid 2 + Civet frontend, for a Road app or on its own |
| [`spin-bridge`](https://github.com/rubyspins/spin-bridge) | Your Ruby logic in the browser, as typed WebAssembly |
| **Data** | |
| [`spin-off`](https://github.com/rubyspins/spinoff) | Sequel-like datasets, models and migrations for SQLite, with optional PostgreSQL |
| [`spin-cache`](https://github.com/rubyspins/spin-cache) | A cache in its own SQLite file |
| [`spin-storage`](https://github.com/rubyspins/spin-storage) | File storage on local disk or S3 |
| **Run and measure** | |
| [`spin-jobs`](https://github.com/rubyspins/spin-jobs) | Background jobs that commit with your data |
| [`spin-profiler`](https://github.com/rubyspins/spin-profiler) | Queries and timings per request, and N+1 checks for tests |

Make your own with [spin-gem-template](https://github.com/rubyspins/spin-gem-template), and test it on Spinel with the [spinel-check](https://github.com/rubyspins/spinel-check) GitHub Action.

```ruby
class App < Road
  get "/items/:id(int)" do |id|
    item = DB[:items].where(id: id).first
    halt 404, { error: "not_found" } unless item
    { id: item["id"], name: item["name"] }
  end
end
```

Run it with `ruby` while you develop. Ship it as one small binary.

## Build with us

Try a gem, open an issue with the smallest failing example, or send a small PR. Report security issues privately through each repo's **Security** tab.

Built on [Spinel](https://github.com/matz/spinel) by Matz and contributors · [SpinelGems](https://spinelgems.org) · [spin-index](https://github.com/matz/spin-index) · [awesome-spinel](https://github.com/aristotelesbr/awesome-spinel)
