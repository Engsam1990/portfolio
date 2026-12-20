export type SearchIntentTarget = {
  primaryKeyword: string
  intent: "informational" | "commercial" | "comparison" | "transactional"
  titlePattern: string
  descriptionPattern: string
}

export const SEARCH_INTENT_TARGETS: SearchIntentTarget[] = [
  {
    primaryKeyword: "improve query performance postgresql",
    intent: "informational",
    titlePattern: "Problem + PostgreSQL + clear outcome",
    descriptionPattern: "Specific techniques + practical result + examples",
  },
  {
    primaryKeyword: "kenya tech startup ecosystem",
    intent: "informational",
    titlePattern: "Kenya + topic + opportunities/trends",
    descriptionPattern: "Market context + concrete areas + audience benefit",
  },
  {
    primaryKeyword: "api security best practices",
    intent: "informational",
    titlePattern: "Problem + API security + best practices",
    descriptionPattern: "Security scope + practical controls + production use",
  },
  {
    primaryKeyword: "mysql to postgresql data migration",
    intent: "informational",
    titlePattern: "Migration task + practical guide",
    descriptionPattern: "Compatibility + testing + cutover",
  },
]
