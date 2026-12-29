ARG NODE_VERSION
ARG RUBY_VERSION
FROM docker.io/library/node:${NODE_VERSION}-trixie-slim AS node
FROM docker.io/library/ruby:${RUBY_VERSION}-trixie

COPY --from=node /usr/local/ /usr/local/
WORKDIR /site
ENV BUNDLE_FROZEN=true
COPY Gemfile Gemfile.lock ./
RUN gem install bundler -v "$(tail -1 Gemfile.lock)" --no-document && bundle install

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
# Named volumes inherit these permissions so the host user can populate the store.
RUN mkdir -m 1777 /site/.pnpm-store
ENV pnpm_config_store_dir=/site/.pnpm-store
ENV pnpm_config_cache_dir=/site/.pnpm-store/cache
ENV HOME=/tmp
ENTRYPOINT ["bundle", "exec", "rake"]
