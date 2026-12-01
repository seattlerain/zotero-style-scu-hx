# <img src="addon/chrome/content/icons/favicon.png" width="32" height="32" alt="" align="absmiddle"> Ethereal Style（SCU / 华西分区 fork）

[English README](README.en.md)

> 本仓库是 [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style) 的 fork，在原插件基础上内嵌了**四川大学**与**四川大学华西医院**两套期刊分级表，无需配置 easyScholar 密钥即可使用这两个分区。

## 与原版的区别

| | 原版 | 本 fork |
|---|---|---|
| 数据来源 | 仅 easyScholar 在线 API（需 secretKey） | **本地内嵌表优先**，easyScholar 作为可选补充 |
| 分区字段 | sci / sciif / ccf / cssci… | 新增 `scu`（四川大学）、`hxu`（华西医院） |
| 是否需要 secretKey | 必须，否则期刊标签列空白 | **不需要**即可显示 scu / hxu |
| 匹配方式 | 刊名 | **ISSN → eISSN → 规范化刊名** 三级匹配 |

原有分区字段（sci、sciif、ccf 等）依然可用：在 easyScholar 配置项里填写 secretKey 后，插件会在本地表未命中时回退到在线查询，补齐其它字段。

## 新增的分区字段

- **`scu`** — 四川大学期刊分级（2021 版），等级 `A / A- / B / C / D / E`，共 4376 条。显示为 `川大 A`、`川大 A-` 这样的彩色徽标。
- **`hxu`** — 四川大学华西医院 `高质量科技期刊 HX 分级参考方案（2022 版）`，等级 `HXA / HXB / HXC / HXD / HXE`，共 9646 刊。显示为 `华西 A`、`华西 B` 这样的徽标。

> 华西原表存在同一期刊因跨学科而被评为多个等级的情况。本 fork 按**同一 ISSN 取最高等级**统一处理。

数据来源（PDF 原件由维护者提供，解析脚本见仓库 `data/` 目录或项目工作区）：
- `2021年四川大学期刊分级 附件5 目录(1).pdf`
- `2022华西.pdf`

## 安装

从本仓库的 [Releases](https://github.com/seattlerain/zotero-style-scu-hx/releases) 下载 `zotero-style-scu-hx.xpi`：

1. 打开 Zotero「工具 → 插件」
2. 点击右上角齿轮 → 「从文件安装插件」
3. 选中下载的 `.xpi` 文件，重启 Zotero

> **v2.6.8 起插件 ID 改为 `zotero-style-scu-hx@seattlerain.github.io`**，与原版 `zoterostyle@polygon.org` 并存，不会互相覆盖。  
> 原 ID 在部分 Zotero 10 环境下会被标记为 “Disabled by Zotero”，换用新 ID 后可正常启用。  
> 如果你之前装过旧版本，请先在「工具 → 插件」中卸载旧插件，再安装新版本。这是一个 fork，不会收到官方更新。

## 使用

1. 在 Zotero「查看 → 列」中勾选「**期刊标签**」（Publication Tags）
2. 分级会根据条目元数据自动匹配。匹配优先级：
   - 条目 `ISSN` 字段 → 命中本地表
   - 条目 `Extra` 字段中的 `eISSN:` → 命中华西表
   - 条目「出版物」刊名（规范化后）→ 命中本地表
3. 命中后显示彩色徽标；未命中时可**选中文献 → 右键 → Style → 更新期刊标签**手动刷新

**颜色档位**（由 `rankColors` 配置，共 6 档）：

| 档位 | 川大 | 华西 | 默认颜色 |
|---|---|---|---|
| 1 | A | HXA | 红 |
| 2 | A- | HXB | 青绿 |
| 3 | B | HXC | 金黄 |
| 4 | C | HXD | 橙 |
| 5 | D | HXE | 蓝 |
| 6 | E | — | 紫 |

**列设置**：右键「期刊标签」列名 → 列设置，可调整：
- `Fields`：默认已含 `scu, hxu`，按需增删其它字段
- `Rank Colors`：6 档颜色，逗号分隔
- `Map`：显示名称缩写
- `Sort By`：默认 `scu, hxu, sci, -sciif`

> 从旧版升级的用户：如果列设置里没有 `scu`/`hxu`，请手动加入 Fields，或重置该列为默认值。

## 自行构建

```bash
git clone https://github.com/seattlerain/zotero-style-scu-hx.git
cd zotero-style-scu-hx
npm install
npm run build-prod
```

产物在 `builds/zotero-style.xpi`。

## 数据解析流程

仓库内 `addon/chrome/content/data/` 下的两个 JSON 由 PDF 提取而来：

1. `workbuddy-pdf` 将 PDF 转为 Markdown 文本
2. `data/parse_ranks.py` 解析出「刊名 / ISSN / 等级」原始表
3. `data/build_plugin_data.py` 精简为 ISSN / eISSN / 刊名索引，按最高等级去重
4. 生成的 JSON 被 `src/modules/localRanks.ts` 以 `import` 方式内嵌进插件，无需运行时读文件

如需更新分级数据，替换 PDF 后重跑上述脚本，再重新构建即可。

## 致谢

- 原插件 [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style)（AGPL-3.0）
- 数据出处：四川大学、四川大学华西医院官方分级文件

本仓库沿用 AGPL-3.0 许可证。
