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
ENV HOME=/tmp
ENTRYPOINT ["bundle", "exec", "rake"]
