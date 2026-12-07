# 贡献指南 (Contributing Guide)

欢迎为 **六级通 CET-6** 贡献新的高频考纲词条、真题翻译热点、高分押题范文或功能改进！

## 1. 本地开发准备

```bash
git clone <repository-url>
cd cet6-master
npm install
npm run dev
```

打开终端提示的 `http://localhost:5173` 即可进行移动端实时调试。

## 2. 扩充离线题库数据结构

所有离线题库均采用强类型 TypeScript 定义（见 `src/types.ts`），新增内容后运行 `npm run build` 即可自动完成类型校验：

| 内容模块 | 数据文件路径 | 结构说明 |
| :--- | :--- | :--- |
| 高频单词 | `src/data/vocabPart1.ts` / `src/data/vocabPart2.ts` | 包含 `word`、`phonetic`、`pos`、`meaning`、`freq`、`collocations`、`example`、`memoryTip` |
| 常考翻译 | `src/data/translations.ts` | 分为 `TRANSLATION_PHRASES`（热词短语）与 `TRANSLATION_SENTENCES`（整句自测 + 得分点关键词） |
| 押题作文与模板 | `src/data/essaysPart1.ts` / `src/data/essaysPart2.ts` | 分为 `PREDICTED_ESSAYS`（含 `clozeTargets` 挖空目标词伙）与 `ESSAY_TEMPLATES`（含 `[槽位]` 占位符） |

## 3. 提交规范

请保持清晰的提交信息前缀：

- `feat:` 新增功能或交互体验
- `content:` 新增或校对单词、翻译、作文题库
- `fix:` 修复 Bug 或样式问题
- `docs:` 文档与说明更新
- `chore:` 构建脚本、依赖或 CI 配置调整

提交 PR 前请确保运行 `npm run build` 无 TypeScript 报错。
