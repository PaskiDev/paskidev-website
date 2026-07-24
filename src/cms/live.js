/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Realtime CMS overlay: fetches the current svitrio nodes through the
 * server's cached proxy and swaps the English resource bundle in place.
 * The baked snapshot renders instantly; this refreshes it when the CMS
 * has newer copy. Any failure is silent — the snapshot stands.
 */

import i18n from '../i18n'
import { transformNodes } from './transform'

export const initLiveCms = async () => {
  try {
    const res = await fetch('/api/cms/nodes')
    if (!res.ok) return
    const { data: nodes } = await res.json()
    const result = transformNodes(nodes)
    if (!result) return

    const current = i18n.getResourceBundle('en', 'translation')
    if (JSON.stringify(current) === JSON.stringify(result.en)) return

    i18n.addResourceBundle('en', 'translation', result.en, false, true)
    // Re-resolve the active language so mounted components pick up the swap
    i18n.changeLanguage(i18n.language)
  } catch {
    // offline / dev without server.js — baked copy stands
  }
}
