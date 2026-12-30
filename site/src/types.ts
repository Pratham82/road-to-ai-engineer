export type Topic = "math" | "ml" | "dl" | "llm" | "agents" | "general"
export type Kind = "Course" | "Video" | "Book" | "Paper" | "Repo" | "Site" | "Post"

export interface Resource {
  title: string
  note: string
  /** Empty when the Markdown names the resource without a link. */
  url: string
  kind: Kind
  topic: Topic
  extra: { title: string; url: string }[]
  /** Date the Link Vault sync added it, or empty. */
  added: string
}

export interface SiteData {
  library: Resource[]
  interview: { title: string; count: number }[]
  updated: string
}

export interface Phase {
  name: string
  weeks: string
  optional: boolean
  /** Library topic that belongs to this phase. */
  topic?: Topic
  notes: string
  summary: string
  learn: string[]
  use: { title: string; note: string; url?: string }[]
  build?: string
  done: string[]
}

export interface Route {
  name: string
  length: string
  from: number
  to: number
  summary: string
  url: string
  main: boolean
}

export interface SideTrack {
  name: string
  summary: string
  url: string
  steps: { title: string; tag: string; pick: boolean }[]
}

export interface CoreResource {
  title: string
  area: string
  color: string
  url?: string
}

export interface LibraryFilter {
  query: string
  kind: Kind | ""
  topic: Topic | ""
  showAll: boolean
}
