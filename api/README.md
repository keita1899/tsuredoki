# Tsuredoki API

Rails API for Tsuredoki.

## Stack

- Ruby 3.4
- Rails 8.1
- PostgreSQL
- RSpec

## Commands

From the repository root:

```bash
docker compose up api
```

```bash
docker compose run --rm api bin/rails db:prepare
```

```bash
docker compose run --rm api bundle exec rspec
```

The health check endpoint is available at `GET /up`.
