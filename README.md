# はなのびクイズ

幼稚園と小学生向けのクイズです。正解とちがう答えを選ぶと、イラストの鼻がのびます。

幼稚園はひらがな、小学生は漢字のあとに読み方があります。どちらも300問あり、1回に10問をランダムに出します。問題は読み上げできます。

問題バンクを作り直すとき:

```bash
node scripts/build-question-bank.mjs
```

## 動かし方

```bash
npm install
npm run dev
```

本番用の確認:

```bash
npm run build
npm run preview
```

## GitHub Pages

公開先は `https://zer0nicle.github.io/pinokio-like/` です。`main` への push で `.github/workflows/pages.yml` がビルドして配信します。Pages の配信元は GitHub Actions です。
