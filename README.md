# 釣れどき

釣りたい魚・釣り場・釣り方を登録し、天気・潮汐などの条件をスコア化して、釣れそうな日を事前に LINE で通知する Web アプリです。

詳細な要件は [docs/requirements.md](docs/requirements.md) を参照してください。

## 技術構成

- Frontend: Next.js 16 / React 19 / TypeScript / Tailwind CSS / Biome
- API: Rails 8.1 API mode / PostgreSQL / RSpec / RuboCop
- E2E: Playwright
- Infrastructure: Docker Compose / PostgreSQL / Redis

## 必要なツール

- Docker Desktop
- Git

Node.js、Ruby、PostgreSQL、Redis は Docker コンテナ内で動かす前提です。

## 初回セットアップ

```bash
git clone https://github.com/keita1899/tsuredoki.git
cd tsuredoki
cp .env.example .env
docker compose build
docker compose up
```

起動後の URL:

- Frontend: http://localhost:3002
- API: http://localhost:3011
- API health check: http://localhost:3011/up
- PostgreSQL: localhost:5433
- Redis: localhost:6379

## 開発コマンド

### 全サービス起動

```bash
docker compose up
```

### API

```bash
docker compose run --rm api bin/rails db:prepare
docker compose run --rm api bundle exec rspec
docker compose run --rm api bundle exec rubocop
```

### Frontend

```bash
docker compose run --rm frontend pnpm lint
docker compose run --rm frontend pnpm test:run
docker compose run --rm frontend pnpm test:e2e
docker compose run --rm frontend pnpm build
```

### Redis 疎通確認

```bash
docker compose exec redis sh -c 'redis-cli -a "$REDIS_PASSWORD" ping'
```

`PONG` が返れば Redis は起動しています。

## よくある詰まりどころ

### Rails が `server.pid` で起動しない

`docker-compose.yml` の API 起動コマンドで `tmp/pids/server.pid` を削除してから起動するようにしています。

### API のポートが使われている

API はホスト側 `3011` を使います。競合する場合は `docker-compose.yml` の `api.ports` を変更してください。

### Frontend の lint で `next-env.d.ts` が指摘される

`next-env.d.ts` は Next.js の生成ファイルなので、Biome の対象から除外しています。

### Playwright のブラウザ依存

Playwright の Chromium 実行に必要な OS 依存とブラウザは `frontend/Dockerfile` に含めています。Dockerfile を変更した後は再ビルドしてください。

```bash
docker compose build frontend
```

## 環境変数

開発用の初期値は `docker-compose.yml` にも定義しています。ローカルで追加設定が必要な場合は `.env.example` をコピーして `.env` を作成してください。

```bash
cp .env.example .env
```

API キー、LINE 認証情報、JWT シークレット、`.env` はコミットしないでください。

`DEFAULT_FROM_EMAIL` には通知メールの送信元として使えるメールアドレスを指定します。例: `no-reply@example.com`
