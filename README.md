<div align="center">

<img src="public/icon.svg" alt="六级通 CET-6 Logo" width="108" height="108" />

# 六级通 CET-6 (`cet6-master`)

**纯离线、零广告、Apple 级交互体验的大学英语六级（CET-6）安卓备考助手**

520+ 真题词库与自定义导入 · 六级精听跟读与听写 · 30 分钟段落翻译模拟 · 12 篇押题作文挖空背诵

<p>
  <a href="https://github.com/shang-pixel/cet6-master/releases/latest">
    <img src="https://img.shields.io/github/v/release/shang-pixel/cet6-master?style=flat-square&logo=android&logoColor=white&color=007AFF&label=Download%20Release%20APK" alt="Latest Release" />
  </a>
  <a href="https://github.com/shang-pixel/cet6-master/actions/workflows/build-android-apk.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/shang-pixel/cet6-master/build-android-apk.yml?style=flat-square&logo=githubactions&logoColor=white&label=Android%20APK%20CI" alt="Build Status" />
  </a>
  <img src="https://img.shields.io/badge/Android-7.0%2B%20(API%2024~36)-34C759?style=flat-square&logo=android&logoColor=white" alt="Android 7.0+" />
  <img src="https://img.shields.io/badge/React%2019-TypeScript%205-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Capacitor-8-119EFF?style=flat-square&logo=capacitor&logoColor=white" alt="Capacitor 8" />
  <a href="LICENSE">
    <img src="https://img.shields.io/github/license/shang-pixel/cet6-master?style=flat-square&color=34C759" alt="MIT License" />
  </a>
</p>

<p>
  <a href="#-v20-实机界面预览">📱 界面预览</a> ·
  <a href="#-核心功能亮点">✨ 核心功能</a> ·
  <a href="#-内置离线题库规模">📊 题库规模</a> ·
  <a href="#-下载与安装使用">📥 下载安装</a> ·
  <a href="#-技术架构">🏗️ 技术架构</a> ·
  <a href="#-本地开发与正式签名编译">🛠️ 本地编译</a>
</p>

</div>

---

## 📖 项目简介

**六级通 CET-6** 是一款面向大学英语六级备考的全离线安卓学习应用（正式签名版安装包仅约 **3.34 MB**）。v2.0 全面参考 **Apple Human Interface Guidelines (HIG)** 重构视觉与交互体系——采用大标题折叠毛玻璃顶栏、悬浮液态毛玻璃五标签底栏、Apple Fitness 风格 SVG 每日打卡圆环与纯黑 OLED 深色护眼模式，并将离线题库完整扩展至 **词汇 + 听力 + 翻译 + 写作** 四大六级核心板块。

---

## 📱 实机界面预览（Liquid Glass + 3D 流光）

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/home.png" alt="今日备考看板" width="205" />
      <br />
      <sub><b>今日看板 · Liquid Glass</b><br />SVG 边缘折射底栏 · 打卡圆环</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/vocab-dark.png" alt="深色模式 3D 流光闪卡" width="205" />
      <br />
      <sub><b>3D 透视倾斜 + 径向反射流光</b><br />Spring 物理回正 · 520+ 词库</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/listening.png" alt="六级精听跟读与听写" width="205" />
      <br />
      <sub><b>全新精听跟读与听写</b><br />三档语速 · 2.2s 跟读停顿 · 挖空核对</sub>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/translation.png" alt="30分钟段落翻译模拟" width="205" />
      <br />
      <sub><b>30 分钟段落翻译模拟</b><br />逐句采分点高亮 · 15 分制自评</sub>
    </td>
  </tr>
</table>

---

## ✨ 核心功能亮点

### 1. 今日备考看板（Apple Health / Fitness 风格）
- **SVG 每日目标圆环**：实时展示当日背词目标完成百分比、考试倒计时与连续打卡天数。
- **2×2 Bento 核心指标**：词库、听力、翻译、写作进度一目了然，搭配 4 大高频冲刺入口与近 7 天学习活跃度统计。

### 2. 高频考试词库（520 真题核心词 + 自定义词表导入）
- **520 个零重复六级真题核心词**：覆盖 `高频动词` · `学术形容词` · `社会与经济` · `科技与创新` · `文化与教育` · `逻辑与抽象` 6 大考纲分类，每词均含 IPA 音标、考频星级、真题搭配、双语例句与词根速记。
- **左右滑动手势闪卡**：支持触控**右滑标记掌握 / 左滑本轮重测** + 底部三档艾宾浩斯复习调度（`5分钟 / 12小时 / 1→3→7→15→30天`）。
- **个人自定义词表导入**：支持直接粘贴 `单词 - 释义` / `单词 | 音标 | 词性 | 释义 | 例句` 或上传 `.txt / .csv / .json` 文件，自动去重并无缝纳入闪卡队列、全局搜索与 10 词测验。

### 3. 全新！六级听力高频场景短语与精听跟读模块
- **10 篇真题级精听演练**：涵盖 `长对话`、`听力篇章`、`讲座/讲话` 三大六级听力题型（校园学术、职场商务、科技前沿、社会民生、环境健康、新闻播报 6 大场景）。
- **沉浸式精听播放器**：支持 `0.75x / 1.0x / 1.15x` 三档语速、**跟读句间 2.2s 自动停顿**、**盲听隐藏原文**、**听写关键词挖空核对**、逐句高亮点击复读，并附带每篇 4 选 1 真题听力选择题与考点解析。
- **60 条听力高频短语与陷阱库**：内置「听音盲测」模式，先听发音再轻触核对中文与同义替换考点。

### 4. 常考翻译短句 & 30 分钟完整段落计时模拟
- **100 条高频热词短语**：涵盖改革开放、高质量发展、新质生产力、乡村振兴、非物质文化遗产、春节申遗、双碳目标、银发经济等核心主题，支持「遮盖英文自测」。
- **24 句真题整句精练**：支持核心词提示、自译草稿区、采分点黄色高亮与翻译技巧点拨。
- **8 篇 30 分钟全真段落翻译模拟考场**：每篇 160–210 汉字真题体量，点击作答自动启动 **30:00 倒计时**与实时英文词数统计；交卷后展示完整范译、逐句采分点高亮、段落语法重构策略与 **15 分制自评核对表**（自动保存历史成绩与草稿）。

### 5. 热点押题作文（12 篇高分范文 + 30 条万能模板）
- 覆盖 AI 与独立思考、短视频与深度阅读、终身学习、银发数字鸿沟、传统文化创新、低碳校园、团队协作、心理韧性、科技与人文、知行合一、理性消费、跨文化交流 **12 大押题方向**。
- 支持审题与三段提纲、高分高亮、交互式**挖空背诵模式**、逐句译文与段落跟读；30 条万能模板支持 `[槽位]` 标注与一键复制。

### 6. Apple iOS 26 液态玻璃 + 3D 物理交互 & 100% 离线安全
- **真实 SVG 边缘折射液态玻璃**：集成零依赖 [liquid-glass](https://github.com/deepika-builds/liquid-glass)（`sRGB` 位移贴图 + RGB 棱镜色散），在 Chromium / Android WebView 下呈现真实边缘折射，Safari/Firefox 自动降级高清毛玻璃。
- **3D 透视倾斜 + 径向反射流光 + Spring 阻尼回正**：基于自研二阶欠阻尼弹簧物理引擎（`LiquidGlassCard`），卡片随手指/光标实时 3D 透视倾斜、表面镜面高光与 1.5px 玻璃光边同步追踪，松手带自然弹性阻尼回正，静止后自动释放 `rAF` 零后台耗电。
- **精致深浅双色系统**：搭配环境柔光背景层，浅色通透轻盈、深色静谧护眼。
- **离线原生 TTS + JSON 备份**：安卓 APK 调用原生系统离线英文 TTS（适配 Android 11+ `TTS_SERVICE` 声明），浏览器回退 Web Speech API；支持一键导出/导入 JSON 进度与自定义词库备份。

---

## 📊 内置离线题库规模

| 模块 | v1.0 规模 | **v2.0 现有规模** | 核心互动体验 |
| :--- | :---: | :---: | :--- |
| **高频考试词汇** | 120 词 | **520 词 + 无限自定义导入** | 左右滑动闪卡 / 艾宾浩斯 / 分页检索 / 10 词测验 |
| **听力精听与短语** | — | **60 短语 + 10 篇精听脚本** | 句间停顿跟读 / 盲听 / 听写挖空 / 真题选择题 |
| **常考翻译热词 & 单句** | 72 + 24 | **100 热词 + 24 精译单句** | 遮盖自测 / 核心词提示 / 得分点高亮 |
| **段落翻译计时模拟** | — | **8 篇（30 分钟考场模式）** | 倒计时 / 实时字数 / 逐句精讲 / 15 分制自评 |
| **押题作文 & 模板** | 10 + 30 | **12 篇范文 + 30 条模板** | 审题提纲 / 挖空背诵 / 逐句对照 / 一键复制 |

---

## 📥 下载与安装使用

### 方式一：直接下载正式签名版安卓 APK（推荐，开箱即用）

1. 前往 [**Releases 最新版本页**](https://github.com/shang-pixel/cet6-master/releases/latest) 下载 **`CET6-Master-v2.1.0-release.apk`**（约 3.35 MB，已通过 V1/V2 正式签名校验）。
2. 将 APK 传至安卓手机点击安装即可（首次安装请允许系统「安装未知应用」权限）。
3. **离线语音提示**：若手机未预装英文离线语音包，可在手机 `设置 → 辅助功能 / 语言与输入法 → 文字转语音 (TTS)` 中选择任意英文引擎。

### 方式二：手机浏览器 PWA 免安装离线体验

```bash
npm install
npm run build
npm run preview
```

用安卓手机（同一 Wi-Fi）打开局域网地址（如 `http://192.168.x.x:4173`），点击浏览器菜单 **「添加到主屏幕 / 安装应用」**，即可生成桌面图标并完全断网离线使用（`sw.js` 采用导航 Network-First + 静态资源 Cache-First 策略）。

---

## 🏗️ 技术架构

```mermaid
flowchart LR
  UI["React 19 + Tailwind CSS v4<br/>Apple HIG 五标签界面 · OLED 深色"] --> CTX["AppContext 状态中心"]
  CTX --> SRS["艾宾浩斯引擎 + 自定义词表解析<br/>localStorage JSON 持久化"]
  CTX --> DATA["按需分包离线题库<br/>520 词 / 听力 / 翻译 / 段落模拟 / 写作"]
  CTX --> TTS["双端语音引擎 tts.ts<br/>单句朗读 & 句间停顿跟读序列"]
  TTS -->|"Android APK"| CAP["Capacitor 8 +<br/>Native Android TextToSpeech"]
  TTS -->|"浏览器 / PWA"| WEB["Web Speech API +<br/>Network-First Service Worker"]
```

<details>
<summary><b>📂 点击展开项目目录结构</b></summary>

```text
cet6-master/
├── .github/
│   ├── ISSUE_TEMPLATE/               # Bug 反馈与题库补充模板
│   └── workflows/
│       └── build-android-apk.yml     # CI 自动构建与 Tag 发版 APK 流水线
├── android/                          # Capacitor 8 原生 Android Gradle 工程
│   └── app/
│       ├── build.gradle              # 支持 keystore.properties / CI 环境变量正式签名
│       └── src/main/
│           ├── AndroidManifest.xml   # 已声明 Android 11+ TTS_SERVICE <queries>
│           └── res/                  # 自定义书本+学士帽自适应桌面图标
├── docs/screenshots/                 # v2.0 实机界面截图（浅色 & OLED 深色）
├── public/                           # 图标、PWA 清单与 v2 离线 Service Worker
├── src/
│   ├── components/
│   │   ├── HomeView.tsx              # Apple Health 风格看板 & SVG 打卡圆环
│   │   ├── VocabView.tsx             # 左右滑动闪卡 / 520+ 词表 / 10 词测验
│   │   ├── CustomImportModal.tsx     # Apple Sheet 个人词表导入弹窗
│   │   ├── ListeningView.tsx         # 听力精听跟读 / 盲听 / 听写挖空 / 60 短语
│   │   ├── TranslationView.tsx       # 100 热词 / 24 单句 / 8 篇 30 分钟段落模拟
│   │   ├── EssayView.tsx             # 12 篇押题范文挖空背诵 & 30 条模板
│   │   ├── SettingsModal.tsx         # Apple 分组偏好设置与 JSON 备份
│   │   └── SpeakButton.tsx           # 统一语音朗读按钮
│   ├── context/AppContext.tsx        # 全局状态与自定义词库融合层
│   ├── data/
│   │   ├── vocabPart1~6.ts           # 520 零重复六级真题核心词库
│   │   ├── listening.ts              # 60 听力高频短语 + 10 篇精听脚本与选择题
│   │   ├── translations.ts & Extra   # 100 高频翻译热词 + 24 单句精译
│   │   ├── paragraphTranslations.ts  # 8 篇 30 分钟完整段落翻译模拟
│   │   └── essaysPart1~3.ts          # 12 篇高分押题范文 + 30 条模板
│   └── utils/
│       ├── storage.ts                # 艾宾浩斯排期、自定义词表解析与进度统计
│       └── tts.ts                    # 双端语音 & 精听跟读序列播放器
├── capacitor.config.ts
├── package.json
└── vite.config.ts                    # 按模块拆分 manualChunks 加速冷启动
```

</details>

---

## 🛠️ 本地开发与正式签名编译

### 环境要求
- **Web 开发**：Node.js `>= 20`
- **Android 编译**：JDK `21`（如 Eclipse Temurin 21）、Android SDK（API `36` + Build-Tools `36.0.0` + Platform-Tools）

### 1. 本地开发 & 同步安卓工程

```bash
git clone https://github.com/shang-pixel/cet6-master.git
cd cet6-master
npm install
npm run dev          # 本地热更新预览
npm run cap:sync     # 编译前端分包并同步至 android/ 工程
```

### 2. 编译正式签名版 Release APK

在 `android/` 目录新建本地签名配置 `keystore.properties`（该文件与 `*.jks` 已加入 `.gitignore`，**切勿提交到仓库**）：

```properties
storeFile=/path/to/your-release-key.jks
storePassword=your_store_password
keyAlias=your_key_alias
keyPassword=your_key_password
```

随后运行 Gradle 编译正式签名包：

```bash
# macOS / Linux
cd android && ./gradlew assembleRelease

# Windows PowerShell
cd android; .\gradlew.bat assembleRelease
```

产物位于 `android/app/build/outputs/apk/release/app-release.apk`。也可使用 `android install` 或 `adb install -r` 一键推送至 USB 连接的安卓手机。

---

## 🗺️ 路线图 (Roadmap)

### 已达成里程碑（v1.0 → v2.0）
- [x] 120 → **520+ 六级历年真题核心词汇**（零重复）与**自定义词表导入（txt / csv / json）**
- [x] **六级听力高频场景短语（60 条）与精听跟读/盲听/听写模块（10 篇 + 真题选择题）**
- [x] **历年真题完整段落翻译 30 分钟计时模拟模式（8 篇 + 逐句精讲 + 15 分制自评）**
- [x] **正式签名版 Release APK 构建体系**（支持本地 `keystore.properties` 与 CI Secrets）
- [x] **Apple HIG 视觉交互重构**（折叠毛玻璃顶栏、液态悬浮底栏、SVG 打卡圆环、OLED 深色模式、左右滑动闪卡）

### 下一阶段规划（v2.1+）
- [ ] 新增六级长篇匹配阅读与选词填空限时训练模块
- [ ] 支持语音录入自测与跟读波形对比
- [ ] 导出个人生词本与错题本为可打印 PDF 便携复习卡

---

## 🤝 参与贡献 & 📄 开源协议

欢迎通过 Issue 或 Pull Request 补充更多真题词汇、听力语料与押题作文，详见 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [CHANGELOG.md](CHANGELOG.md)。

本项目基于 [MIT License](LICENSE) 开源。如果它帮你在六级备考中提了分，欢迎点一颗 **Star ⭐** 支持！
