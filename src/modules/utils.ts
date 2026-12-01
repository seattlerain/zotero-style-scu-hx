import Requests from "./requests";

import { config } from "../../package.json";
import LocalStorage from "./localStorage";
import { lookupLocalRanks, getItemISSNs } from "./localRanks";

const requests = new Requests()

export function getPublicationTitle(item: Zotero.Item) {
  return [item.getField("publicationTitle"), item.getField("proceedingsTitle")].find(i => i.trim().length > 0) || ""
}

/**
 * @param localStorage
 * @param item
 * @param tip
 * @returns -1 失败 0 数据库无信息 1 成功
 */
export async function updatePublicationTags(localStorage: LocalStorage, item: Zotero.Item, tip: boolean = false) {
  const publicationTitle = getPublicationTitle(item)
  const { issn, eissn } = getItemISSNs(item)

  // 1) 本地表优先：四川大学 / 华西医院分级（无需 secretKey）
  const local = lookupLocalRanks(publicationTitle, issn, eissn)
  const officialAllData: { [key: string]: string } = {}
  if (local.scu) officialAllData.scu = local.scu
  if (local.hxu) officialAllData.hxu = local.hxu

  // 2) easyScholar 作为补充：仅在配置了 secretKey 时查询，用于补齐其它分区字段
  const secretKey = Zotero.Prefs.get(`${config.addonRef}.easyscholar.secretKey`) as string
  if (secretKey && publicationTitle) {
    let response: any
    try {
      response = await requests.get(
        `https://easyscholar.cc/open/getPublicationRank?secretKey=${secretKey}&publicationName=${encodeURIComponent(publicationTitle)}`,
      )
    } catch { console.log(response) }
    if (response && response.data) {
      // 自定义数据集 + 官方数据集合并（不覆盖本地 scu/hxu）
      const apiData = { ...response.data.officialRank.all }
      let customRankInfo = response.data.customRank.rankInfo
      response.data.customRank.rank.forEach((rankString: string) => {
        try {
          let uuid: string, rank: string;
          [uuid, rank] = rankString.split("&&&")
          rank = {
            "1": "oneRankText",
            "2": "twoRankText",
            "3": "threeRankText",
            "4": "fourRankText",
            "5": "fiveRankText"
          }[rank] as string
          let info = customRankInfo.find((i: any) => i.uuid == uuid)
          apiData[info.abbName] = info[rank]
        } catch { }
      })
      for (const k of Object.keys(apiData)) {
        if (!(k in officialAllData)) officialAllData[k] = apiData[k]
      }
    }
  }

  if (Object.keys(officialAllData).length === 0) {
    if (tip) {
      new ztoolkit.ProgressWindow("Publication Tags", { closeTime: 3000, closeOtherProgressWindows: true })
        .createLine({ text: "Not Found", type: "default" }).show()
    }
    await localStorage.set(item, "publication", "")
    return 0
  }

  await localStorage.set(item, "publication", officialAllData)
  if (tip) {
    let popupWin = new ztoolkit.ProgressWindow("Publication Tags", { closeTime: 3000, closeOtherProgressWindows: true }).show()
    popupWin.createLine({ text: publicationTitle, type: "default" })
    if (local.matchedBy) {
      popupWin.createLine({ text: `Local match: ${local.matchedBy}`, type: "default" })
    }
    Object.keys(officialAllData).forEach(k => {
      popupWin.createLine({ text: `${k}: ${officialAllData[k]}`, type: "success" })
    })
    ztoolkit.ItemTree.refresh()
  }
  return 1
}