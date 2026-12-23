# 绝地潜兵星系战争面板 · DeepSeek Harness 主题插件

一个非官方的《绝地潜兵 2》同人主题 + 实时战况面板，给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）用，照着游戏里的「星系战争」界面做的。

![战争面板](docs/preview-panel.png)

| 全屏星图 | 星球档案卡 |
|---|---|
| ![星系图](docs/preview-map.png) | ![星球卡](docs/preview-planet.png) |

## 功能

- **Canvas 星系图**（不用 SVG）：每颗星球一个 Voronoi 领地格，按归属着色——西线机器人（红，西北）、东线终结族（橙，东北/东）、南线光能族（紫，南）、超级地球深色底 + 金色星点；真实补给线、敌军进攻箭头、重大指令黄环、防御红环、空间站菱形；悬停提示、滚轮缩放（1×–5×，锚定光标）、拖拽、双击、全屏。
- **四项战争总数据**：绝地潜兵活跃数 / 击败敌人数 / 绝地潜兵阵亡数 / 射击弹药数。
- **重要指令**：黄色倒计时、任务勾选行（「指令过期后，坚守…」）、奖章奖励。
- **民主空间站**：所在星球、轮换倒计时、在役增益（逐条列名）、三项可调用战术行动。
- **活跃战线**：点一行直接打开该星球档案。
- **星球档案卡**：解放战役、游戏原话描述、已解放 %、抵抗强度（同一套算法）、在役潜兵、星球效果。
- **分区档案卡**：控制势力、活跃潜兵、星球列表（可点进星球）。
- **整个壳层换装**：超级地球黄 / 炭黑配色、侧边栏字标、右下角超级地球浮球（点击展开面板）。
- 中 / 英文跟随 DSH 界面语言。

## 环境要求

- DSH **0.3.0-rc.4+**（0.3 系列，`engines.dsh: ^0.3.0-rc.4`）。用到了 0.3 的 `webServer.register({ auth: "anonymous" })`、`dsh.bundle.patch` 和 `dsh.client` 模块加载器。
- 能访问《绝地潜兵 2》官方战况接口的网络。
- 只有**从源码重新构建**时才需要：本机游戏 + [filediver](https://github.com/filediver)（提取 UI 贴图）+ Pillow。直接装仓库里已构建好的 `lib/client.js` 不需要。

## 安装

### 在应用里（Web 或 Desktop）

1. 侧边栏打开**插件**。
2. **添加插件** → 选这个目录（本地 checkout），或（发布后）填 npm 包名。
3. 启用 **绝地潜兵星系战争面板**。
4. 刷新页面 / 重启。

### 命令行（Web profile）

```sh
# 在仓库目录里
dsh plugin --profile web add .

# 发布到 npm 之后
dsh plugin --profile web add dsh-plugin-helldivers
```

重启 `dsh web` 再刷新页面。

### 从 git 安装（免构建）

`lib/` 已提交，所以 git 安装不需要批准构建脚本：

```sh
dsh plugin --profile web add github:LTX-753/dsh-plugin-helldivers#<commit-sha>
```

### Desktop 桌面端

DSH Desktop 是同一套引擎，只是用自己保留的 `desktop` profile（由 Electron 应用管理）。它用的是同一套 bundle + client module 机制（0.3 里 `dsh.client.platform` 只有 `"web"` 一个值），所以同一个包可以直接用：

- 在 Desktop 应用内的 **插件 → 添加插件** 安装；
- 终端里 `dsh plugin --profile desktop …` 会被拒绝（"profile desktop is managed exclusively by the Electron application"）；
- `web` profile 里装过的插件不会出现在 Desktop profile，两边各装一次。

> 只在 `web` profile（DSH 0.3.0-rc.4）上实测过；构建机没跑 Desktop，桌面端属于"文档/源码依据充分但未实测"。

### 插件索引（「发现」标签页）

打开**实验性插件 → 自定义插件索引**，添加一个提供如下 JSON 的 URL，就能在**发现**里安装（完整格式见 DSH《插件索引》文档）：

```json
{
  "format": 1,
  "title": { "en": "Helldivers theme", "zh": "绝地潜兵主题" },
  "plugins": [{
    "name": "dsh-plugin-helldivers",
    "title": { "en": "Helldivers galactic war HUD", "zh": "绝地潜兵星系战争面板" },
    "description": "《绝地潜兵 2》星系战争面板 + 主题。",
    "icon": "icons/helldivers.svg",
    "versions": [{
      "version": "0.1.0",
      "publishTimestamp": 1790000000,
      "source": { "type": "npm" },
      "engines": { "dsh": "^0.3.0-rc.4" }
    }]
  }]
}
```

git 源用 `"source": { "type": "git", "url": "https://github.com/YOU/REPO", "commit": "<40 位十六进制>", "path": "." }`。

## 使用

- 右下角浮球：开 / 关面板。
- 星图：滚轮以光标为锚缩放、拖拽平移、双击放大；`+ − ⟲ ⤢` 是图上的按钮（`⤢` 打开全屏星图 + 详情浮层）。
- 悬停星球显示提示，悬停空白显示分区名；点击打开档案卡。`‹ 返回星区` 回到分区卡。

## 数据与隐私

主机端只在 DSH Web 服务上注册了一个只读路由 `GET /helldivers-war/data`（`auth: "anonymous"`），上游缓存 45 秒，只请求官方公开接口：

- `/api/WarSeason/current/WarID`
- `/api/WarSeason/<warId>/Status`
- `/api/WarSeason/<warId>/WarInfo`
- `/api/v2/Assignment/War/<warId>`
- `/api/Stats/War/<warId>/Summary`

不发送任何与你或会话有关的数据；浏览器只轮询本地路由（120 秒一次）。无遥测、无外部脚本。在线时样式表会从 Google Fonts 拉 Rajdhani 字体，离线回退到系统字体。

## 已知局限

- **重要指令正文仍是英文**：公开的 assignment 载荷只有英文，游戏字符串表里也没有对应条目；星球 / 分区名、任务行、奖励、增益名、UI 文案是中文。
- 少数空间站增益 id（写这份 README 时的 `#1384`、`#1385`）社区表里还没有，显示为 `未登记增益 #id`。
- 分区归属 = 区内星球多数；平票算敌方（交战区）。
- 面板是挂在 `document.body` 上的浮层，主题是靠 CSS 选择器重绘壳层，**不是** slot 里的 React 组件——这才能整套换肤，但也意味着 DSH 以后大改 DOM 时选择器可能失效。

## 从源码构建

```sh
node scripts/build.mjs                      # -> lib/client.js + lib/index.js（含 node --check + BOM 检查）
node tests/theme.test.cjs                   # 源码模式，51 条断言
HD2_BUNDLE=1 node tests/theme.test.cjs      # 57 条：同一套断言 + bundle 装载检查，跑 lib/client.js
```

- `scripts/prepare-icons.py`：把 `art/raw` 里的贴图裁切、归一化成 `art/icons`（需要 Pillow，以及用 filediver 提取的 `art/raw`）。
- `scripts/prepare-data.cjs`：用社区 JSON + 游戏本地化表重建 `galaxy-data.json`（都在 `tools/out` 下）。
- `scripts/preview.cjs`：无头 Chrome 里按真实尺寸渲染 HUD 截图（基于 `tests/fixtures/payload.json`）。
- `scripts/mksnapshot.mjs`：从实时接口刷新 payload 快照。
- `art/raw`、`art/icons`、`tools/` 不入库（见 `.gitignore`）；精选图标已经内联进 `lib/client.js`。

## 目录

| 路径 | 说明 |
|---|---|
| `lib/client.js`, `lib/index.js` | 构建产物：浏览器模块 + 主机端代理 |
| `cordis.patch.yml` | bundle 层：插入 `ui-theme-helldivers` 行 |
| `locale/`, `icon.svg` | 插件管理器的展示元数据与图标 |
| `helldivers-hud.js` | 战况数据引擎、Canvas 星图、面板渲染 |
| `helldivers-brand.js` | 侧边栏品牌替换 |
| `helldivers-*.css` | 壳层主题、HUD 氛围、面板样式 |
| `helldivers-war-host.js` | 主机端：官方接口代理 + 归一化 |
| `planet-names.json`, `galaxy-data.json` | 内嵌的星球名 / 分区与效果表 |
| `scripts/`, `tests/` | 构建、素材准备、预览、测试 |

## 许可与声明

插件自身代码与原创美术以 MIT 许可发布，见 [LICENSE](LICENSE)。《绝地潜兵 2》游戏素材、名称与第三方数据见 [NOTICE.md](NOTICE.md)：这是非官方同人作品，与 Arrowhead Game Studios / Sony Interactive Entertainment 无关。
