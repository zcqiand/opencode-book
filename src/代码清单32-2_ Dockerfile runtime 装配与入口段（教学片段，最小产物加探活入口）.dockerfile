// source=Dockerfile（冻结 tag v0.3.86-20260926，L83-L155 段）
# ---------- Stage 2: runtime ----------
FROM node:24-slim AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=5201
ENV HOSTNAME=0.0.0.0
# DATABASE_URL 由 deploy/ 阶段 lab.env 注入(ADR-0009)。不在 Dockerfile 写死。
# DB_PATH=/data/lab.db 是历史 SQLite 残留,src/db/index.ts 实际用 postgres-js → DATABASE_URL。
# migrate-db.mjs 入口在 /lab-management-system-shared/scripts/,它本身读
# drizzle.config.ts + drizzle/。无独立 env 变量需要 —— PG_* 由 drizzle.config.ts
# 读,运行时由 deploy/ 阶段 lab.env 注入 DATABASE_URL,build 时 MIGRATIONS_DIR
# 这类老 env 已死(sync-db.mjs 时代)。

# standalone/server.js 是 Next 生成的入口
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
# public/ 不存在也 COPY (Next.js build 不报错,运行时 fallback 到 /404)
COPY --from=builder --chown=node:node /app/public ./public

# standalone 默认只 trace app/ pages/ src/ 入口路径下的 import 图,scripts/ 不在
# 范围 → .next/standalone/node_modules/ 是最小集,scripts/migrate-db.mjs runtime
# require('pg') 找不到。pg 是 devDep(CLAUDE.md §3 硬约束不能升 dependencies),
# transitives(pg-types → postgres-array/date/bytea/interval, pgpass, pg-int8 等)
# 数量多且版本相关,逐个 COPY 易漏。
# 用 builder 全量 node_modules 覆盖 standalone minimal set —— runtime 镜像略大,
# 但 migrate-db.mjs 必能命中所有 transitives。
COPY --from=builder --chown=node:node /app/node_modules ./node_modules

# ADR-0025 / ADR-0033 阶段一(commit 4587566 2026-09-13)：lab-shared 切到
# Drizzle schema-first 单一真源,删 sql/migrations/ V*.sql + sync-db.mjs,改
# drizzle/ + drizzle.config.ts + scripts/migrate-db.mjs(用 drizzle-kit migrate)。
# runtime 启 migrate-db.mjs 在 /lab-management-system-shared/ 跑(它本身
# SHARED_ROOT = __dirname/.. 算到那里);drizzle-kit 从 sibling node_modules 解析。
# 老的 sync-db.mjs + sql/migrations/ 路径已死,本 Dockerfile 同步替换。
#
# 需要 COPY 的有(都要到 /lab-management-system-shared/ 绝对路径):
#   - drizzle/                 schema DDL + meta/_journal.json + meta/*_snapshot.json
#   - drizzle.config.ts        drizzle-kit 读它取 PG_* env
#   - scripts/migrate-db.mjs   入口脚本
#   - node_modules/            drizzle-kit CLI(drizzle-kit@^0.28.1 在 shared devDep)
#                             + drizzle-orm + pg + transitives 全套
COPY --from=builder --chown=node:node /lab-management-system-shared/drizzle /lab-management-system-shared/drizzle
COPY --from=builder --chown=node:node /lab-management-system-shared/drizzle.config.ts /lab-management-system-shared/drizzle.config.ts
COPY --from=builder --chown=node:node /lab-management-system-shared/scripts/migrate-db.mjs /lab-management-system-shared/scripts/migrate-db.mjs
# shared 整个 node_modules(含 drizzle-kit devDep + drizzle-orm + pg + transitives)。
# 包大但只此一份能确保 migrate-db.mjs spawn drizzle-kit 一切 transitive 都到位。
COPY --from=builder --chown=node:node /lab-management-system-shared/node_modules /lab-management-system-shared/node_modules

# scripts/ 与 package.json(runtime seed-db.ts + drizzle 借链 + gen:shared 等用)
COPY --from=builder --chown=node:node /app/scripts ./scripts
COPY --from=builder --chown=node:node /app/package.json ./package.json

# seed-db.ts import ../src/lib/db-map(toSnake,row↔DTO 纯函数零 import)。
# standalone 只 trace app 运行时 import 图,scripts/ 不在内 -> 显式 COPY 这一个文件。
# 整个 src/ 不进 runtime(scripts 不拖业务链,CLAUDE.md §3)。
COPY --from=builder --chown=node:node /app/src/lib/db-map.ts ./src/lib/db-map.ts

# data/ 占位(docker run -v 挂载点;裸跑不挂卷也不至于炸)
RUN mkdir -p /data && chown -R node:node /data

# entrypoint
COPY --chown=root:root deploy/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 5201

# slim 没有 wget/curl,用 node fetch 探活
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:5201/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]