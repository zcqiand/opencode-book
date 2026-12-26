# OpenCode: de los fundamentos a la práctica de proyectos - Listados de código

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | Español

## Sobre este libro

«OpenCode: de los fundamentos a la práctica de proyectos» es un libro práctico integral escrito a partir de una instantánea de la documentación oficial de OpenCode v2.0.x (capturada el 2026-10-04) que comienza directamente en la v2: con un stack de codificación con IA de código abierto y sin dependencia de proveedor como hilo conductor, parte de modelos locales gratuitos (Ollama + Qwen) o de la suscripción OpenCode Go de 10 dólares al mes, recorre el nuevo sistema de personalización de la v2 y completa en dos repositorios de ejemplo reales de Next.js 15 + React 19 la ruta completa desde la instalación hasta un SaaS multiinquilino desplegable. Los cambios funcionales detectados durante la redacción se registran de forma unificada en la lista de deriva de versiones del apéndice, manteniendo estable el texto principal.

El libro consta de 42 capítulos en cinco volúmenes: el volumen 1 trata la instalación en los tres clientes y el acceso a modelos; el volumen 2, las sesiones, reglas, permisos y recuperación; el volumen 3, el sistema de personalización (referencia completa de configuración, agents, commands, skills, plugins, MCP, policies y worktrees); el volumen 4, el proyecto 1, el sistema de gestión de laboratorio (de la arquitectura a la CI en contenedores); y el volumen 5, el proyecto 2, la plataforma de identidad SaaS multiinquilino y multiaplicación en nivel avanzado (hasta el despliegue en producción). No necesitas experiencia previa con herramientas de codificación con IA: con conocimientos básicos de programación y manejo de la línea de comandos puedes empezar a leer. Los lectores de Windows comienzan con la sección dedicada a la instalación mediante binario independiente del capítulo 2; los volúmenes de casos abordan proyectos Next.js, así que la experiencia en frontend ayuda, aunque no es imprescindible para seguirlos.

## Características del libro

**Primera, un tutorial de nueva generación que empieza en la v2.** Escrito a partir de la instantánea de la documentación oficial v2.0.x; los contenidos sobre deriva de versiones se agrupan en el apéndice, de modo que el libro sigue coincidiendo con la interfaz seis meses después de la compra.

**Segunda, el nuevo sistema de personalización de la v2, explicado de forma sistemática en un volumen.** La referencia completa de configuración, los agents/commands/skills personalizados, los plugins, MCP, las policies y los worktrees se desarrollan capítulo a capítulo y entregan una plantilla de configuración «lista para usar» a nivel personal o de equipo.

**Tercera, dos repositorios de ejemplo reales recorren todo el libro; la meta no es una herramienta de demostración.** El proyecto 1, el sistema de gestión de laboratorio, avanza desde la arquitectura hasta la CI en contenedores; el proyecto 2 culmina en un SaaS multiinquilino desplegable. Ambos repositorios tienen etiquetas congeladas y pipelines de compilación en verde, y los listados de código se corresponden uno a uno con los repositorios: clonar y ejecutar.

**Cuarta, independiente del modelo y reproducible en todo el espectro.** Cada práctica de los 42 capítulos puede reproducirse por completo por cualquiera de las dos rutas: el stack local gratuito (Ollama + Qwen) o la suscripción OpenCode Go; además, puedes cambiar entre más de 20 proveedores nativos de la nube.

**Quinta, la colaboración entre los tres clientes TUI/Desktop/Web, explicada de una vez.** Los tres clientes comparten la misma línea de versión desde la v2.0; el cliente Web controla remotamente la misma sesión mediante opencode pair, y el capítulo 41 completa una iteración real en un proyecto de producción.

**Sexta, cada capítulo está orientado a entregables, con una sección dedicada para Windows.** El criterio para considerar un capítulo terminado no es «haberlo leído», sino cumplir punto por punto la lista de aceptación al final del capítulo; el problema de que el gestor de paquetes oficial no admite Windows se aborda de frente en el capítulo 2 con una sección dedicada a la instalación mediante binario independiente.

## Repositorios de ejemplo

| Repositorio | Descripción |
| :--- | :--- |
| lab-management-system-nextjs @ v0.3.86-20260926 | Proyecto transversal de sistema de gestión de laboratorio basado en Next.js 15 / React 19 / TypeScript; cubre todo el flujo desde las conversaciones de arquitectura y el modelo de datos hasta los módulos de negocio, las pruebas, la depuración y la CI en contenedores |
| saas-identity-platform-nextjs @ v0.7.69-20260926 | Plataforma de identidad SaaS multiinquilino y multiaplicación basada en Next.js 15 / React 19 / TypeScript; cubre el diseño multiinquilino, la autenticación y autorización JWT, la colaboración en equipo y el despliegue avanzado en producción |

> Los repositorios de ejemplo que acompañan al libro son proyectos independientes y ejecutables, todos publicados con etiquetas congeladas, con pruebas completas y CI: clonar y ejecutar; las direcciones de los repositorios se anuncian junto con los recursos adicionales del libro.

## Sobre los listados de código

Todos los listados de código del libro están recopilados en este directorio y corresponden a los bloques de título "代码清单 N-M" (Listado N-M) del manuscrito.

### Entorno de ejecución

```bash
# Elige una de las dos vías de acceso a modelos: suscripción OpenCode Go (en la nube, capítulo 3) o stack local gratuito Ollama + Qwen (capítulo 4)
# Instalación de OpenCode CLI v2 (macOS/Linux; los lectores de Windows siguen la sección dedicada al binario independiente del capítulo 2 del libro)
curl -fsSL https://opencode.ai/v2/install | bash
opencode --version
# Stack local gratuito: tras instalar Ollama, descarga el modelo Qwen Coder (los niveles de versión se basan en las mediciones del capítulo 4 del libro)
ollama pull qwen2.5-coder:7b
# Requisitos de los volúmenes de casos (capítulos 25-42): Node.js LTS, Git 2.x, PostgreSQL, Docker
node --version
git --version
psql --version
docker compose version
# Tras clonar los dos repositorios de ejemplo, cambia a las etiquetas congeladas (las direcciones de los repositorios se anuncian junto con los recursos adicionales del libro)
cd lab-management-system-nextjs
git checkout v0.3.86-20260926
npm ci
npm run dev
# Ejecuta la defensa de pruebas incluida en el repositorio de ejemplo (Vitest)
npm run test
```

### Estructura de directorios

```
src/
├── 代码清单1-* … 代码清单39-*   # Capítulos 1-39, 62 archivos de listado en total (nombre: 代码清单N-M_ 描述.扩展名)
└── extracted_code_manifest.json   # Índice de todos los listados (title/lang/chapter_file/line/extracted_file/source)
```
