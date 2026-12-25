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

Small gems that fit together. Start with these:

| Gem | What it does |
| --- | --- |
| [**Spin Road**](https://rubyspins.org/spin-road/) | Web framework that runs on Rack, or as one native binary |
| [**Spinoff**](https://rubyspins.org/spinoff/) | Sequel-like datasets, models and migrations for SQLite and PostgreSQL |
| [**Spin Jobs**](https://github.com/rubyspins/spin-jobs) | Background jobs that commit with your data |

**[See all the gems →](https://rubyspins.org/gems/)** Or see them at work in [Campfire](https://github.com/rubyspins/spin-campfire), our port of the chat app by 37signals.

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
