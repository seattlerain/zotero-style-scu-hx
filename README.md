# <img src="addon/chrome/content/icons/favicon.png" width="32" height="32" alt="" align="absmiddle"> Ethereal Style（SCU / 华西分区 fork）

[English README](README.en.md)

> **最新版：[v6.0.8-scu-hx-2024](https://github.com/seattlerain/zotero-style-scu-hx/releases/tag/v6.0.8-scu-hx-2024)** · 华西 2024 版 6 档 / 官方 JIF / Zotero 10 兼容。
> `v2.6.8-scu-hx` 及更早 Release 里的是 2022 华西表的旧版本，请勿再下载。

本仓库是 [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style) 的 fork，在原插件基础上内嵌了**四川大学**与**四川大学华西医院**两套期刊分级表，无需配置 easyScholar 密钥即可使用这两个分区。

## 与原版的区别

| | 原版 | 本 fork |
|---|---|---|
| 数据来源 | 仅 easyScholar 在线 API（需 secretKey） | **本地内嵌表优先**，easyScholar 作为可选补充 |
| 分区字段 | sci / sciif / ccf / cssci… | 新增 `scu`（四川大学）、`hxu`（华西医院） |
| 是否需要 secretKey | 必须，否则期刊标签列空白 | **不需要**即可显示 scu / hxu |
| 匹配方式 | 刊名 | **ISSN / eISSN → 规范化刊名 → 期刊简称** |
| Zotero 10 | 启动报错、列错位 | 已通过 17 项兼容补丁修复 |

原有分区字段（sci、sciif、ccf 等）依然可用：在 easyScholar 配置项里填写 secretKey 后，插件会在本地表未命中时回退到在线查询，补齐其它字段。

## 新增的分区字段

- **`scu`** — 四川大学期刊分级（2021 版），6 档 `A / A- / B / C / D / E`，共 4376 条。
  显示为 `川大 A`、`川大 A-` 这样的彩色徽标。
- **`hxu`** — 四川大学华西医院《高质量科技期刊 HX 分级参考方案（**2024 版**）》，
  6 档 **`HXA / HXA- / HXB / HXC / HXD / HXE`**，从 15,073 行表格解析而来。
  显示为 `华西 A`、`华西 A-` 等徽标。

> - 2024 版原表 175 行的 `hxa−` 着色单元格**单列为 `HXA-`**；纯 `HXA` 只有 7 行
>   （CELL / LANCET / NEJM / JAMA / NATURE / SCIENCE）。
> - 原表按「领域」排列，同一期刊可在多个学科重复出现且等级不同；
>   本 fork 沿用既有口径，按 **6 档顺序取最高等级** 去重。
> - 期刊简称已并入刊名索引，eISSN 别名已并入 ISSN 索引
>   （Zotero 常把 eISSN 写进 ISSN 字段，如 `Viruses` = `1999-4915`）。

数据来源（PDF 原件由维护者提供）：
- `2021年四川大学期刊分级 附件5 目录(1).pdf`
- `HX分级方案（2024版）.pdf`（自 v6.0.8-scu-hx-2024 起，替代 `2022华西.pdf`）

## 影响因子

独立的「影响因子」列**只显示官方 JIF**（Clarivate JCR / easyScholar 的 `sciif`），
没有官方值的期刊留空；**不再拿 CWTS IPP、OpenAlex 两年篇均被引等替代指标冒充**。
期刊标签列也已移除所有 `IPP25` 补位徽标。

> JCR / IF 数据库受著作权与许可保护。官方 JIF 请通过机构订阅（校园网 / CARSI 导出 JCR CSV）
> 或 easyScholar 开放接口获取，请勿抓取聚合站数据。

## 安装

从 [Releases](https://github.com/seattlerain/zotero-style-scu-hx/releases) 下载最新版 `zotero-style-scu-hx.xpi`：

1. 打开 Zotero「工具 → 插件」
2. 点击右上角齿轮 → 「从文件安装插件」
3. 选中下载的 `.xpi` 文件，重启 Zotero

> 插件 ID 为 `zotero-style-scu-hx@seattlerain.github.io`，与原版 `zoterostyle@polygon.org`
> 并存、不会互相覆盖。升级时直接覆盖安装即可，不需要先卸载；列布局保持不变。
> 这是一个 fork，不会收到官方更新。

## 使用

1. 在 Zotero「查看 → 列」中勾选「**期刊标签**」（Publication Tags）；
   独立的「**影响因子**」列为可选。
2. 分级根据条目元数据自动匹配，优先级：
   - 条目 `ISSN` 字段（含 eISSN 别名） → 命中本地表
   - `Extra` 字段中的 `eISSN:` → 命中华西表
   - 条目「出版物」刊名 / 期刊简称（规范化后）→ 命中本地表
3. 命中后显示彩色徽标；未命中时可**选中文献 → 右键 → Style → 更新期刊标签**手动刷新

**颜色档位**（华西自 2024 版起使用独立 6 档调色板，不影响川大）：

| 档位 | 川大 | 颜色 | 华西 | 颜色 |
|---|---|---|---|---|
| 1 | A | 红 `#EE0000` | HXA | 红 `#EE0000` |
| 2 | A- | 青绿 `#2F998C` | **HXA-** | 玫红 `#E91E63` |
| 3 | B | 金黄 `#D2A500` | HXB | 青绿 `#2F998C` |
| 4 | C | 橙 `#DA6D00` | HXC | 金黄 `#D2A500` |
| 5 | D | 蓝 `#007BF6` | HXD | 橙 `#DA6D00` |
| 6 | E | 紫 `#8E44AD` | HXE | 蓝 `#007BF6` |

**列设置**：右键「期刊标签」列名 → 列设置，可调整 `Fields`（默认 `scu, hxu, sciif`）、
`Rank Colors`、`Map`、`Sort By`。

> 从旧版升级：如果列设置里没有 `scu`/`hxu`，请手动加入 Fields，或重置该列为默认值。

## 构建方式（重要）

仓库 `main` 上的 `src/` 是 2.6.8 时代的 TypeScript 源码（继承上游），
**Release 里的成品并不是由它 `npm run build` 生成的**。当前成品基于官方 6.0.8 发行版
bundle，采用「文本补丁」方式改造。

下面的命令请在 **Release 复现包解压后的目录中执行**（脚本与数据都在包内，
仓库 `main` 不含这些文件）：

```bash
# 以官方 6.0.8 xpi 为源，套用 17 项幂等补丁并内联离线数据
python3 scripts/fix_zotero10_compat.py <官方6.0.8.xpi> zotero-style-scu-hx.xpi
python3 scripts/install_zotero_style_scu_hx.py --keep-columns
```

最新版 Release 附带了 `zotero-style-scu-hx-2024-repro.zip`，内含全部补丁脚本、
安装脚本、2024/2021/IF 数据、解析脚本与 `README-RELEASE.md`。
复现包**不含任何密钥**；涉及 Zotero 本地 API 的脚本请填入自己的 `SID` / `KEY`。

## 数据解析流程

1. `workbuddy-pdf -f md-plain` 把 2024 PDF 转成 6 列 Markdown 表
   （`期刊名称 | 期刊简称 | ISSN | eISSN | 领域 | 分级`；1116 页中只有 1–582 页含表格）
2. `data/parse_hx_2024.py` 解析 15,073 行并归一 6 档、按最高等级去重
3. 生成精简索引 `byIssn / byEissn / byName / byAbbrev`
4. `fix_zotero10_compat.py` 的 Patch 15 把索引内联进 bundle 的 `hx_ranks_default`，
   Patch 16/17 让 `hxu()` 与渲染层支持 6 档配色

## Zotero 10 兼容补丁

17 项幂等文本补丁，主要解决：`Zotero.Promise.coroutine/defer/delay` 缺失、
`Zotero.CollectionTreeCache` / `window.OS.File` 被移除、列 `dataKey` 需纯 ASCII，
以及**表头与内容错位的根因** —— `renderCellHook` 返回的 `<span>` 必须带
`cell ${column.className}`，否则拿不到 `.dataKey-treeID {flex-basis}` 定宽规则。

## 致谢

- 原插件 [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style)（AGPL-3.0）
- 数据出处：四川大学、四川大学华西医院官方分级文件

本仓库沿用 AGPL-3.0 许可证。
