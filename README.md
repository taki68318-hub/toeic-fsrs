# TOEIC FSRS-5 単語アプリ（Anki超え完全ローカルPWA）

GitHub Pages にそのまま置くだけで、iPhone / Android のホーム画面から完全オフライン動作する FSRS-5 単語アプリです。

## GitHub Pages デプロイ手順（3ステップ）
1. GitHub で新しいリポジトリ（例：`toeic-fsrs`）を作成し、このフォルダ内の5ファイル（`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`）をアップロードする。
2. リポジトリの **Settings → Pages → Branch** を `main` / `/ (root)` にして保存する。
3. 数十秒後に発行される `https://<ユーザー名>.github.io/toeic-fsrs/` を iPhone の Safari で開き、共有ボタン → **「ホーム画面に追加」** をタップする。

## 主な機能
- FSRS-5 記憶スケジュール（IndexedDB + localStorage 二重保存、完全ローカル・課金なし）
- TSL 1.2 準拠 厳選80語（復習ごとに切り替わる複数文脈シフト例文・語源・混同ペア比較付き）
- 3モード学習（穴埋め4択・単語4択の解答スピード自動判定、自己評価モードの片手左右タップUI）
- 英語音声自動再生（Auto-TTS）
- Gemini Live「今日使ってみたい3表現」1タップコピー & Obsidian用 Markdown (`.md`) / JSON 書き出し
