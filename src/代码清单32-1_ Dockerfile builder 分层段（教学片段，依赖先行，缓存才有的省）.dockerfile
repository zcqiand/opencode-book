// source=Dockerfile（冻结 tag v0.3.86-20260926，L25-L58 段）
# ---------- Stage 1: builder ----------
FROM node:24-slim AS builder
WORKDIR /app

# 硬约束:npm 依赖一律走 npmmirror(CLAUDE.md §2)。
RUN npm config set registry https://registry.npmmirror.com

# node:24-slim 默认无 git / ca-certificates,装上以 clone sibling 仓
RUN apt-get update \
 && apt-get install -y --no-install-recommends git ca-certificates \
 && rm -rf /var/lib/apt/lists/*

# 拉 sibling 仓（gen:shared 需要 shared sibling 存在）
# msw: package.json 的 @lab/management-system-msw@file:vendor/msw（已 2026-09-23
#   2cb61b6 vendor 进仓内；msw 仓 2026-09-17 已删，不能再 clone sibling）
# shared: npm run gen:shared emit-openapi 读 ../lab-management-system-shared
RUN git clone --depth 1 https://github.com/zcqiand/lab-management-system-shared.git ../lab-management-system-shared

# vendor/msw 必须先 COPY 进容器：package.json 的 file:vendor/msw 依赖在
# `npm install` 阶段就要解析；COPY . . 是后续步骤（line 56 起），会把
# vendor/msw 也带进去但 npm install 早跑完了——ENOENT path /app/vendor/msw/package.json
# 会让 file: 依赖解不出，exit 254。
COPY vendor/msw ./vendor/msw

COPY package.json package-lock.json ./
# 用 npm install 不是 npm ci：package.json 引用 file:vendor/msw
# (file path 版本,无具体版本号)，旧 lockfile 锁了 0.1.0 → npm ci 严格不匹配。
# npm install 按 package.json + vendor/msw 实际版本安装，自动重写 lockfile。
# --legacy-peer-deps 兼容某些宽松 peer 依赖。
# --install-links: file: 依赖打包复制进 node_modules 而不是 symlink 回 vendor/msw。
#   symlink 时 TS/webpack 解析到 vendor/msw 真实路径，跨过 boundary 但 dev 装
#   链上 msw 依赖，import "msw" 往上找不到 → build 阶段 module not found。
#   复制后 msw/jose 等依赖提升到 /app/node_modules，解析恢复。
RUN npm install --install-links --legacy-peer-deps --no-audit --no-fund