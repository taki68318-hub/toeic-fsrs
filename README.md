# TOEIC FSRS-5 単語アプリ（Anki超え完全ローカルPWA）

GitHub Pages にそのまま置くだけで、iPhone / Android のホーム画面から完全オフライン動作する FSRS-5 単語アプリです。

## 公開URL & GitHub Pages デプロイ手順
- **公開URL**: https://taki68318-hub.github.io/toeic-fsrs/
1. iPhone の Safari で上記URLを開く。
2. 共有ボタン → **「ホーム画面に追加」** をタップする。

## 主な機能
- **基礎重視・全4,074語収録**: NGSL 1.2（基礎2,809語：`NGSL Lv1〜Lv5`）＋ TSL 1.2（TOEIC頻出1,250語＋厳選15語：`TSL Lv1〜Lv2`）をレベル別・ゼロCDNのローカルJSONパックで収録
- **出題順切替（デフォルト：ランダム）**: 学習バー・設定から「ランダム / 頻度順」をワンタップ切替
- **解答前タグ非表示（デフォルト：OFF）**: 問題面でジャンル/レベルタグによるヒントを隠し、解答後の裏面に表示（設定でON/OFF可能）
- **FSRS-5 記憶スケジュール**: IndexedDB + localStorage 二重保存（v4→v5自動移行対応）、完全ローカル・課金なし
- **3モード学習**: 穴埋め4択・単語4択の解答スピード自動判定、自己評価モードの片手左右タップUI
- **英語音声自動再生（Auto-TTS）** & **Gemini Live「今日使ってみたい3表現」1タップコピー** & **Obsidian用 Markdown (`.md`) / JSON 書き出し**
