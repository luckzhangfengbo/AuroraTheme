# Aurora Theme

![Aurora Theme](images/banner.png)

一套为长时间编码设计的 VS Code 主题集合：**15 款主题（11 深 / 4 浅）**，统一的分层配色、完整的语义高亮、与编辑器配套的终端 16 色，并针对对比度做了校验。

## 亮点

- **整套界面一套色**：活动栏、侧栏、标签页、弹窗、补全菜单、通知、滚动条、Git 装饰全部配色，不再出现刺眼的默认蓝。
- **代码分得细**：32 条 TextMate 语法规则 + 22 个语义 token 配色，关键字、函数、类型、参数、属性、字符串、数字、Markdown、HTML/CSS、diff 都有区分。
- **终端同步**：内置 `terminal.ansi*` 16 色，集成终端与编辑器风格一致。
- **可读性优先**：正文对比度 ≥ 4.5:1，注释 ≥ 3:1（WCAG AA 标准），并提供高对比度与色盲友好版本。
- **跟随系统明暗**：一条命令开启 `window.autoDetectColorScheme`，白天浅色、夜晚深色。

## 主题一览

### 深色主题

| 主题 | 风格 | 预览 |
| --- | --- | --- |
| Aurora Dark - Rainbow | 极光紫底 + 分层渐变 + 多彩语法高亮 | ![Rainbow](images/aurora-rainbow-palette.png) |
| Aurora Dark - Cyber | 赛博青蓝 | ![Cyber](images/Auror%20Dark-Cyber.jpg) |
| Aurora Dark - Neon | 霓虹粉紫 | ![Neon](images/Auror%20Dark-Neon.jpg) |
| Aurora Dark - Matrix | 矩阵绿 | ![Matrix](images/Auror%20Dark-Matrix.jpg) |
| Aurora Dark - Code Pro | 经典中性灰蓝 | ![Code Pro](images/Auror%20Dark-Code%20Pro.jpg) |
| Aurora Dark - Midnight Coder | 深夜低眩光 | ![Midnight Coder](images/Auror%20Dark-Midnight%20Coder.jpg) |
| Aurora Dark - One Dark | Atom One Dark 风格 | ![One Dark](images/Auror%20Dark-One%20Dark.jpg) |
| Aurora Dark - GitHub | GitHub 官方风格 | ![GitHub](images/Auror%20Dark-Github.jpg) |
| Aurora Dark - Back | 暖橙琥珀点缀 | ![Back](images/Auror%20Dark-Back.jpg) |
| Aurora Dark - High Contrast | 纯黑底高对比（无障碍） | — |
| Aurora Dark - Colorblind | Okabe-Ito 色盲友好配色 | — |

### 浅色主题

| 主题 | 风格 | 预览 |
| --- | --- | --- |
| Aurora Bright - Refresh | 清爽蓝白 | ![Bright](images/Aurora%20Bright-Refresh.jpg) |
| Aurora Light - White | 暖白纸感 + 棕色正文 | — |
| Aurora Light - Solarized | 经典 Solarized | ![Solarized](images/Aurora%20Light%20-%20Solarized.jpg) |
| Aurora Light - Pastel | 柔和粉彩 | ![Pastel](images/Aurora%20Light%20-%20Pastel.jpg) |

> 部分主题的截图为旧版预览，实际配色以安装后的效果为准。

## 使用

### 1. 侧边栏一键切换
点击左侧 Activity Bar 的 **Aurora Themes** 图标，展开 `Dark Themes` 或 `Light Themes`，点击任意主题即可切换；当前主题带 `✓` 标记。

- 顶部 `$(sync)` 按钮：开启/关闭「跟随系统明暗」（开启时深色用 Rainbow、浅色用 Bright；再点一次即恢复手动选主题）
- 顶部 `$(refresh)` 按钮：刷新主题列表

### 2. 命令面板
- `Ctrl+Shift+P`（macOS `Cmd+Shift+P`）→ 输入 `Aurora Theme` → 选择 **Select Theme Variant**
- 原生快捷切换：`Ctrl+K Ctrl+T`（macOS `Cmd+K Cmd+T`），支持方向键实时预览全部 15 款

### 3. 跟随系统自动切换
点击侧边栏的「跟随系统明暗」按钮，或在 `settings.json` 中配置：

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Aurora Dark - Rainbow",
  "workbench.preferredLightColorTheme": "Aurora Bright - Refresh"
}
```

## 推荐搭配设置

```json
{
  "editor.semanticHighlighting.enabled": true,
  "editor.bracketPairColorization.enabled": true,
  "window.titleBarStyle": "custom"
}
```

如果想要更柔和的终端对比，可加：

```json
"terminal.integrated.minimumContrastRatio": 1
```

## 自定义

想微调某款主题的颜色，不用改主题文件，直接在用户 `settings.json` 里按主题名覆盖即可：

```json
{
  "workbench.colorCustomizations": {
    "[Aurora Dark - Rainbow]": {
      "statusBar.background": "#4C3AC7"
    }
  },
  "editor.tokenColorCustomizations": {
    "[Aurora Dark - Rainbow]": {
      "textMateRules": [
        { "scope": "comment", "settings": { "foreground": "#9A9AB8" } }
      ]
    }
  }
}
```

用命令面板的 **Developer: Inspect Editor Tokens and Scopes** 可以查看光标处具体的 scope 和语义 token 名称。

## 安装

VS Code 扩展面板搜索 **Aurora Theme** 安装，或从 [GitHub Releases](https://github.com/luckzhangfengbo/AuroraTheme/releases) 下载 VSIX 后执行「Extensions: Install from VSIX...」。

## 更新记录

见 [CHANGELOG.md](CHANGELOG.md)。
