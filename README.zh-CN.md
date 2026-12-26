# OpenCode 从入门到项目实践 - 代码清单

[English](README.md) | [日本語](README.ja.md) | 简体中文 | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## 关于本书

《OpenCode 从入门到项目实践》是一本基于 OpenCode v2.0.x 官方文档快照（2026-10-04 抓取）写作、直接从 v2 讲起的全景实战书：以「不锁厂商的开源 AI 编码栈」为主线，从 0 元本地模型（Ollama＋Qwen）或每月 10 美元的 OpenCode Go 订阅任一路径起步，经 v2 全新定制体系，在两个真实 Next.js 15＋React 19 案例仓上走完从安装到可部署多租户 SaaS 的完整路线。写作期发现的功能变化统一记入附录版本漂移清单，正文口径保持稳定。

全书 42 章五卷：卷一三端安装与模型接入，卷二会话、规则、权限与恢复，卷三定制体系（配置全解、agents、commands、skills、plugins、MCP、policies、worktrees），卷四项目一实验室管理系统（架构到容器化 CI），卷五项目二 SaaS 多租户多应用身份平台进阶（到生产部署）。你不需要 AI 编码工具的使用经验：有基本编程经验、会用命令行即可开读；Windows 读者按第 2 章独立二进制安装专节起步，案例卷涉及 Next.js 项目，有前端经验会更顺，没有也能跟跑。

## 本书特点

**第一，从 v2 讲起的新一代教程。** 基于 v2.0.x 官方文档快照写作，版本漂移内容统一进附录，买六个月后内容仍然对得上界面。

**第二，v2 全新定制体系，一卷系统讲解。** 配置全解、自定义 agents／commands／skills、插件、MCP、policies、worktrees 逐章展开，交付一套个人或团队级「开箱即用」配置模板。

**第三，双真实案例仓贯穿，终点不是示范小工具。** 项目一实验室管理系统从架构走到容器化 CI，项目二收束于可部署的多租户 SaaS，两仓均冻结 tag、构建流水线全绿，代码清单与仓库一一对应，clone 即跑。

**第四，模型无关，全谱系可复现。** 全书 42 章的每一个实操，都可在 0 元本地栈（Ollama＋Qwen）与 OpenCode Go 订阅两条路线中任选一条完整复现，另有 20 余个原生云厂商 provider 任你切换。

**第五，TUI／Desktop／Web 三端协同一次讲透。** 三端自 v2.0 起同一版本线，Web 端经 opencode pair 远程驱动同一会话，第 41 章用生产项目完成一次真实迭代。

**第六，每章交付物导向，Windows 上手专节。** 学完的标准不是「读完」，是章末验收清单逐项达成；官方包管理器不支持 Windows 的痛点，在第 2 章以独立二进制安装专节正面处理。

## 案例仓库

| 仓库名 | 说明 |
| :--- | :--- |
| lab-management-system-nextjs @ v0.3.86-20260926 | 基于 Next.js 15 / React 19 / TypeScript 的实验室管理系统贯穿项目，覆盖架构对话、数据模型、业务模块、测试、调试到容器化 CI 的全流程 |
| saas-identity-platform-nextjs @ v0.7.69-20260926 | 基于 Next.js 15 / React 19 / TypeScript 的 SaaS 多租户多应用身份平台，覆盖多租户设计、JWT 认证授权、团队协作与生产部署进阶 |

> 配套案例仓库为独立可跑工程，均以冻结 tag 发布，含完整测试与 CI，clone 即跑；仓库地址随本书配书资源公布。

## 代码清单说明

本书所有代码清单均收录于本目录，对应书稿中「代码清单 N-M」标题块。

### 运行环境

```bash
# 模型接入二选一：OpenCode Go 订阅（云端，第 3 章）或 0 元本地栈 Ollama＋Qwen（第 4 章）
# OpenCode CLI v2 安装（macOS/Linux；Windows 读者按书第 2 章独立二进制专节安装）
curl -fsSL https://opencode.ai/v2/install | bash
opencode --version
# 0 元本地栈：安装 Ollama 后拉取 Qwen Coder 模型（版本档位以书第 4 章实测为准）
ollama pull qwen2.5-coder:7b
# 案例卷（第 25-42 章）环境要求：Node.js LTS、Git 2.x、PostgreSQL、Docker
node --version
git --version
psql --version
docker compose version
# 克隆双案例仓库后切到冻结 tag（仓库地址随本书配书资源公布）
cd lab-management-system-nextjs
git checkout v0.3.86-20260926
npm ci
npm run dev
# 运行案例仓自带测试防线（Vitest）
npm run test
```

### 目录结构

```
src/
├── 代码清单1-* … 代码清单39-*   # 第 1-39 章，共 62 个清单文件（命名「代码清单N-M_ 描述.扩展名」）
└── extracted_code_manifest.json   # 全部清单索引（title/lang/chapter_file/line/extracted_file/source）
```
