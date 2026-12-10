# devkey.jp

`retro-fps-website-ui` の STRIKE RELAY を TanStack Start のトップページに移植した版です。ローカルで開くには Node.js 22.12 以上と pnpm を使います。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

型チェックは `pnpm typecheck`、本番ビルドは `pnpm build` です。作業時は [AGENTS.md](AGENTS.md) の手順で公式スキルを参照できます。

本番ビルドは `dist/client/index.html` と関連する静的ファイルを出力します。GitHub Actions はPRで型チェックとビルドを実行し、`main` への反映時に `dist/client` を GitHub Pages へ公開します。 [公開ワークフロー](.github/workflows/pages.yml)

移植元のコードのライセンスと画像の出典は、[Apache License 2.0](src/portal/LICENSE)、[NOTICE](src/portal/NOTICE)、[素材クレジット](src/portal/THIRD_PARTY_NOTICES.md) にあります。 [移植元](https://github.com/NPJigaK/retro-fps-website-ui/tree/3296807bfeed17132148cde3c0d0050d8d27b2a5)
