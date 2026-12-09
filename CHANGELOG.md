# Changelog

All notable changes to **六级通 CET-6 (cet6-master)** will be documented in this file.

## [v2.1.0] - 2026-12-09

### Added & Enhanced
- **真实 Apple iOS 26 液态玻璃折射引擎（Liquid Glass）**：
  - 引入项目级 `.agents/skills/liquid-glass`（MIT）与零依赖 `src/utils/liquid-glass.js`，在 Chromium / Android WebView 上通过 Canvas 位移贴图 + SVG `feDisplacementMap` + RGB 色散滤镜实现真实的玻璃边缘折射与棱镜光晕。
  - 重构悬浮 5 标签底栏 `LiquidGlassDock.tsx`（含弹性滑动玻璃激活胶囊与触控微光）与深浅双色柔光折射环境背景。
- **Card 3D 透视倾斜 + 径向反射流光 + Spring 物理阻尼回正**：
  - 全新封装 `LiquidGlassCard.tsx`，内置二阶弹簧阻尼求解器（追踪刚度 280 / 松手欠阻尼 16，静止后自动停止 `requestAnimationFrame` 零耗电）。
  - 支持触摸与指针实时 3D `perspective(880px)` 透视倾斜、表面径向镜面流光与 1.5px 玻璃高光边随指尖游走，并无缝融合词库闪卡的左右滑动手势。
- **签名版 v2.1.0 Release APK**：升级 `versionCode 3` / `versionName 2.1.0`，保持与 `v2.0.0` 同一正式签名证书，支持安卓手机直接覆盖升级无损保留本地数据。

## [v2.0.0] - 2026-12-09

### Major Features (All v1.0 Roadmap Goals Completed)
- **520+ 真题核心词汇 + 自定义词表导入**：
  - 内置离线高频词库从 120 词大幅扩充至 **520 个零重复六级真题核心词**（`vocabPart1.ts`–`vocabPart6.ts`），覆盖 6 大考纲分类。
  - 新增 **Apple Sheet 自定义词表导入弹窗**，支持粘贴 `单词 - 释义` / `单词 | 音标 | 词性 | 释义 | 例句` 或上传 `.txt / .csv / .json` 文件，自动去重并融入艾宾浩斯复习队列、全词表检索与 10 词测验。
  - 闪卡新增**左右滑动触控手势**（右滑标记掌握 / 左滑重测），词表页支持分段加载以保持 520+ 词条 60fps 流畅滚动。
- **全新六级听力精听与跟读模块**：
  - 新增 **60 条六级听力高频短语与干扰陷阱**（支持「听音盲测」模式）及 **10 篇真题级听力脚本**（覆盖长对话、听力篇章与讲座/讲话 3 大题型与 6 大场景）。
  - 升级 `tts.ts` 支持序列播放与 **2.2s 句间跟读停顿**、三档语速切换（`0.75x / 1.0x / 1.15x`）、盲听模式、交互式**听写关键词挖空**与每篇 4 选 1 真题选择题解析。
- **30 分钟完整段落翻译计时模拟考场**：
  - 翻译热词扩充至 **100 条**，并全新上线 **8 篇真题级 160–210 汉字完整段落翻译模拟**。
  - 内置 **30:00 考试倒计时**、实时英文词数统计、交卷后逐句采分点黄色高亮精讲、段落重构策略与 **15 分制自评核对表**（自动持久化草稿与成绩）。
- **押题作文扩充至 12 篇**：新增「大学生消费理性与财务规划」「全球化时代的跨文化交流与互鉴」两篇热点高分范文。
- **Apple HIG 视觉与交互全面重构**：
  - 采用大标题折叠毛玻璃顶栏、悬浮液态毛玻璃五标签底栏（今日 / 词库 / 听力 / 翻译 / 写作）、Apple Fitness 风格 SVG 每日打卡圆环、iOS 分组卡片与纯黑 OLED 深色模式。
  - 优化 Vite `manualChunks` 独立拆分词库与题库包，并将 PWA `sw.js` 升级为页面导航 Network-First 策略。
- **正式签名版 Release APK 支持**：
  - 为 `android/app/build.gradle` 集成基于 `keystore.properties` / CI 环境变量的 V1+V2 正式签名构建体系，升级至 `versionCode 2` / `versionName 2.0.0`。

## [v1.0.0] - 2026-12-07

### Added
- 首个离线版本上线：120 高频核心词与艾宾浩斯复习卡片、72 条翻译热词与 24 句整句自测、10 篇押题范文挖空背诵与 30 条万能模板、Capacitor 8 原生安卓工程与离线 TTS、夜间模式与 JSON 备份。
