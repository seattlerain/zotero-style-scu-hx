import scuData from "../../addon/chrome/content/data/scu-ranks.json";
import hxData from "../../addon/chrome/content/data/hx-ranks.json";

/**
 * 本地期刊分级表（四川大学 / 四川大学华西医院）。
 * 数据由 parse_ranks.py 从两份 PDF 提取，经 build_plugin_data.py 精简后内嵌。
 * 字段：scu (四川大学 A/A-/B/C/D/E)，hxu (华西 HXA~HXE)
 */

// 构建时 JSON 已被内联，此处仅做类型收窄
const scuByIssn = scuData.byIssn as Record<string, string>;
const scuByName = scuData.byName as Record<string, string>;
const hxByIssn = hxData.byIssn as Record<string, string>;
const hxByEissn = hxData.byEissn as Record<string, string>;
const hxByName = hxData.byName as Record<string, string>;

/** 与 Python 侧 norm_name 保持一致：小写、去标点空格 */
function normName(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, "");
}

function normalizeISSN(s: string): string {
  return s.trim().toUpperCase();
}

interface RankResult {
  scu?: string;
  hxu?: string;
  matchedBy?: string;
}

/**
 * 按 ISSN 与刊名查询本地分级表。
 * 匹配优先级：ISSN > eISSN > 规范化刊名。
 */
export function lookupLocalRanks(publicationTitle: string, issn?: string, eissn?: string): RankResult {
  const result: RankResult = {};
  const title = (publicationTitle || "").trim();
  const nameKey = normName(title);
  const issnKey = issn ? normalizeISSN(issn) : "";
  const eissnKey = eissn ? normalizeISSN(eissn) : "";

  // 四川大学：仅 print ISSN + 刊名
  if (issnKey && scuByIssn[issnKey]) {
    result.scu = scuByIssn[issnKey];
    result.matchedBy = result.matchedBy || "scu-issn";
  }
  if (!result.scu && nameKey && scuByName[nameKey]) {
    result.scu = scuByName[nameKey];
    result.matchedBy = result.matchedBy || "scu-name";
  }

  // 华西：print ISSN / eISSN / 刊名
  if (issnKey && hxByIssn[issnKey]) {
    result.hxu = hxByIssn[issnKey];
    result.matchedBy = result.matchedBy || "hxu-issn";
  }
  if (!result.hxu && eissnKey && hxByEissn[eissnKey]) {
    result.hxu = hxByEissn[eissnKey];
    result.matchedBy = result.matchedBy || "hxu-eissn";
  }
  if (!result.hxu && nameKey && hxByName[nameKey]) {
    result.hxu = hxByName[nameKey];
    result.matchedBy = result.matchedBy || "hxu-name";
  }

  return result;
}

/** 获取条目上的 ISSN / eISSN 字段 */
export function getItemISSNs(item: Zotero.Item): { issn: string; eissn: string } {
  let issn = "";
  let eissn = "";
  try {
    issn = (item.getField("ISSN" as any) as string) || "";
  } catch { }
  // Zotero 期刊条目常见 eISSN 存放位置：Extra 字段中的 eISSN / e-ISSN
  try {
    const extra = (item.getField("extra") as string) || "";
    const m = extra.match(/(?:eISSN|e-ISSN|EISSN)\s*:\s*([0-9Xx\-]{8,9})/);
    if (m) eissn = m[1];
  } catch { }
  return { issn, eissn };
}

export default { lookupLocalRanks, getItemISSNs };
