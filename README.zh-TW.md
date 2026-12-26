# OpenCode 從入門到專案實踐 - 程式碼清單

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | 繁體中文 | [Deutsch](README.de.md) | [Español](README.es.md)

## 關於本書

《OpenCode 從入門到專案實踐》是一本基於 OpenCode v2.0.x 官方檔案快照（2026-10-04 抓取）寫作、直接從 v2 講起的全景實戰書：以「不鎖廠商的開源 AI 編碼棧」為主線，從 0 元本地模型（Ollama＋Qwen）或每月 10 美元的 OpenCode Go 訂閱任一路徑起步，經 v2 全新定製體系，在兩個真實 Next.js 15＋React 19 案例倉上走完從安裝到可部署多租戶 SaaS 的完整路線。寫作期發現的功能變化統一記入附錄版本漂移清單，正文口徑保持穩定。

全書 42 章五卷：卷一三端安裝與模型接入，卷二會話、規則、許可權與恢復，卷三定製體系（設定全解、agents、commands、skills、plugins、MCP、policies、worktrees），卷四專案一實驗室管理系統（架構到容器化 CI），卷五專案二 SaaS 多租戶多應用身份平臺進階（到生產部署）。你不需要 AI 編碼工具的使用經驗：有基本程式設計經驗、會用指令列即可開讀；Windows 讀者按第 2 章獨立二進位制安裝專節起步，案例卷涉及 Next.js 專案，有前端經驗會更順，沒有也能跟跑。

## 本書特點

**第一，從 v2 講起的新一代教程。** 基於 v2.0.x 官方檔案快照寫作，版本漂移內容統一進附錄，買六個月後內容仍然對得上介面。

**第二，v2 全新定製體系，一卷系統講解。** 設定全解、自定義 agents／commands／skills、外掛、MCP、policies、worktrees 逐章展開，交付一套個人或團隊級「開箱即用」設定模板。

**第三，雙真實案例倉貫穿，終點不是示範小工具。** 專案一實驗室管理系統從架構走到容器化 CI，專案二收束於可部署的多租戶 SaaS，兩倉均凍結 tag、構建流水線全綠，程式碼清單與倉庫一一對應，clone 即跑。

**第四，模型無關，全譜系可復現。** 全書 42 章的每一個實操，都可在 0 元本地棧（Ollama＋Qwen）與 OpenCode Go 訂閱兩條路線中任選一條完整復現，另有 20 餘個原生雲廠商 provider 任你切換。

**第五，TUI／Desktop／Web 三端協同一次講透。** 三端自 v2.0 起同一版本線，Web 端經 opencode pair 遠端驅動同一會話，第 41 章用生產專案完成一次真實迭代。

**第六，每章交付物導向，Windows 上手專節。** 學完的標準不是「讀完」，是章末驗收清單逐項達成；官方包管理器不支援 Windows 的痛點，在第 2 章以獨立二進位制安裝專節正面處理。

## 案例倉庫

| 倉庫名 | 說明 |
| :--- | :--- |
| lab-management-system-nextjs @ v0.3.86-20260926 | 基於 Next.js 15 / React 19 / TypeScript 的實驗室管理系統貫穿專案，覆蓋架構對話、資料模型、業務模組、測試、除錯到容器化 CI 的全流程 |
| saas-identity-platform-nextjs @ v0.7.69-20260926 | 基於 Next.js 15 / React 19 / TypeScript 的 SaaS 多租戶多應用身份平臺，覆蓋多租戶設計、JWT 認證授權、團隊協作與生產部署進階 |

> 配套案例倉庫為獨立可跑工程，均以凍結 tag 釋出，含完整測試與 CI，clone 即跑；倉庫地址隨本書配書資源公佈。

## 程式碼清單說明

本書所有程式碼清單均收錄於本目錄，對應書稿中「程式碼清單 N-M」標題塊。

### 執行環境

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

### 目錄結構

```
src/
├── 代码清单1-* … 代码清单39-*   # 第 1-39 章，共 62 个清单文件（命名「代码清单N-M_ 描述.扩展名」）
└── extracted_code_manifest.json   # 全部清单索引（title/lang/chapter_file/line/extracted_file/source）
```
