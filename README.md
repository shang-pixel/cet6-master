<div align="center">

<img src="public/icon.svg" alt="六级通 CET-6 Logo" width="108" height="108" />

# 六级通 CET-6 (`cet6-master`)

**纯离线、零广告、开箱即用的大学英语六级（CET-6）安卓备考助手**

高频考试词库（艾宾浩斯间隔复习） · 常考汉译英热点自测 · 高分押题作文与挖空背诵 · 原生离线英语朗读

<p>
  <a href="https://github.com/shang-pixel/cet6-master/releases/latest">
    <img src="https://img.shields.io/github/v/release/shang-pixel/cet6-master?style=flat-square&logo=android&logoColor=white&color=3B5BDB&label=Download%20APK" alt="Latest Release" />
  </a>
  <a href="https://github.com/shang-pixel/cet6-master/actions/workflows/build-android-apk.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/shang-pixel/cet6-master/build-android-apk.yml?style=flat-square&logo=githubactions&logoColor=white&label=Android%20APK%20CI" alt="Build Status" />
  </a>
  <img src="https://img.shields.io/badge/Android-7.0%2B%20(API%2024~36)-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Android 7.0+" />
  <img src="https://img.shields.io/badge/React%2019-TypeScript%205-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Capacitor-8-119EFF?style=flat-square&logo=capacitor&logoColor=white" alt="Capacitor 8" />
  <a href="LICENSE">
    <img src="https://img.shields.io/github/license/shang-pixel/cet6-master?style=flat-square&color=059669" alt="MIT License" />
  </a>
</p>

<p>
  <a href="#-界面实机预览">📱 界面预览</a> ·
  <a href="#-核心功能亮点">✨ 核心功能</a> ·
  <a href="#-下载与安装使用">📥 下载安装</a> ·
  <a href="#-技术架构">🏗️ 技术架构</a> ·
  <a href="#-本地开发与编译-apk">🛠️ 本地编译</a> ·
  <a href="#-后续规划">🗺️ 路线图</a>
</p>

</div>

---

## 📖 项目简介

**六级通 CET-6** 是专为大学英语六级备考打造的轻量级移动端离线学习应用（安装包仅约 **4.1 MB**）。针对六级冲刺期最容易提分的三大板块——**核心高频词汇、中国文化与政经翻译、热点押题写作**——内置经过校对的结构化真题级离线题库，断网、无注册、无开屏广告，打开即可随时在宿舍、地铁或图书馆高效刷题。

---

## 📱 界面实机预览

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/home.png" alt="今日备考看板" width="210" />
      <br />
      <sub><b>今日备考看板</b><br />倒计时 · 连续打卡 · 活跃度</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/vocab.png" alt="高频单词记忆卡片" width="210" />
      <br />
      <sub><b>高频单词记忆卡片</b><br />艾宾浩斯队列 · 搭配 · 速记</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/translation.png" alt="常考翻译整句自测" width="210" />
      <br />
      <sub><b>常考翻译整句自测</b><br />改革开放 · 得分点高亮 · 技巧</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/essay.png" alt="押题作文挖空背诵" width="210" />
      <br />
      <sub><b>押题作文挖空背诵</b><br />一键遮盖词伙 · 点击核对</sub>
    </td>
  </tr>
</table>

---

## ✨ 核心功能亮点

### 1. 今日备考看板
- **考试倒计时 & 每日目标**：自定义目标 CET-6 考试日期与每日背词数量（15 / 20 / 30 / 50 词），实时追踪完成进度与连续打卡天数。
- **每日学习推送**：按日期自动轮换今日常考翻译热词与必背写作金句，搭配近 7 天学习活跃度柱状图。

### 2. 高频考试词库（内置 120 真题核心词）
- **六大高频分类**：`高频动词` · `学术形容词` · `社会与经济` · `科技与创新` · `文化与教育` · `逻辑与抽象`，每条词汇均配有 **IPA 音标、考频星级、真题高频搭配、双语真题例句、词根词缀速记点拨**。
- **艾宾浩斯间隔复习卡片**：
  - 点击 **「不认识」**：本轮队列中 3 张卡片后自动重现，并标记 5 分钟复习；
  - 点击 **「模糊」**：12 小时后安排巩固；
  - 点击 **「认识」**：按 `1 天 → 3 天 → 7 天 → 15 天 → 30 天` 递增间隔排入复习计划。
- **多模式训练**：支持「记忆卡片」「高频词表（中英即时搜索 + 生词本/掌握状态筛选）」「极速 10 词四选一自测（错题自动归入易错巩固）」。

### 3. 常考翻译短句（72 条高频热词 + 24 句真题整句）
- **六大必考主题**：政策与经济（改革开放 `reform and opening-up`、高质量发展、乡村振兴、共同富裕、新质生产力、一带一路、人类命运共同体）、科技与创新（高铁网、移动支付、新能源汽车、人工智能、载人航天）、文化与传统（非物质文化遗产、丝绸之路、中医、二十四节气、茶文化）、生态与环保（双碳目标、绿水青山就是金山银山、生物多样性）、教育与民生（人口老龄化、终身学习、社会保障）以及万能句型。
- **短语遮盖自测**：一键隐藏全部英文译法，点击任意卡片核对。
- **整句互动自测**：先读中文 → 按需展开「核心词提示」→ 可在「自己试译」草稿区试写 → 展开对照**得分点黄色高亮**参考译文与**翻译技巧解析**（无主句处理、长定语后置、四字格意译等）。

### 4. 热点押题作文（10 篇高分范文 + 30 条万能模板）
- **10 大押题方向**：AI 与大学生自主思考、短视频时代的深度阅读、终身学习、弥合银发数字鸿沟、传统文化创新表达、校园低碳生活、团队协作与个人能力、心理韧性、科技与人文素养、实践与书本结合。
- **高效背诵工具栏**：
  - **审题与三段提纲**：附带全英文真题 Directions、破题思路与结构拆解；
  - **高分亮点高亮**：一键标出阅卷加分词伙；
  - **挖空背诵模式**：自动将范文中的核心加分词伙转为交互式填空，点击逐个核对；
  - **逐句双语对照 & 段落朗读**：支持全文或单段英文语音跟读；
  - **30 条万能模板**：覆盖开头破题、展开论证、举例数据、让步辩证、结尾升华，`[槽位]` 高亮标出，一键复制。

### 5. 离线语音、护眼与数据安全
- **双端离线英文朗读**：安卓 APK 内置 `@capacitor-community/text-to-speech` 直接调用手机原生离线 TTS 引擎（已适配 Android 11+ `TTS_SERVICE` 查询声明），支持英式/美式口音与 `0.75x / 1.0x / 1.15x` 三档语速；浏览器端自动回退 Web Speech API。
- **夜间护眼模式**：宿舍关灯刷词更柔和，状态本地持久化。
- **100% 本地隐私 & JSON 备份**：无需账号、不上传任何数据，支持在设置中一键导出/导入 JSON 学习进度文件，换机不丢记录。

---

## 📊 内置离线题库一览

| 模块 | 内容规模 | 典型覆盖主题 | 互动学习模式 |
| :--- | :---: | :--- | :--- |
| **高频考试词汇** | **120 词** | 高频动词、学术形容词、社经、科技、文教、逻辑 | 艾宾浩斯闪卡 / 生词本 / 检索 / 10 词测验 |
| **常考翻译热词** | **72 条** | 改革开放、高质量发展、新质生产力、非遗、双碳 | 主题筛选 / 遮盖自测 / TTS 朗读 / 收藏 |
| **真题整句翻译** | **24 句** | 政经、科技、文化、生态、民生五大高频真题题材 | 核心词提示 / 手写草稿 / 得分点高亮 / 技巧 |
| **热点押题范文** | **10 篇** | 观点思辨、现象剖析、问题解决、名言哲理、文化 | 三段提纲 / 高分高亮 / **挖空背诵** / 逐句译文 |
| **万能高分模板** | **30 条** | 开头、论证、举例、让步辩证、结尾升华 | `[槽位]` 标注 / 一键复制 / 朗读 / 收藏 |

---

## 📥 下载与安装使用

### 方式一：直接下载安卓安装包 APK（推荐，开箱即用）

1. 前往本仓库右侧 [**Releases 最新版本页**](https://github.com/shang-pixel/cet6-master/releases/latest) 下载 `CET6-Master-v1.0.apk`（约 4.1 MB）。
2. 将 APK 传至安卓手机点击安装（首次安装第三方 APK 时，在系统弹窗中允许「安装未知应用」即可）。
3. **语音朗读提示**：若手机未预装英文离线语音包，可在手机 `系统设置 → 辅助功能 / 语言与输入法 → 文字转语音 (TTS)` 中选择或下载任意英文语音引擎。

### 方式二：手机浏览器免安装体验（PWA 离线可用）

本项目已配置完整的 `manifest.webmanifest` 与离线 Service Worker：
1. 在电脑端执行 `npm run build && npm run preview`。
2. 手机与电脑连接同一 Wi-Fi，用安卓 Chrome / Edge 打开终端显示的局域网地址（如 `http://192.168.x.x:4173`）。
3. 点击浏览器右上角菜单 → **「添加到主屏幕 / 安装应用」**，即可生成桌面图标并完全断网离线使用。

---

## 🏗️ 技术架构

```mermaid
flowchart LR
  UI["React 19 + Tailwind CSS v4<br/>移动端四标签界面 & 夜间模式"] --> CTX["AppContext 状态中心"]
  CTX --> SRS["简化艾宾浩斯复习引擎<br/>& localStorage JSON 持久化"]
  CTX --> DATA["纯离线强类型题库<br/>词汇 / 翻译 / 押题作文"]
  CTX --> TTS["统一语音抽象层 tts.ts"]
  TTS -->|"Android 原生环境"| CAP["Capacitor 8 +<br/>Native Android TextToSpeech"]
  TTS -->|"浏览器 / PWA 环境"| WEB["Web Speech API +<br/>Service Worker 离线缓存"]
```

<details>
<summary><b>📂 点击展开项目目录结构</b></summary>

```text
cet6-master/
├── .github/
│   ├── ISSUE_TEMPLATE/             # Bug 反馈与题库补充模板
│   └── workflows/
│       └── build-android-apk.yml   # GitHub Actions 自动编译与 Tag 发版 APK
├── android/                        # Capacitor 原生 Android Studio / Gradle 工程
│   └── app/src/main/
│       ├── AndroidManifest.xml     # 已含 Android 11+ TTS_SERVICE <queries>
│       └── res/                    # 自定义自适应桌面图标与资源
├── docs/screenshots/               # README 实机界面截图
├── public/
│   ├── icon.svg                    # 应用矢量图标
│   ├── manifest.webmanifest        # PWA 应用清单
│   └── sw.js                       # 浏览器端离线缓存 Service Worker
├── src/
│   ├── components/
│   │   ├── HomeView.tsx            # 今日备考看板
│   │   ├── VocabView.tsx           # 记忆卡片 / 高频词表 / 选义测验
│   │   ├── TranslationView.tsx     # 翻译热词遮盖自测 / 整句自测工作台
│   │   ├── EssayView.tsx           # 押题范文阅读器 / 挖空背诵 / 万能模板
│   │   ├── SettingsModal.tsx       # 语音、夜间模式、考试日期与备份设置
│   │   └── SpeakButton.tsx         # 统一语音朗读按钮组件
│   ├── context/AppContext.tsx      # 全局状态管理与本地持久化
│   ├── data/                       # 内置离线题库（词汇 / 翻译 / 作文）
│   ├── utils/
│   │   ├── storage.ts              # 艾宾浩斯排期、打卡统计与备份工具
│   │   └── tts.ts                  # Android 原生 / Web 双端 TTS 适配层
│   ├── App.tsx                     # 移动端主框架与底部导航栏
│   └── types.ts                    # 全局 TypeScript 数据类型定义
├── capacitor.config.ts             # Capacitor 应用配置
├── package.json
└── vite.config.ts
```

</details>

---

## 🛠️ 本地开发与编译 APK

### 环境要求
- **Web 开发与预览**：Node.js `>= 20`
- **本地编译 Android APK**：JDK `21`（如 Eclipse Temurin 21）、Android SDK（API `36` + Build-Tools `36.0.0` + Platform-Tools）

### 1. 克隆并启动本地开发

```bash
git clone https://github.com/shang-pixel/cet6-master.git
cd cet6-master
npm install
npm run dev
```

### 2. 构建生产包并同步至安卓工程

```bash
npm run cap:sync
```

> 该命令会依次执行 `tsc --noEmit` 类型检查、`vite build` 打包前端资源，并通过 `npx cap sync android` 同步到 `android/` 原生工程。

### 3. 本地编译 Android Debug APK

确保已配置环境变量 `JAVA_HOME`（JDK 21）与 `ANDROID_HOME`（Android SDK 路径），然后运行：

```bash
# macOS / Linux
cd android && ./gradlew assembleDebug

# Windows PowerShell
cd android; .\gradlew.bat assembleDebug
```

编译产物位于 `android/app/build/outputs/apk/debug/app-debug.apk`。若已通过 USB 连接开启调试模式的安卓手机，可使用官方 Android CLI 或 ADB 直接安装：

```bash
android install --apks="android/app/build/outputs/apk/debug/app-debug.apk"
# 或
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### 4. GitHub Actions 云端自动构建与发版

本项目已配置 [.github/workflows/build-android-apk.yml](.github/workflows/build-android-apk.yml)：
- 每次推送到 `main` 分支：自动在云端编译并上传 APK 构建产物（Actions → Artifacts 可下载）；
- 推送版本标签（如 `git tag v1.1.0 && git push origin v1.1.0`）：自动编译并创建对应的 **GitHub Release**，附带可直接下载的 `CET6-Master-v1.1.0.apk`。

---

## 🗺️ 后续规划 (Roadmap)

- [x] 120 高频六级核心词汇 + 艾宾浩斯间隔复习卡片 + 选义测验
- [x] 72 条高频翻译短语（支持遮盖自测）+ 24 句真题整句互动自测
- [x] 10 篇热点押题范文（支持高分高亮与挖空背诵）+ 30 条万能模板
- [x] Capacitor 8 原生安卓打包 + 离线 TTS 朗读 + 夜间模式 + JSON 进度备份
- [ ] 扩充至 500+ 六级历年真题核心词汇与自定义词表导入
- [ ] 新增六级听力高频场景短语与精听跟读模块
- [ ] 新增历年真题完整段落翻译计时模拟模式
- [ ] 支持发布正式签名版 Release APK

---

## 🤝 参与贡献

欢迎通过 Issue 或 Pull Request 补充更多高频词条、翻译热点与押题作文！详情请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源，你可以自由学习、修改、二次开发和分发。如果这个小工具对你的六级备考有帮助，欢迎点一颗 **Star ⭐** 支持！
