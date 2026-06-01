import { QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

// Velden die NIET als property getoond worden
const EXCLUDE = new Set([
  "title",
  "tags",
  "type",
  "draft",
  "aliases",
  "enableToc",
  "publish",
  "description",
  "date",
  "created",
  "modified",
  "lastmod",
  "permalink",
])

export default (() => {
  function Properties({ fileData, displayClass }: QuartzComponentProps) {
    const fm = fileData.frontmatter as Record<string, unknown> | undefined
    if (!fm) {
      return null
    }

    const entries = Object.entries(fm).filter(([k, v]) => {
      if (EXCLUDE.has(k)) return false
      if (v === undefined || v === null) return false
      const s = Array.isArray(v) ? v.join("") : String(v)
      return s.trim() !== ""
    })

    if (entries.length === 0) {
      return null
    }

    const cap = (k: string) => k.charAt(0).toUpperCase() + k.slice(1)
    const fmt = (v: unknown) => (Array.isArray(v) ? v.join(", ") : String(v))

    return (
      <table class={classNames(displayClass, "note-properties")}>
        <tbody>
          {entries.map(([k, v]) => (
            <tr>
              <th>{cap(k)}</th>
              <td>{fmt(v)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }

  return Properties
}) satisfies QuartzComponentConstructor
