# OpenCode – Von den Grundlagen zur Projektpraxis - Codelistings

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | Deutsch | [Español](README.es.md)

## Über dieses Buch

„OpenCode – Von den Grundlagen zur Projektpraxis“ ist ein umfassendes Praxisbuch, das auf Basis eines offiziellen Dokumentations-Snapshots von OpenCode v2.0.x (abgerufen am 2026-10-04) geschrieben wurde und direkt mit v2 beginnt. Leitmotiv ist ein herstellerunabhängiger Open-Source-KI-Coding-Stack: Sie starten entweder mit kostenlosen lokalen Modellen (Ollama + Qwen) oder mit dem OpenCode-Go-Abonnement für 10 US-Dollar pro Monat, durchlaufen das neue v2-Anpassungssystem und gehen auf zwei realen Next.js-15-+-React-19-Case-Repositories den kompletten Weg von der Installation bis zum deploybaren Multi-Tenant-SaaS. Funktionsänderungen, die während des Schreibens entdeckt wurden, sind einheitlich im Anhang zur Versionsdrift aufgeführt, sodass der Haupttext stabil bleibt.

Das Buch umfasst 42 Kapitel in fünf Bänden: Band 1 behandelt die Installation auf drei Clients und den Modellzugang, Band 2 Sitzungen, Regeln, Berechtigungen und Wiederherstellung, Band 3 das Anpassungssystem (vollständige Konfigurationsreferenz, agents, commands, skills, plugins, MCP, policies, worktrees), Band 4 Projekt 1, das Laborverwaltungssystem (von der Architektur bis zur containerisierten CI), und Band 5 Projekt 2, die fortgeschrittene SaaS-Plattform für Mandantenfähigkeit und mehrere Anwendungen (bis zur Produktionsbereitstellung). Vorkenntnisse mit KI-Coding-Tools sind nicht erforderlich: Grundlegende Programmiererfahrung und Kenntnisse der Kommandozeile genügen, um mit dem Lesen zu beginnen. Windows-Leser starten mit dem eigenen Abschnitt zur Installation als eigenständige Binärdatei in Kapitel 2; die Fallstudienbände behandeln Next.js-Projekte, daher hilft Frontend-Erfahrung, ist aber nicht Voraussetzung.

## Merkmale dieses Buchs

**Erstens, ein Lehrbuch der neuen Generation, das mit v2 beginnt.** Geschrieben auf Basis des offiziellen v2.0.x-Dokumentations-Snapshots; Inhalte zur Versionsdrift stehen gesammelt im Anhang, sodass das Buch auch sechs Monate nach dem Kauf noch zur Oberfläche passt.

**Zweitens, das völlig neue v2-Anpassungssystem in einem Band systematisch erklärt.** Vollständige Konfigurationsreferenz, eigene agents/commands/skills, Plugins, MCP, policies und worktrees werden Kapitel für Kapitel entfaltet und münden in eine sofort einsatzbereite Konfigurationsvorlage für Einzelpersonen oder Teams.

**Drittens, zwei reale Case-Repositories ziehen sich durch das ganze Buch – das Ziel ist kein Demo-Spielzeug.** Projekt 1, das Laborverwaltungssystem, reicht von der Architektur bis zur containerisierten CI; Projekt 2 schließt mit einem deploybaren Multi-Tenant-SaaS ab. Beide Repositories haben eingefrorene Tags und durchgehend grüne Build-Pipelines; die Codelistings entsprechen eins zu eins den Repositories – klonen und loslegen.

**Viertens, modellunabhängig und über das gesamte Spektrum reproduzierbar.** Jede praktische Übung in allen 42 Kapiteln lässt sich vollständig auf einem der beiden Wege reproduzieren – kostenloser lokaler Stack (Ollama + Qwen) oder OpenCode-Go-Abonnement –, und mehr als 20 native Cloud-Provider stehen zur freien Auswahl.

**Fünftens, das Zusammenspiel von TUI/Desktop/Web in einem Zug erklärt.** Alle drei Clients folgen seit v2.0 derselben Versionslinie; der Web-Client steuert dieselbe Sitzung über opencode pair remote, und Kapitel 41 führt eine echte Iteration an einem Produktionsprojekt durch.

**Sechstens, jedes Kapitel ist auf ein Ergebnis ausgerichtet, mit eigenem Einstiegsabschnitt für Windows.** Der Maßstab für „gelernt“ ist nicht „zu Ende gelesen“, sondern das Abhaken der Abnahme-Checkliste am Kapitelende; den Schmerzpunkt, dass der offizielle Paketmanager Windows nicht unterstützt, behandelt Kapitel 2 direkt in einem eigenen Abschnitt zur Installation als eigenständige Binärdatei.

## Fall-Repositories

| Repository | Beschreibung |
| :--- | :--- |
| lab-management-system-nextjs @ v0.3.86-20260926 | Durchgängiges Laborverwaltungsprojekt auf Basis von Next.js 15 / React 19 / TypeScript; deckt den gesamten Ablauf von Architekturgesprächen über Datenmodelle, Fachmodule, Tests und Debugging bis zur containerisierten CI ab |
| saas-identity-platform-nextjs @ v0.7.69-20260926 | SaaS-Plattform für Mandantenfähigkeit und mehrere Anwendungen auf Basis von Next.js 15 / React 19 / TypeScript; deckt Mandantenarchitektur, JWT-Authentifizierung und -Autorisierung, Teamzusammenarbeit sowie fortgeschrittene Produktionsbereitstellung ab |

> Die mitgelieferten Fall-Repositories sind eigenständig ausführbare Projekte, alle unter eingefrorenen Tags veröffentlicht, mit vollständigen Tests und CI – klonen und sofort starten; die Repository-URLs werden mit den Begleitressourcen des Buchs bekannt gegeben.

## Zu den Codelistings

Alle Codelistings des Buchs sind in diesem Verzeichnis gesammelt und entsprechen den Überschriftenblöcken "代码清单 N-M" (Listing N-M) im Manuskript.

### Laufzeitumgebung

```bash
# Eine der beiden Modellzugangswege wählen: OpenCode-Go-Abonnement (Cloud, Kapitel 3) oder kostenloser lokaler Stack Ollama + Qwen (Kapitel 4)
# Installation der OpenCode CLI v2 (macOS/Linux; Windows-Leser installieren gemäß dem eigenen Abschnitt zu eigenständigen Binärdateien in Kapitel 2 des Buchs)
curl -fsSL https://opencode.ai/v2/install | bash
opencode --version
# Kostenloser lokaler Stack: Nach der Installation von Ollama das Qwen-Coder-Modell ziehen (Versionsstufen nach den Messungen in Kapitel 4 des Buchs)
ollama pull qwen2.5-coder:7b
# Anforderungen der Fallstudienbände (Kapitel 25-42): Node.js LTS, Git 2.x, PostgreSQL, Docker
node --version
git --version
psql --version
docker compose version
# Nach dem Klonen beider Fall-Repositories auf die eingefrorenen Tags wechseln (Repository-URLs werden mit den Begleitressourcen des Buchs bekannt gegeben)
cd lab-management-system-nextjs
git checkout v0.3.86-20260926
npm ci
npm run dev
# Die im Fall-Repository enthaltene Testverteidigung (Vitest) ausführen
npm run test
```

### Verzeichnisstruktur

```
src/
├── 代码清单1-* … 代码清单39-*   # Kapitel 1-39, insgesamt 62 Listing-Dateien (Namensschema: 代码清单N-M_ 描述.扩展名)
└── extracted_code_manifest.json   # Index aller Listings (title/lang/chapter_file/line/extracted_file/source)
```
