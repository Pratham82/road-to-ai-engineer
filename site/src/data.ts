import json from "./data.json"
import type { SiteData } from "./types"

export const { library, interview, updated } = json as SiteData

/** Date of the latest Link Vault sync: its links get a "New" mark. */
export const newest = library.reduce((latest, r) => (r.added > latest ? r.added : latest), "")
