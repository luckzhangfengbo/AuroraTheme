# 版本

## 0.0.1 
- ctrl(cmd)+shift+p 搜索  Aurora Theme 按下回车之后选择主题在按下回车
- 目支持7款主题， 不能用户自定义


## 0.0.2 
- 新增两款主题
Auror Dark-Back
![image](images/Auror%20Dark-Back.jpg)
Auror Dark-White
![image](images/Auror%20Dark-White.jpg)】


## 0.0.3 
- 增加到具有9款主题
## Auror Dark-Code Pro
![image](images/Auror%20Dark-Code%20Pro.jpg)

## Auror Dark-Cyber
![image](images/Auror%20Dark-Cyber.jpg)

## Auror Dark-Github
![image](images/Auror%20Dark-Github.jpg)

## Auror Dark-Matrix
![image](images/Auror%20Dark-Matrix.jpg)

## Auror Dark-Midnight Coder
![image](images/Auror%20Dark-Midnight%20Coder.jpg)

## Auror Dark-Neon
![image](images/Auror%20Dark-Neon.jpg)

## Auror Dark-One Dark
![image](images/Auror%20Dark-One%20Dark.jpg)

## Auror Dark-Back
![image](images/Auror%20Dark-Back.jpg)

## 0.0.4 
- 添加一款多拼色的主题
## Aurora Dark - Rainbow
![image](images/Aurora%20Dark-Rainbow.jpg)
- 总主题数量达到10个

## 0.0.5
- 添加一款浅色多拼色主题
## Aurora Bright - Refresh
![image](images/Aurora%20Bright-Refresh.jpg)

## 0.0.6
- 在左侧Activity Bar添加主题图标，提供直观的主题访问入口
- 实现主题选择视图，分类展示深色和浅色主题
- 当前选中主题显示勾选标记，便于识别
- 优化主题切换体验，支持点击直接切换
- 扩展图标更新为专用的theme.svg

## 0.0.7
- 全面重构 15 套主题：每套统一补齐 264 个界面色键、32 条语法规则、22 个语义高亮色、终端 ANSI 16 色
- 开启 `semanticHighlighting`，修正正文（≥4.5:1）与注释（≥3:1）对比度
- 收敛 Rainbow / Bright 的多拼色为同色系分层设计；修正 `Aurora Dark - White` 的明暗类型与命名（现为 `Aurora Light - White`）
- 新增 `Aurora Dark - High Contrast`（高对比）与 `Aurora Dark - Colorblind`（色盲友好）两款主题
- 修复刷新按钮命令未声明、`onDidChangeConfiguration` 未释放、主题视图刷新入口无效等问题
- 新增「跟随系统明暗」命令与按钮；主题文件统一改为 `*-color-theme.json` 后缀
- 更新 README 主题清单与预览，补充 `galleryBanner`，打包时排除旧 VSIX 与调试日志
- 新增主题合法性、对比度与命令注册校验测试