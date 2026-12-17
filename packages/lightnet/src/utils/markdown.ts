import { marked } from "marked"

const MARKDOWN_SYNTAX: Record<string, [RegExp, string]> = {
  lineBreaks: [/<br>/g, " "],
  headers: [/^#+ ?/gm, ""],
  lists: [/^- /gm, ""],
  escapedWhiteSpace: [/&#x20;/g, " "],
  underlines: [/<\/?u>/g, ""],
  codeBlocks: [/^```[a-zA-Z ]*\n/gm, ""],
  blockQuotes: [/^>+ ?/gm, ""],
  boldAndItalics: [/(?<!\\)[*_]/g, ""],
  images: [/!\[(.*?)\]\(.*?\)/g, "$1"],
  links: [/\[(.*?)\]\(.*?\)/g, "$1"],
  escapeCharacters: [/\\/g, ""],
  multipleWhiteSpaces: [/  +/g, " "],
}

export function markdownToText(markdown?: string) {
  if (!markdown) {
    return markdown
  }
  return Object.values(MARKDOWN_SYNTAX).reduce(
    (text, [pattern, replacement]) => text.replaceAll(pattern, replacement),
    markdown,
  )
}

export function markdownToHtml(markdown?: string) {
  if (!markdown) {
    return markdown
  }
  return marked.parse(markdown)
}
