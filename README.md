# Research Paper Workflow Skills

这是一个面向 Codex 的论文工作流插件包，内置两个可独立调用的 skill：

- `paper-explainer`：把论文完整拆成通俗解读、核心贡献、方法流程、实验逻辑、参数含义、局限性和可复现实例。
- `paper-code-reproducer`：根据论文实现代码、补实验脚本、补验证测试、生成原理讲解和从环境配置开始的使用教程。

插件内部采用标准 Codex plugin 结构：

```text
plugins/research-paper-workflow/
├── .codex-plugin/
│   └── plugin.json
└── skills/
    ├── paper-explainer/
    └── paper-code-reproducer/
```

## 环境要求

- Node.js `>=18.18.0`
- 已安装 Codex，并且本机存在可写的 `~/.codex` 目录
- 如果要从 GitHub 直接安装，需要能访问 GitHub

## 推荐安装：使用 skills CLI

如果只需要安装两个 Agent Skills，推荐使用通用 `skills` CLI：

```bash
npx skills add swordfate3/research-paper-workflow-skills --skill '*' -a codex -g -y
```

也可以只安装其中一个：

```bash
npx skills add swordfate3/research-paper-workflow-skills --skill paper-explainer -a codex -g -y
npx skills add swordfate3/research-paper-workflow-skills --skill paper-code-reproducer -a codex -g -y
```

查看仓库里有哪些 skill：

```bash
npx skills add swordfate3/research-paper-workflow-skills --list
```

这会把 skill 安装到 Codex 的全局 skill 目录。安装后建议重启 Codex，让新 skill 被重新扫描。

## 可选安装：完整 Codex 插件包

如果你希望连 `plugins/research-paper-workflow/.codex-plugin/plugin.json` 这个 Codex plugin bundle 也一起复制到 `~/.codex/plugins/`，可以使用本仓库自带的安装器：

```bash
npx --yes github:swordfate3/research-paper-workflow-skills
```

如果要先查看会安装什么，不实际写入：

```bash
npx --yes github:swordfate3/research-paper-workflow-skills --dry-run
```

如果你的 Codex 配置目录不是默认的 `~/.codex`：

```bash
npx --yes github:swordfate3/research-paper-workflow-skills --codex-home /path/to/.codex
```

安装器会复制：

- 插件包到 `~/.codex/plugins/research-paper-workflow`
- 两个 skill 到 `~/.codex/skills/paper-explainer` 和 `~/.codex/skills/paper-code-reproducer`

## 本地开发安装

在仓库根目录运行：

```bash
npm run dry-run
npm run install:local
```

也可以直接执行安装器：

```bash
node bin/install.mjs --help
node bin/install.mjs --list
node bin/install.mjs --dry-run
node bin/install.mjs
```

## 使用方式

论文通俗解读：

```text
$paper-explainer 请完整通俗解读这篇论文，并结合一个具体数据例子说明核心算法。
```

论文代码复现：

```text
$paper-code-reproducer 根据 paper_md 目录和论文内容完整复现实验代码，补测试、文档和使用教程。
```

更推荐给出明确输入：

```text
$paper-code-reproducer
论文 Markdown 在 paper_md/，目标项目在当前目录。
请实现论文算法、实验入口、参数说明、验证测试、README 使用教程和 docs 原理解读。
```

## 验证发布包

发布或推送前建议运行：

```bash
npm run dry-run
npm run pack:dry-run
```

如果本地装有 OpenAI skills 的校验脚本，也可以分别校验：

```bash
python /home/fate/.codex/skills/.system/skill-creator/scripts/quick_validate.py plugins/research-paper-workflow/skills/paper-explainer
python /home/fate/.codex/skills/.system/skill-creator/scripts/quick_validate.py plugins/research-paper-workflow/skills/paper-code-reproducer
```

## 设计边界

这个插件不能保证“一次调用就神奇复现任何论文”。它的作用是把论文复现流程标准化：先提取论文目标和实验表，再实现最小闭环，再补完整实验、文档、测试和缺口报告。复杂论文通常需要多轮执行、验证和修正。
