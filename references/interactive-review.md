# 用可操作对比做页面选择

## 何时使用

新页面家族、较大重排、用户反复否定同一视觉问题，或边框/内容密度/弹层方式存在多个合理解时，提供一个小型可交互对比页。已明确的灰色偏好、错别字、触控修复不用重新问。

本次没有预先确认“不加框”还是“共享轻框”时，可并列展示这两个方向。它们都必须满足用户已确认的浅灰与细线规则；不要把全黑方案重新包装为一个选项。

## 最小完整选择页

优先使用项目已有预览/组件环境。已有 Storybook 时用 Controls 和故事状态；没有时直接复制 `assets/interactive-review.html` 为一个开发预览 HTML，不为了选择页引入整套框架。

页面必须能够：

1. 在同一手机宽度、同一文案与数据下比较2–3个真正不同的布局/容器方案。
2. 切换目标页面和 default / selected / pressed / disabled / error 状态；实际点击控件，而不是只给截图。
3. 改变手机宽度，查看长文字、空态和正常状态；新状态不得改变底层业务数据。
4. 明确显示当前选项、适用页面和推荐理由，可导出 JSON 或复制选择摘要。
5. 标记“演示/尚未应用”。浏览器里选中不等于源代码已经更改；导出也不等于用户确认。

用法示例：将模板复制到 Vite 工程的 `design-review.html`，通过 `/design-review.html` 访问。Vite 默认只构建 index.html，不把此工具配置为发行入口。模板是隔离的设计工具，不导入业务入口，不访问 API，不含真实账号、消息或生产数据。双击离线打开也应可用。

用户明确选择后，把决定落实到项目样式/组件，记录简短的页面范围和选择依据。无需为每一个按钮再请求确认；若用户已指定方向，可直接改该范围，并保留对比页供后续检查。如果选择仍阻塞核心布局，保持问题待答并继续完成不依赖它的工作，不能把超时当同意。

uni-app 可能把额外 HTML 地址重写为业务首页。不能仅凭 HTTP 200 宣称选择台可用：检查实际标题、原生单选项和预览交互。遇到此情况，在 uni 插件之前注册仅开发时启用的 Vite 精确路径中间件，直接返回自包含 HTML；不要为解决路由问题把设计工具打进正式 App。

## 可参考的交互页面和方法

- [Storybook Controls](https://storybook.js.org/docs/essentials/controls)：在真实组件中通过控件改变参数，适合已有组件库，不要求新项目为此安装 Storybook。
- [Apple Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)：比较功能层级、按下反馈与触控区域，不能因此照搬平台的高饱和色或大黑按钮。
- [MDN radio](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio)：用原生互斥选择、标签与键盘交互维护选中状态。
- [MDN dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)：需要独立弹层时处理焦点、关闭和模态语义；普通方案对比优先内联，不额外弹窗。

这些是方法参考，不是用户已接受的视觉稿。外部站点可变化，实施时核对当前官方文档。
