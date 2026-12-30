# OpenCode from Basics to Practice - Code Listings

## 📖 Buy the Book · 购买本书

This repository is the companion code for the book. All editions & purchase links: **[https://author.xiangru.uk/books/opencode](https://author.xiangru.uk/books/opencode)**

- Kindle（繁體中文）: https://www.amazon.com/dp/B0HMP3BLT2

English | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## About This Book

OpenCode from Basics to Practice is a comprehensive hands-on book written against an official OpenCode v2.0.x documentation snapshot (captured 2026-10-04) and starting directly with v2. Its main thread is a vendor-neutral open-source AI coding stack: start from either free local models (Ollama + Qwen) or the $10/month OpenCode Go subscription, move through the new v2 customization system, and complete the full path from installation to a deployable multi-tenant SaaS on two real Next.js 15 + React 19 case repositories. Feature changes discovered during writing are recorded in the appendix version-drift list, keeping the main text stable.

The book has 42 chapters in five volumes: Volume 1 covers installation on three clients and model access; Volume 2 covers sessions, rules, permissions, and recovery; Volume 3 covers the customization system (full configuration reference, agents, commands, skills, plugins, MCP, policies, worktrees); Volume 4 is Project 1, the laboratory management system (from architecture to containerized CI); and Volume 5 is Project 2, the SaaS multi-tenant multi-app identity platform, advanced (through production deployment). No experience with AI coding tools is required: basic programming experience and comfort with the command line are enough to start. Windows readers start with the dedicated section on standalone-binary installation in Chapter 2; the case-study volumes involve Next.js projects, so front-end experience helps, but you can follow along without it.

## What Makes This Book Different

**First, a new-generation tutorial that starts with v2.** Written against an official v2.0.x documentation snapshot, with version-drift content moved into the appendix, the book still matches the interface six months after purchase.

**Second, the entirely new v2 customization system, explained systematically in one volume.** The full configuration reference, custom agents/commands/skills, plugins, MCP, policies, and worktrees are covered chapter by chapter, delivering a ready-to-use configuration template for individuals or teams.

**Third, two real case repositories run through the book, and the destination is not a toy demo.** Project 1, the laboratory management system, goes from architecture to containerized CI; Project 2 culminates in a deployable multi-tenant SaaS. Both repositories have frozen tags and all-green build pipelines, and the code listings map one-to-one to the repositories: clone and run.

**Fourth, model-agnostic and reproducible across the whole spectrum.** Every hands-on exercise in all 42 chapters can be reproduced end to end on either the free local stack (Ollama + Qwen) or the OpenCode Go subscription, and more than 20 native cloud provider options are available to switch between.

**Fifth, TUI/Desktop/Web collaboration across all three clients, explained in one pass.** Since v2.0 the three clients share the same version line; the Web client remotely drives the same session via opencode pair, and Chapter 41 completes a real iteration on a production project.

**Sixth, every chapter is deliverable-oriented, with a dedicated Windows getting-started section.** The standard for finishing a chapter is not "read to the end" but checking off every item on the end-of-chapter acceptance checklist; the pain point that the official package manager does not support Windows is addressed head-on in Chapter 2 with a dedicated standalone-binary installation section.

## Case Repositories

| Repository | Description |
| :--- | :--- |
| lab-management-system-nextjs @ v0.3.86-20260926 | A Next.js 15 / React 19 / TypeScript laboratory management system that runs through the book, covering the full flow from architecture conversations, data models, and business modules to testing, debugging, and containerized CI |
| saas-identity-platform-nextjs @ v0.7.69-20260926 | A Next.js 15 / React 19 / TypeScript SaaS multi-tenant multi-app identity platform, covering multi-tenant design, JWT authentication and authorization, team collaboration, and advanced production deployment |

> The companion case repositories are standalone runnable projects, each released under a frozen tag with complete tests and CI—clone and run; the repository URLs are announced with the book's companion resources.

## About the Code Listings

All code listings in the book are collected in this directory, corresponding to the "代码清单 N-M" (Listing N-M) caption blocks in the manuscript.

### Environment

```bash
# Choose one model-access route: OpenCode Go subscription (cloud, Chapter 3) or the free local stack Ollama + Qwen (Chapter 4)
# OpenCode CLI v2 installation (macOS/Linux; Windows readers follow the standalone-binary section in Chapter 2 of the book)
curl -fsSL https://opencode.ai/v2/install | bash
opencode --version
# Free local stack: install Ollama, then pull the Qwen Coder model (for version tiers, refer to the hands-on tests in Chapter 4 of the book)
ollama pull qwen2.5-coder:7b
# Case-study volumes (Chapters 25-42) requirements: Node.js LTS, Git 2.x, PostgreSQL, Docker
node --version
git --version
psql --version
docker compose version
# After cloning both case repositories, check out the frozen tags (repository URLs are announced with the book's companion resources)
cd lab-management-system-nextjs
git checkout v0.3.86-20260926
npm ci
npm run dev
# Run the test defense suite bundled with the case repository (Vitest)
npm run test
```

### Directory Structure

```
src/
├── 代码清单1-* … 代码清单39-*   # Chapters 1-39, 62 listing files in total (named 代码清单N-M_ 描述.扩展名)
└── extracted_code_manifest.json   # Index of all listings (title/lang/chapter_file/line/extracted_file/source)
```
