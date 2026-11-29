# Quiet Monochrome Linework

一个用于设计、实现和检查微信小程序及 uni-app 移动应用 UI 的 Codex Skill。它以暖纸底色、浅灰控件、克制细框、黑色线条和统一的小猫图形语言为基础，同时把页面的主要任务、信息层级和移动端可用性放在装饰之前。

## 项目解决什么问题

黑白手绘风格的小程序容易出现两个问题：视觉元素彼此不统一，或为了氛围牺牲首屏内容、文字可读性和触控体验。本项目提供一套可复用的设计约束、页面布局选择方法和检查流程，帮助 Codex 在保留现有业务行为的前提下完成风格一致、内容优先的微信小程序界面。

它不是组件库，也不会独立运行或替代微信开发者工具。它是一组供 Codex 使用的技能说明、参考规范、零依赖静态审计脚本和独立交互式设计选择页。选择页可离线打开或接入开发服务器，不会访问业务数据。

## 主要功能

- 规定暖纸色与黑、灰为主的视觉系统、排版、线条、留白和原创性边界。
- 主按钮、发送控件、选中项和默认头像使用浅灰底与深色字；禁止把插画的纯黑剪影规则套用成大黑按钮。
- 明确开放列表、共享分段细框、输入区域和聊天气泡的边界；紧凑视觉仍保留足够触控面积。
- 为尚未确定的页面布局提供可操作的方案比较，支持页面、宽度、内容及控件状态切换，导出明确标记为预览的选择。
- 按页面主要任务选择首页、历史列表、表单、日历、设置和空状态等移动端布局。
- 指导微信小程序 WXML/WXSS 与 uni-app 界面实现，包括字号、触控尺寸、图片、键盘、安全区及组件默认样式覆盖。
- 提供统一的小猫线稿与小图标规则，覆盖功能图标、情绪、空状态和标签栏资源。
- 支持根据需求编写可直接用于图像生成的黑白线稿提示词。
- 使用 `scripts/audit_miniprogram_ui.js` 检查部分常见问题，包括本地图片的 WXSS 引用、过小字号、固定宽度、触控尺寸、对比度、图片模式和缺少样式类的点击目标。
- 使用 `scripts/audit_ui_controls.cjs` 搜索小程序或 uni-app 源码中的深色控件背景候选，支持简单颜色变量。
- 要求在静态检查后继续进行真机尺寸或模拟器渲染检查，避免把源码检查误当成视觉验证。

## 安装方法

### Codex

将仓库克隆到 Codex 的技能目录：

```powershell
git clone https://github.com/lishen3/quiet-monochrome-linework.git "$HOME\.codex\skills\quiet-monochrome-linework"
```

macOS 或 Linux：

```bash
git clone https://github.com/lishen3/quiet-monochrome-linework.git "${CODEX_HOME:-$HOME/.codex}/skills/quiet-monochrome-linework"
```

重新启动 Codex 或开启新任务，使技能目录被重新发现。

静态审计脚本需要 Node.js，除此之外项目没有运行时依赖。完整的视觉检查仍需要能够打开小程序的微信开发者工具、模拟器或真实截图。

## 使用方法

在请求中显式引用技能，并给出项目目录、目标页面、主要任务和需要保留的交互。例如：

```text
Use $quiet-monochrome-linework to redesign the record editor in this WeChat Mini Program.
Keep the existing save behavior, make the text input the first-viewport focus,
and verify the result at compact and mainstream phone sizes.
```

仅运行静态审计：

```bash
node scripts/audit_miniprogram_ui.js ./my-miniprogram
node scripts/audit_miniprogram_ui.js ./my-miniprogram --all
node scripts/audit_miniprogram_ui.js ./my-miniprogram --json
```

审计脚本在发现 P0 问题时返回退出码 `2`，发现 P1 问题时返回 `1`，只有 P2 或没有问题时返回 `0`。审计结果只是线索，最终仍应检查实际渲染页面。

## 浅灰控件检查与交互选择

```bash
node scripts/audit_ui_controls.cjs ./my-miniprogram
node scripts/audit_ui_controls.cjs ./my-uni-app
```

该脚本输出 JSON 候选清单，不推断最终 CSS 层叠、控件实际面积或视觉通过，也不会修改项目。原有小程序审计的 P0/P1 退出码规则不适用于这份只报告线索的脚本。

独立打开 `assets/interactive-review.html`，或复制到开发工程作为 `design-review.html`。可以比较 A「共享轻框」与 B「开放横线」，并查看登录、好友、聊天和分类弹层。选择可复制或导出 JSON，浏览器点选不会自动修改项目源码。

已有 Storybook 时可复用 Controls；没有时不需要安装新框架。uni-app 可能把额外 HTML 地址重写成业务首页，必须核对真实标题与交互，必要时通过仅开发启用的 Vite 精确路径中间件提供选择页，不将工具打进 App 发行资源。

详细说明见 [控件与框](references/controls-and-frames.md)、[交互选择方法](references/interactive-review.md)；小日有迹项目的已确认偏好见 [项目偏好](references/little-days-preferences.md)。小幅、方向明确的修复无需反复请求视觉选择。

## 输入输出示例

### 示例一：界面改造

输入：

```text
使用 $quiet-monochrome-linework 调整记账日历。保留按日期查看明细的功能，
让日历成为首屏主体，收入显示为“+”，支出显示为“-”，整体采用黑白线条风。
```

输出通常包括：

- 对目标页面及相邻页面、全局样式和交互处理的检查；
- 与现有项目结构匹配的 WXML、WXSS 或 JavaScript 修改；
- 静态审计结果，以及实际检查过的页面尺寸和状态；
- 无法使用模拟器或截图时明确标注未完成的视觉验证。

### 示例二：静态审计

输入：

```bash
node scripts/audit_miniprogram_ui.js ./my-miniprogram --json
```

输出示例：

```json
{
  "root": "<resolved-project-root>",
  "counts": {
    "P1": 1
  },
  "issues": [
    {
      "severity": "P1",
      "file": "pages/example/example.wxss",
      "line": 12,
      "rule": "tiny-text",
      "message": "Font size 18rpx is below the readable helper-text floor.",
      "fix": "Use at least 20–24rpx for helper text and 26–32rpx for body copy."
    }
  ]
}
```

具体文件名、行号和问题数量取决于被检查的小程序项目。

## 项目结构

```text
quiet-monochrome-linework/
├── SKILL.md
├── agents/openai.yaml
├── references/
│   ├── cat-linework-ui.md
│   ├── controls-and-frames.md
│   ├── interactive-review.md
│   ├── little-days-preferences.md
│   ├── mini-program-ui-qa.md
│   └── mobile-ui-layouts.md
├── assets/interactive-review.html
└── scripts/
    ├── audit_miniprogram_ui.js
    └── audit_ui_controls.cjs
```

## 许可证

本项目使用 [MIT License](LICENSE)。
