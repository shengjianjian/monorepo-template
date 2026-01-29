# Monorepo JianJian

一个基于 pnpm workspace 的现代化前端 Monorepo 项目模板，集成完整的前端工程化工具和最佳实践。

## 📁 项目结构

```
monorepo-template/
├── apps/                    # 应用程序
│   ├── frontend/
│   │   ├── web/            # Web 前端应用 (Vue 3 + Vite)
│   │   └── mobile/         # 移动端应用
│   └── backend/            # 后端服务
├── packages/               # 共享包
│   ├── components/         # 共享组件库
│   ├── utils/              # 工具函数库
│   └── cli/                # CLI 工具
├── docs/                   # 文档
├── scripts/                # 构建脚本
└── package.json            # 根包配置
```

## 🛠 技术栈

- **包管理器**: pnpm 10.28.0
- **构建工具**: Vite 7.x, Rollup 4.x
- **前端框架**: Vue 3.5.x
- **语言**: TypeScript 5.9.x
- **测试**: Vitest 4.x
- **代码规范**: ESLint 9.x + Prettier 3.x
- **Git 规范**: Husky + lint-staged + Commitizen + commitlint
- **拼写检查**: cspell

## 🚀 快速开始

### 环境要求

- Node.js >= 22.12.0
- pnpm >= 10.28.0
- npm >= 11.7.0

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
# 开发 packages
pnpm run dev:packages

# 运行测试
pnpm run vitest
```

### 构建

```bash
# 构建所有 packages
pnpm run build:packages
```

## 📜 脚本命令

| 命令                       | 说明                     |
| -------------------------- | ------------------------ |
| `pnpm run dev:packages`    | 开发模式构建 packages    |
| `pnpm run build:packages`  | 生产模式构建 packages    |
| `pnpm run vitest`          | 运行测试                 |
| `pnpm run lint:eslint`     | ESLint 代码检查          |
| `pnpm run lint:prettier`   | Prettier 代码格式化      |
| `pnpm run lint:spellcheck` | 拼写检查                 |
| `pnpm run commit`          | 交互式提交 (Commitizen)  |
| `pnpm run precommit`       | 提交前检查 (lint-staged) |

## 🏗 Packages 说明

### @monorepo-template/packages-utils

工具函数库，提供通用的 JavaScript/TypeScript 工具函数。

- 构建格式: CJS, ESM

### @monorepo-template/packages-components

Vue 3 组件库，提供可复用的 UI 组件。

- 构建格式: CJS, ESM, IIFE
- 依赖: @monorepo-template/packages-utils

### @monorepo-template/packages-cli

CLI 工具包，提供命令行工具支持。

## 📝 代码提交规范

本项目使用 [Commitizen](https://commitizen.github.io/cz-cli/) 和 [cz-git](https://cz-git.qbb.sh/) 规范提交信息。

```bash
# 使用交互式提交
pnpm run commit
```

提交类型：

- `feat`: 新功能
- `fix`: 修复问题
- `docs`: 文档变更
- `style`: 代码格式（不影响代码运行的变动）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

## 🔧 配置说明

### ESLint

使用 ESLint 9.x 扁平配置，支持 TypeScript 和 Vue 3。

### Prettier

代码格式化配置位于 `prettier.config.js`。

### TypeScript

根目录 `tsconfig.json` 提供基础配置，各包可继承并覆盖。

## 📄 许可证

ISC
