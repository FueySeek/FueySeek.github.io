# Fuey Exam System 使用说明

纯前端考试系统，支持本地数据表、云题目、ZIP 题包、音视频与加密导出。

## 一、启动

打开 `index.html` 即可使用；中文单文件版为 `../zh/ExamSystem/index.html`。

管理员默认账号：`Administrator` / `password`（中文版为 `管理员` / `password`）。

## 二、数据格式

### 1. 旧格式（兼容保留）

`exam_data.js`：

```js
window.APP_DATA = {
  admin: { name, password },
  settings: { ... },
  questions: [ ... ],
  users: [ ... ]
};
```

### 2. ZIP 题包（推荐）

```
Fuey-Exam-System-20261205T233506-数学.zip
├ files/
│  ├ images/<sha256>.<ext>
│  ├ videos/<sha256>.<ext>
│  └ audios/<sha256>.<ext>
├ users.json        考生
├ customize.json    设置
├ problem.json      题目
├ data.json         管理员数据 + 文件目录表
├ tokens.json       令牌
└ manifest.json     包信息（版本 / 是否加密）
```

`data.json`：

```json
{
  "admin": { "name": "Administrator", "password": "password" },
  "files": [
    { "path": "files/images/<sha256>.png", "sha256": "<hash>", "mime": "image/png", "size": 1234 }
  ]
}
```

题目中的媒体只写相对路径，例如 `images/<sha256>.png`，导入时按文件名解析。

## 三、题目字段

```json
{
  "type": "single | multiple | judge | fill | short",
  "title": "题干",
  "image": "images/xxx.svg",
  "audio": "audios/xxx.wav",
  "audioText": "听力朗读文本",
  "video": "https://example.com/a.mp4",
  "options": ["A", "B", "C", "D"],
  "optionImages": ["images/a.svg", "", "", ""],
  "optionAudios": ["audios/a.wav", "", "", ""],
  "optionVideos": ["", "", "videos/c.mp4", ""],
  "correct": 0,
  "explanation": "解析"
}
```

- `fill` 的题干用 `_____` 表示空，`correct` 为按顺序的答案数组
- `judge` 的 `correct`：`0` 表示正确，`1` 表示错误
- `short` 不自动评分，`correct` 为 `null`

### 播放策略（精确到题目或选项）

```json
{
  "audioAuto": true,
  "audioLimit": 2,
  "videoAuto": false,
  "videoLimit": 0,
  "optionAudioAuto": [true, false, false, false],
  "optionAudioLimit": [2, 1, 0, 0],
  "optionVideoAuto": [false, false, false, false],
  "optionVideoLimit": [0, 0, 1, 0]
}
```

- `*Auto`：进入该题时是否自动播放
- `*Limit`：该媒体最多播放次数，`0` 表示不限
- 播放次数完全由每道题、每个选项单独设置，不再由管理员在全局统一限制
- 例：选项 A 自动播放且最多 2 次；选项 B 不自动播放且只能 1 次

同一时间只播放一个音视频；播放其它媒体会自动暂停前一个。

## 四、上传文件

出题时可直接上传本地图片、音频、视频；输入框只显示文件名，实际内容保存在内存与导出包中。

## 五、编辑与批改

- 试卷管理：每道题右侧都有「编辑」，可修改题干、选项、媒体、正确答案与播放设置
- 考生管理：每名考生右侧都有「编辑」，可修改姓名、性别与 UID
- 首页「批改」打开内置批改悬浮窗，可拖动、最小化
  - 左侧显示考生及「已完成 / 未完成 / 正在完成」状态
  - 右侧查看作答、录入主观题得分与评语，保存后写入本机档案
  - 支持导出批改结果 JSON
- 档案查询中可单条上传档案，或一键上传全部档案到已配置的 GitHub 仓库
- GitHub 设置中的「打开批改器」「上传全部档案」均使用内置功能，不再生成 grader.html / logs.html

## 六、导入

- 本地：`导入 → 本地文件`，支持 `.zip`、`.js`、`.json`
- 云题目：`导入 → 链接`，链接可以是 `.js` 或 `.zip`
- 加密 ZIP 会弹出密码框，密码错误可重试

## 七、导出

设置 → 基本信息 → 导出 ZIP 包，或首页「导出」：

- 可选择导出 ZIP 包或 `.js` 数据文件
- 含本地音视频：只能导出 ZIP
- 全是云链接：可选 ZIP 或 `.js`
- ZIP 可选“加密压缩包”，密码按下方规则自动生成

### 密码规则

```
FES- + upper( SHA-256( 管理员名 | 管理员密码 | 科目 | 标题 )[0:16] )
```

例如管理员 `Administrator`、密码 `password`、科目 `数学`、标题 `期末考试`，可按该公式自行计算。

加密方式：PBKDF2(120000 次, SHA-256) 派生 AES-256-GCM，逐条目加密；普通解压软件看到的是密文。

## 八、播放保护

- 音频/视频禁用下载按钮、画中画与右键菜单
- 同一时间只播放一个媒体
- 支持按题目/选项限制播放次数

浏览器无法绝对阻止录屏或抓流，以上仅为页面层防护。

## 九、示例题包

`sample/Fuey-Exam-System-sample-all.zip`

包含：单选、多选、判断、填空（两空）、自答；题目图片/音频/视频；选项图片/音频/视频；题目与选项的自动播放、播放次数配置；示例考生与设置。

直接拖入考试系统即可查看效果。

## 十、查看器

`ExamDataViewer/index.html` 可打开导出的 `.js` / `.json`，以及学生成绩档案，支持题目图片、音频、视频、选项图片/音频/视频与答案解析。

## 十一、安全说明

- 数据默认只存在内存，刷新即丢失（除当前加载的数据）
- 导出包含 GitHub 令牌，请勿公开分发
- 建议正式卷一律使用加密 ZIP，避免 `.js` 明文外泄
