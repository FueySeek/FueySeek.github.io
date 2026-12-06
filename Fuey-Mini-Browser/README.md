# Fuey Mini Browser

![Static](https://img.shields.io/badge/static-HTML%20%2F%20CSS%20%2F%20JS-1a73e8)
![Languages](https://img.shields.io/badge/languages-13-34c759)
![No backend](https://img.shields.io/badge/backend-none-8b5cf6)
![License](https://img.shields.io/badge/license-AGPL--3.0-1a73e8)

A local-first, static, mobile-friendly lightweight browser app.  
一个本地优先、纯静态、面向移动端的轻量浏览器应用。

- [功能](#功能)
- [运行](#运行)
- [目录](#目录)
- [数据与无痕](#数据与无痕)
- [Ai 与浏览器操作](#ai-与浏览器操作)
- [插件开发](#插件开发--plugin-development)
- [公开 API](#公开-api)
- [版本](#版本)
- [许可证](#许可证)

---

## 功能

- 多标签页、标签分组、拖动排序
- 搜索引擎切换、自定义搜索引擎
- 书签、快捷方式、密码、下载记录
- Ai 对话、思考内容、页面翻译、Ai 工作台
- Ai 浏览器操作：真实打开设置并逐步完成主题、语言、搜索等修改
- 图片多模态发送，附件上下文隐藏不占用聊天气泡
- 用户消息可复制、可编辑
- 多主题、自定义主题、自定义背景、字体、LOGO 边缘光晕
- 多用户配置，每个用户独立保存外观、搜索、Ai、语音和聊天记录
- 用户安全密码锁，关闭密码锁需要再次验证
- 导入/导出完整数据，图片、字体、插件按源文件目录保存
- 内置插件：全屏、摄像头防遮挡、Ai 工作台、开发者工作台、工作卡片
- 工作卡片：主页卡片堆叠、下滑切换、流程勾选、背景图片、数字/钟表时间、闹钟、恢复默认、活动卡片彩色光晕
- 工作卡片桌面操作：悬停安全三角区保留上一张/快速切换/下一张，支持滚轮切换，拖动卡片按网格调整位置且不改变主页布局
- 主页悬浮窗 API：插件可注册只在主页显示的卡片和小组件
- GitHub 市场：GitHub Searcher 与自定义下载内容两个栏目，下载记录同步到浏览器下载页，点击市场空白处会关闭主界面菜单
- 断网小游戏跟随所有明暗主题和强调色同步
- 插件 Dock 堆叠，ZIP 外部插件导入后自动启用
- 断网小恐龙游戏

## 运行

```bash
cd Web
python -m http.server 8080
```

打开 `http://127.0.0.1:8080`。

不建议直接双击 `index.html`：`file://` 下的跨域请求、更新检查和部分 API 会失败。

## 目录

```text
index.html              入口
update.js               本地版本信息
css/                    主题、组件、页面、移动端样式
js/i18n-features.js     工作卡片与无痕模式的多语言文案
js/core.js              工具、翻译、存储、图标、弹窗、选择器
js/browser.js           标签、导航、网页容器、主题应用、主页悬浮窗
js/pages.js             主页、设置、关于、GitHub 市场、插件、字体证书、游戏页
js/ai-drawer.js         Ai 抽屉、思考内容、翻译、浏览器操作
js/main.js              启动、协议、新手引导、更新检查
plugins/                内置插件与插件管理器
tools/game/             断网小游戏
tools/github-searcher/  GitHub 市场
tools/assets/           市场与游戏共用的鼠标资源（字体复用 fonts/ChillRound）
fonts/                  本地字体
images/                 图标、壁纸
assets/                 静态资源
```

## 数据与无痕

- 普通模式使用 `localStorage`。
- 无痕模式使用内存存储，刷新或关闭窗口后清除，不写入普通 `localStorage`。
- 无痕模式打开时先清理无痕会话数据，关闭时再次清理内存和 `sessionStorage`。
- 无痕模式自动接受用户协议并跳过新手引导；每次打开都会弹窗说明无痕模式的作用、可能损失的数据和无法规避的追踪。
- 工作卡片、步骤完成状态、闹钟、背景图片和桌面位置保存在当前用户配置中，随用户配置和完整数据一起导出。
- GitHub 市场与自定义下载完成的文件会写入浏览器的下载记录。
- 每个用户独立保存外观、搜索、Ai、语音、聊天记录和聊天历史。
- 切换用户会保存当前用户数据并加载目标用户数据。
- 导出前必须勾选用户配置；设置了密码的用户配置需要先验证密码。
- 导出图片、字体、插件时保存为源文件目录，不是压缩后的 JSON。
- 背景、主题、聊天图片导出时使用哈希文件名并保留扩展名，JSON 通过文件路径引用，避免重名和乱码。
- ZIP 使用当前时间戳和 UTF-8 文件名标记。

---

## Ai 与浏览器操作

- 支持 OpenAI 兼容接口、OpenRouter、Ollama 和自定义接口。
- Ollama、`localhost`、`127.0.0.1` 不需要 API Key。
- 思考内容通过流式响应实时显示，并随消息保存，重新打开历史和导出后仍可查看。
- 图片会作为真实图片内容发送；文件名、文本文件内容和文件夹内容作为隐藏上下文发送，不显示在聊天气泡中。
- 点击聊天中的图片可以打开大图预览。
- 用户自己的消息支持复制和编辑。
- 聊天框输入 `/` 会显示预设命令，`/help` 提供浏览器简介、开源协议和帮助入口。
- Ai 浏览器操作不是直接改数据：例如更换主题会实际打开设置 → 切到外观 → 点击主题。
- 操作步骤显示在页面顶部，插件区域只显示持续旋转的彩色光效。
- 翻译会把结果回填页面，并显示左下角「当前界面已翻译」入口；底部窗口提供「确定」和「显示原文」。
- 开发者工作台支持全界面元素边框、文本搜索、刷新、直接编辑和浏览器环境查看。

---

## 插件开发 / Plugin development

### 两种插件

- 内置插件：位于 `plugins/`，随项目源码加载。
- 外部插件：在「插件」页面导入 ZIP，不需要修改源码。

插件运行在主页面，拥有与页面脚本相同的权限，可以访问 DOM、`localStorage`、网络请求和 `App` / `Core` / `Browser` API。只应安装可信来源的插件。

### 运行机制

外部插件入口由 `index.js` 提供，实际执行方式等价于：

```js
new Function('App', 'Core', 'Browser', code)(
  window.App,
  window.Core,
  window.Browser
);
```

入口代码必须调用：

```js
window.FueyPlugins.register(id, {
  activate: function (manual) {},
  deactivate: function () {}
});
```

`id` 应与 `manifest.json` 的 `id` 一致。当前版本也会捕获插件实际注册的 id，因此 manifest id 缺失或写错时，启用后仍会按实际注册 id 绑定开关。

`activate(manual)` 的 `manual`：

- `true`：用户从插件页面手动启用。
- `false`：页面启动时自动恢复已启用插件。

`deactivate()` 必须移除 `activate()` 添加的所有内容：DOM、`<style>`、事件监听、定时器、`MutationObserver`、网络轮询、全屏或媒体流状态。

`activate()` 必须可重复执行而不重复插入 UI：

```js
function activate() {
  if (root) return;
}
```

### ZIP 结构

ZIP 根部直接包含：

```text
my-plugin.zip
├── manifest.json
└── index.js
```

也支持单个子目录：

```text
my-plugin.zip
└── my-plugin/
    ├── manifest.json
    └── index.js
```

导入器只读取 `index.js` 和 `manifest.json`。ZIP 中的其他文件不会在运行时提供给插件。样式、图片和字体必须内联到 `index.js`，或使用远程 HTTPS / Data URL。

导入成功后会立即启用并执行插件，不需要再次手动打开开关。

### manifest.json

```json
{
  "id": "com.example.hello",
  "name": "Hello Button",
  "version": "1.0.0",
  "settings": {
    "text": "Hello"
  }
}
```

| 字段 | 必填 | 类型 | 说明 |
|---|---|---|---|
| `id` | 建议 | string | 唯一标识，建议反向域名；不能与内置插件冲突 |
| `name` | 建议 | string | 显示名称；缺省使用 ZIP 文件名 |
| `version` | 建议 | string | 版本；缺省为 `1.0` |
| `settings` | 可选 | object | 初始设置，供插件的设置面板读取 |

内置插件 id：`fullscreen`、`camera-safe`、`ai-work`、`devtools`、`work-cards`。

### 最小外部插件

`manifest.json`：

```json
{
  "id": "com.example.hello",
  "name": "Hello Button",
  "version": "1.0.0",
  "settings": {
    "text": "Hello"
  }
}
```

`index.js`：

```js
(function () {
  'use strict';

  var button = null;
  var style = null;

  function settings() {
    var items = Core.pluginsStore.get().items || [];
    var item = items.find(function (plugin) {
      return plugin.pluginId === 'com.example.hello';
    });
    return item && item.settings ? item.settings : {};
  }

  function activate() {
    if (button) return;

    style = document.createElement('style');
    style.textContent = [
      '.hello-plugin-button{position:fixed;right:20px;bottom:20px;z-index:9000;',
      'padding:0 18px;height:42px;border:1px solid var(--border);',
      'border-radius:999px;background:var(--bg-elev);color:var(--text);',
      'box-shadow:var(--shadow-md)}',
      '.hello-plugin-button:hover{color:var(--accent);border-color:var(--accent)}'
    ].join('');
    document.head.append(style);

    button = document.createElement('button');
    button.type = 'button';
    button.className = 'hello-plugin-button';
    button.textContent = settings().text || 'Hello';
    button.addEventListener('click', function () {
      Core.toast(button.textContent);
    });
    document.body.append(button);
  }

  function deactivate() {
    if (button && button.parentNode) button.remove();
    if (style && style.parentNode) style.remove();
    button = null;
    style = null;
  }

  window.FueyPlugins.register('com.example.hello', {
    activate: activate,
    deactivate: deactivate
  });
})();
```

直接选中 `manifest.json` 和 `index.js` 压缩，不要只压缩外层文件夹；当前版本虽然能识别单层子目录，但根目录结构最稳定。

### 插件设置

插件卡片的齿轮编辑任意 JSON 对象，保存在 `pluginsStore`。插件读取方式：

```js
function getPluginSettings() {
  var items = Core.pluginsStore.get().items || [];
  var item = items.find(function (plugin) {
    return plugin.pluginId === 'com.example.hello';
  });
  return item && item.settings ? item.settings : {};
}
```

插件设置保存后不会自动通知插件。可以订阅：

```js
var unsubscribe = Core.pluginsStore.subscribe(function () {
  render();
});
```

并在 `deactivate()` 中调用 `unsubscribe()`。

### 样式约定

外部插件没有独立 CSS 文件。请在 `activate()` 中插入 `<style>`，在 `deactivate()` 中移除。

使用主题变量：

```css
var(--bg)
var(--bg-elev)
var(--bg-hover)
var(--text)
var(--text-dim)
var(--text-faint)
var(--border)
var(--border-strong)
var(--accent)
var(--accent-soft)
var(--danger)
var(--shadow-md)
var(--r-sm)
var(--r-md)
var(--r-lg)
var(--r-pill)
```

插件 UI 需要适配手机 360px / 480px / 720px 断点和左撇子模式。

### 内置插件

```js
(function () {
  'use strict';

  var root = null;

  function activate() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'my-plugin-root';
    document.body.append(root);
  }

  function deactivate() {
    if (root && root.parentNode) root.remove();
    root = null;
  }

  window.FueyPlugins.register('my-plugin', {
    activate: activate,
    deactivate: deactivate
  });
})();
```

接入步骤：

1. 在 `plugins/` 创建脚本。
2. 在 `index.html` 中添加 `<script src="./plugins/my-plugin.js"></script>`，放在 `plugins/manager.js` 之后。
3. 在 `js/core.js` 的 `C.BUILTIN_PLUGINS` 中注册。
4. 在语言表中添加名称与描述。
5. 需要设置齿轮时，在 `js/pages.js` 的 `openPluginSettings` 中增加分支。

内置插件启用状态保存在 `builtinPluginsStore.enabled`。

### 安全要求

插件没有沙箱、权限系统和代码签名，必须按本机程序对待：

- 只从可信来源安装。
- 不窃取 Ai 密钥、密码、书签、聊天记录或用户配置。
- 不静默上传本地数据。
- 不向主页面注入远程脚本。
- 不修改安全相关设置而不提示用户。
- 不长期占用摄像头、麦克风、屏幕共享。
- `deactivate()` 后不继续运行定时器或网络请求。

### 限制

- 只执行 `index.js`，ZIP 内其他文件不会提供给运行时。
- 不支持 `import` / `export`、CommonJS、JSX、TypeScript。
- 不支持相对路径 `fetch('./asset.png')`。
- 不能绕过 iframe 跨域读取网页内容。
- `Browser.getPageText()` 主要用于内置页面；网页正文抓取可能被跨域策略阻止。
- 插件 API 可能随版本调整。

### 测试清单

- ZIP 中包含 `manifest.json` 和 `index.js`。
- 首次启用能正常显示 UI。
- 关闭开关后 UI、样式、事件、定时器全部清除。
- 再次启用不会出现两份 UI。
- 刷新页面后已启用插件自动恢复。
- 明暗主题下可读，手机 360px 无横向溢出。
- 删除插件后没有残留 DOM 或定时器。

---

## 公开 API

### Core

| API | 说明 |
|---|---|
| `Core.t(key)` | 当前语言文案 |
| `Core.toast(message, type)` | 提示，`type` 可为 `error` |
| `Core.openModal(options)` | 弹窗，`body` 必须是 DOM 元素 |
| `Core.confirmDialog(text, onConfirm)` | 确认弹窗 |
| `Core.askPassword(onOk, hash)` | 密码验证 |
| `Core.createSelect(options)` | 统一下拉框 |
| `Core.uid()` | 唯一 id |
| `Core.escapeHtml(text)` | HTML 转义 |
| `Core.formatDate(ts)` | 日期格式化 |
| `Core.copyText(text)` | 复制文本 |
| `Core.hashText(text)` | SHA-256 |
| `Core.ICONS` | SVG 图标 |
| `Core.VERSION` | 版本号 |
| `Core.isIncognito` | 无痕模式 |

常用 Store：

```text
Core.settingsStore
Core.aiStore
Core.pluginsStore
Core.builtinPluginsStore
Core.userStore
Core.bookmarksStore
Core.shortcutsStore
Core.chatStore
Core.chatHistoryStore
Core.historyStore
Core.downloadsStore
Core.customThemesStore
```

Store 使用方式：

```js
Core.settingsStore.get()
Core.settingsStore.set({ theme: 'dark' })
Core.settingsStore.set(function (state) { return state })
Core.settingsStore.subscribe(function (state) {})
```

### Browser

| API | 说明 |
|---|---|
| `Browser.navigatePage(route)` | 切换内置页面 |
| `Browser.openUrl(url)` | 当前标签打开网址 |
| `Browser.newTab(entry)` | 新建标签 |
| `Browser.closeTab(id)` | 关闭标签 |
| `Browser.activateTab(id)` | 激活标签 |
| `Browser.reorderTabs(fromId, toId)` | 标签排序 |
| `Browser.groupTabs(ids, name, color)` | 创建标签组 |
| `Browser.currentTab()` | 当前标签 |
| `Browser.getCurrentUrl()` | 当前网址 |
| `Browser.getPageText()` | 当前内置页面文本 |
| `Browser.fetchPageText(url)` | 抓取网页正文 |
| `Browser.renderMarkdown(text)` | Markdown 转 HTML |
| `Browser.registerPage(route, definition)` | 注册自定义页面 |
| `Browser.openTabsSheet()` | 手机标签面板 |
| `Browser.openBookmarkDialog()` | 添加书签 |

### 主页悬浮窗 API / Home widget API

`FueyHome` 用于把卡片、时钟、待办、小组件等元素挂到主页。注册后的元素只在 `/home` 显示，离开主页自动隐藏，返回主页自动恢复；不会随标签页切换重复创建。

| API | 说明 |
|---|---|
| `FueyHome.add(id, element, options)` | 注册主页悬浮窗，返回元素；`options.order` 控制顺序，`options.className` 追加类名 |
| `FueyHome.mount(id, element, options)` | `add` 的别名 |
| `FueyHome.remove(id)` | 移除悬浮窗并解绑 |
| `FueyHome.unmount(id)` | `remove` 的别名 |
| `FueyHome.has(id)` | 判断是否已注册 |
| `FueyHome.isHome()` | 当前是否在主页 |
| `FueyHome.refresh()` | 手动同步显示状态 |
| `FueyHome.onChange(fn)` | 监听主页显示状态变化，返回取消监听函数 |

宿主层铺满视口但自身不拦截点击，只有注册的元素接收指针事件。元素使用绝对定位，相对整个窗口放置：

```js
(function () {
  'use strict';
  var widget = null;

  function activate() {
    if (widget) return;
    widget = document.createElement('div');
    widget.className = 'my-home-widget';
    widget.innerHTML = '<strong>小组件</strong><span>只在主页显示</span>';
    FueyHome.add('com.example.widget', widget, {
      order: 30,
      className: 'is-ready'
    });
  }

  function deactivate() {
    FueyHome.remove('com.example.widget');
    widget = null;
  }

  FueyPlugins.register('com.example.widget', {
    activate: activate,
    deactivate: deactivate
  });
})();
```

```css
.my-home-widget {
  position: absolute;
  right: 20px;
  bottom: 120px;
  width: 220px;
  padding: 14px;
  color: var(--text);
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-md);
}
```

主页悬浮窗和 `FueyDock` 相互独立：`FueyDock` 用于左下角常驻按钮，`FueyHome` 用于只在主页出现的卡片和小组件。插件停用、插件删除或页面刷新时必须调用 `FueyHome.remove(id)`，并清理自己的定时器、订阅和事件监听。

### App

| API | 说明 |
|---|---|
| `App.openAiDrawer()` | 打开 Ai 抽屉 |
| `App.openAiTranslate()` | 翻译当前页面 |
| `App.openAiSend(text)` | 发送消息 |
| `App.openAiTask(label, prompt)` | 发送任务 |
| `App.openGithubRepo('owner/repo')` | 打开 GitHub 仓库详情 |
| `App.getAgreement(code)` | 获取协议文本 |

### 插件生命周期

| API | 说明 |
|---|---|
| `FueyPlugins.register(id, api)` | 注册插件 |
| `FueyPlugins.setEnabled(id, enabled)` | 启用/停用 |
| `FueyPlugins.isEnabled(id)` | 是否启用 |
| `FueyPlugins.list()` | 内置插件定义 |
| `FueyPlugins.lastRegistered()` | 最近注册的插件 id |
| `FueyPlugins.registerSettings(id, render)` | 注册自定义设置面板，避免强制显示 JSON 文本框 |
| `FueyPlugins.getSettingsRenderer(id)` | 读取插件的设置面板渲染器 |
| `FueyPlugins.savePluginSettings(id, patch)` | 合并保存插件设置 |
| `FueyDock.add(el, options)` | 把控件加入左下角 Dock；支持 `id`、`order` |
| `FueyDock.addButton(options)` | 创建标准 Dock 按钮，支持 `label`、`icon`、`onClick`、`order` |
| `FueyDock.remove(el)` | 从 Dock 移除控件 |
| `FueyHome.add(id, el, options)` | 注册只在主页显示的悬浮窗，详见「主页悬浮窗 API」 |
| `FueyHome.remove(id)` | 移除主页悬浮窗 |

插件导入成功后会自动启用；需要悬浮按钮时应把按钮加入 `FueyDock`，避免多个插件占用同一位置。

自定义设置面板示例：

```js
FueyPlugins.registerSettings('com.example.hello', function (container, ctx) {
  container.innerHTML = '<div class="modal-field"><input class="input" data-value></div><button class="btn" type="button" data-save>保存</button>';
  var input = container.querySelector('[data-value]');
  input.value = ctx.settings.text || '';
  container.querySelector('[data-save]').addEventListener('click', function () {
    ctx.save({ text: input.value });
  });
});
```

Dock 按钮示例：

```js
FueyDock.addButton({
  id: 'com.example.hello.fab',
  label: 'Hello',
  icon: Core.ICONS.sparkle,
  order: 10,
  onClick: function () {
    Core.toast('Hello');
  }
});
```

---

## 版本

```text
v26.12.6.0
```

## 许可证

本项目使用 **GNU Affero General Public License v3.0（AGPL-3.0）**，完整协议见 [LICENSE](LICENSE)。

分发、修改和通过网络提供服务时，请遵守 AGPL-3.0 的源码开放要求，并确认字体、图片、游戏素材的再分发许可。
