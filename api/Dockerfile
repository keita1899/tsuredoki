FROM ruby:3.4-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends build-essential libpq-dev pkg-config \
  && rm -rf /var/lib/apt/lists/*

RUN groupadd --system app \
  && useradd --system --gid app --create-home app \
  && mkdir -p /app /usr/local/bundle \
  && chown -R app:app /app /usr/local/bundle

USER app

WORKDIR /app
