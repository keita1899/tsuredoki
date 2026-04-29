# Repository Guidelines

## プロジェクト構成とモジュール配置
このリポジトリは現在、実装前提ではなく要件整理が中心です。主な参照先は [docs/requirements.md](/Users/keita/src/portfolio/tsuredoki/docs/requirements.md) で、機能範囲、技術構成、実装フェーズを定義しています。

アプリを scaffold する際は、要件に沿って次の構成を基本にしてください。
- `docs/`: 要件定義、設計メモ、運用ドキュメント
- `frontend/`: Next.js の UI、ページ、feature 単位の実装、フロントエンドテスト
- `api/`: Rails API、ジョブ、モデル、RSpec
- `.github/`: CI ワークフローやリポジトリ自動化

モジュールは小さく責務を絞って保ち、スコア計算や通知条件などのドメインロジックを controller や UI に直接書かないでください。

## ビルド・テスト・開発コマンド
現時点では実行可能なアプリ本体はまだコミットされていません。各サービスが追加されたら、以下の想定コマンドを基準に運用します。
- `docker compose up`: Next.js、Rails、PostgreSQL、Redis をまとめて起動
- `docker compose exec api bundle exec rspec`: Rails のテストを実行
- `docker compose exec frontend npm run test`: フロントエンドの単体テストを実行
- `docker compose exec frontend npm run lint`: フロントエンドの lint を実行

新しいスクリプトやコマンドを追加した場合は、このガイドも同じ変更で更新してください。

## コーディング規約と命名
JavaScript、TypeScript、Ruby、YAML、Markdown は 2 スペースインデントを基本にします。

命名規則:
- React コンポーネント: `PascalCase`
- Hooks・ユーティリティ関数: `camelCase`
- Ruby のクラス・モジュール: `PascalCase`
- ファイル名: フロントエンドは `kebab-case`、Ruby は `snake_case`

コメントはなるべく書かず、命名と構造で意図が伝わるコードを優先してください。自明な説明コメントは避け、背景説明がないと意図を誤解しやすい処理、回避策、外部仕様への依存がある場合にだけ最小限で記述します。

## フロントエンド
フロントエンドは `features/` ベースで構成し、機能ごとに `components`、`hooks`、`lib`、`types`、`tests` を近い場所にまとめてください。`app/` にはルーティングとページの薄いエントリだけを置き、全体で共通利用する UI は `components/ui/`、横断的な基盤コードは `lib/` に分けます。

スタイリングは Tailwind CSS を前提とします。画面表示と業務ロジックは分離し、判定処理や整形処理は役割が明確なモジュールへ切り出してください。

## バックエンド
Rails では Fat Controller を避けてください。controller にはパラメータ処理、認可、レスポンス生成だけを書き、ドメインロジックはまず model に寄せます。

model が大きくなる場合は、責務ごとに concern で整理してください。検索や絞り込みは scope や class method で表現し、model に自然に属するロジックは無理に外へ出さない方針を優先します。

複数モデルにまたがる処理、外部 API 連携、model に置くと責務が崩れる処理だけを別クラスへ切り出してください。service object は常用せず、明確なユースケースがある場合に限って使います。

## テスト方針
テスト優先度は `docs/requirements.md` に従います。バックエンドは RSpec、主要導線の E2E は Playwright、フロントエンドの単体検証は Vitest + Testing Library を想定します。

テスト名は実装ではなく振る舞いを表す名前にしてください。例: `score_calculator_spec.rb`、`alert-creation.spec.ts`。スコア、通知、認証に関わる変更には必ず対応するテストを追加します。

## コミットと Pull Request
コミットメッセージは `prefix: 内容` の形式で、日本語で記述してください。1行目は短く、変更内容が分かる要約にします。

利用する prefix:
- `feat`: 機能追加
- `fix`: 不具合修正
- `docs`: ドキュメント更新
- `refactor`: リファクタリング
- `test`: テスト追加・更新
- `chore`: 雑務、設定、依存更新

例:
- `feat: アラート作成フローを追加`
- `fix: LINEログイン後のリダイレクトを修正`
- `docs: 要件定義に技術構成を追記`

PR には次を含めてください。
- 変更内容の要約
- 関連 issue または要件定義の該当箇所
- UI 変更時のスクリーンショットまたは録画
- 新しいコマンド、環境変数、マイグレーション手順の補足

## 設定とセキュリティ
API キー、LINE 認証情報、JWT シークレット、`.env` ファイルはコミットしないでください。必要な環境変数を追加した場合は `README.md` または `docs/` に記載してください。
