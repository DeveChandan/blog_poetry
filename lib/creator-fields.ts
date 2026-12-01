import { extractYouTubeId } from "@/lib/youtube"

const TEXT_FIELDS = ["name", "city", "category", "intro"] as const
const URL_FIELDS = ["photo", "performanceUrl"] as const
const REQUIRED_FIELDS = ["name", "category"] as const

type CreatorFields = Partial<
  Record<(typeof TEXT_FIELDS)[number] | (typeof URL_FIELDS)[number] | "youtubeId", string> & {
    order: number
  }
>

function isSafeUrl(value: string): boolean {
  if (!value) return true
  try {
    const { protocol } = new URL(value)
    return protocol === "http:" || protocol === "https:"
  } catch {
    return false
  }
}

/**
 * Picks only the known creator fields from a request body, trims them and
 * validates them. With `partial`, missing fields are left out (for edits);
 * fields that are present must still be valid.
 */
export function parseCreatorFields(
  body: unknown,
  { partial }: { partial: boolean }
): { fields: CreatorFields; error?: undefined } | { fields?: undefined; error: string } {
  if (!body || typeof body !== "object") return { error: "Invalid request body" }
  const input = body as Record<string, unknown>
  const fields: CreatorFields = {}

  for (const key of [...TEXT_FIELDS, ...URL_FIELDS]) {
    if (input[key] === undefined) continue
    if (input[key] !== null && typeof input[key] !== "string") {
      return { error: `${key} must be text` }
    }
    fields[key] = ((input[key] as string | null) ?? "").trim()
  }

  for (const key of REQUIRED_FIELDS) {
    if (fields[key] === "" || (!partial && fields[key] === undefined)) {
      return { error: "Name and literary category are required" }
    }
  }

  for (const key of URL_FIELDS) {
    if (fields[key] !== undefined && !isSafeUrl(fields[key]!)) {
      return { error: `${key} must be an http(s) link` }
    }
  }

  if (!partial) {
    for (const key of ["city", "intro", "photo", "performanceUrl"] as const) {
      fields[key] ??= ""
    }
  }

  if (fields.performanceUrl !== undefined) {
    fields.youtubeId = extractYouTubeId(fields.performanceUrl)
  }

  if (input.order !== undefined || !partial) {
    fields.order = Number.parseInt(String(input.order ?? "0"), 10) || 0
  }

  return { fields }
}
