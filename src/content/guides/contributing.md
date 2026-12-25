---
title: 参与贡献
description: 开发流程、提交信息规范、代码检查与 Pull Request 要求。
section: 工程
order: 3
minutes: 2
---

## 行为准则

希望社区对每个人都是友好、尊重的。请阅读完整的[行为准则](https://callstack.com/code-of-conduct/?utm_source=github.com&utm_medium=referral&utm_campaign=react-native-paper&utm_term=code-of-conduct)，了解哪些行为会被接受、哪些不会被容忍。

## 开发流程

核心团队直接在 GitHub 上工作，所有进展都是公开的。

1. Fork 仓库，并从 `main` 创建分支。
2. 使用 `.nvmrc` 中指定的 Node.js 版本。
3. 在根目录执行 `yarn` 安装开发环境。
4. 完成修改，并在示例应用中验证后再提交 Pull Request。

第一次提交 PR 时，可以参考 [How to Contribute to an Open Source Project on GitHub](https://egghead.io/courses/how-to-contribute-to-an-open-source-project-on-github)。

## 提交信息规范

提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/zh-hans/)：

- `fix`：缺陷修复，例如修复深色主题下的按钮颜色。
- `feat`：新增功能，例如加入 Snackbar 组件。
- `refactor`：代码重构，例如调整组件目录结构。
- `docs`：文档变更，例如补充 Button 的用法示例。
- `test`：新增或更新测试。
- `chore`：工具链变更，例如修改 CI 配置。
- `BREAKING CHANGE`：破坏性变更，例如修改组件 API。

提交时，pre-commit hook 会检查提交信息是否符合上述格式。

## 代码检查与测试

项目使用 `typescript` 做类型检查、`eslint` 与 `prettier` 做检查与格式化、`jest` 做测试。pre-commit hook 会在提交时验证这些检查；也可以手动执行：

- `yarn typecheck`：用 `tsc` 做类型检查。
- `yarn lint`：用 `eslint` 与 `prettier` 检查代码。
- `yarn test`：用 `jest` 运行单元测试。

## 提交 Pull Request

- 尽量保持 PR 小而有焦点，一次只做一件事。
- 确认 `typecheck`、`lint` 与所有测试通过。
- 预览文档，确保视觉效果正常。
- 按 Pull Request 模板填写说明。

开发组件时：

- 遵循 [Material Design 官方指南](https://m3.material.io/)。
- 为每个 prop 写简短说明，方便生成文档。
- 提供组件用法示例。
- 修改 API 或新增组件时，同步更新 TypeScript 类型定义。

更多细节见仓库中的 [CONTRIBUTING.md](https://github.com/callstack/react-native-paper/blob/main/CONTRIBUTING.md)。
