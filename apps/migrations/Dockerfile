FROM node:22-alpine

ARG KYSELY_CTL_VERSION

WORKDIR /app

COPY ./apps/migrations/dist/kysely.config.js ./
COPY ./apps/migrations/dist/migrations/ ./migrations/
COPY ./apps/migrations/dist/seeds/ ./seeds/
COPY ./dist/migrations/node_modules/ ./node_modules/
COPY ./dist/migrations/package.json ./

ENV KYSELY_CTL_VERSION=$KYSELY_CTL_VERSION

RUN npm install --global kysely-ctl@=$KYSELY_CTL_VERSION --no-audit --no-fund && \
  ln -s /usr/local/lib/node_modules/kysely-ctl /app/node_modules/kysely-ctl

CMD ["kysely", "--no-outdated-check", "migrate:latest"]
