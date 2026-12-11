import { marked } from "marked"

export function markdownToText(markdown?: string) {
  if (!markdown) {
    return markdown
  }
  return (
    markdown
      // line breaks
      .replaceAll(/<br>/g, " ")
      // headers
      .replaceAll(/^#+ ?/gm, "")
      // lists
      .replaceAll(/^- /gm, "")
      // escaped white space
      .replaceAll(/&#x20;/g, " ")
      // underlines
      .replaceAll(/<\/?u>/g, "")
      // code block
      .replaceAll(/^```[a-zA-Z ]*\n/gm, "")
      // block quotes
      .replaceAll(/^>+ ?/gm, "")
      // bold and italics
      .replaceAll(/(?<!\\)[*_]/g, "")
      // images
      .replaceAll(/!\[(.*?)\]\(.*?\)/g, (_, imgAlt) => imgAlt)
      // links
      .replaceAll(/\[(.*?)\]\(.*?\)/g, (_, linkLabel) => linkLabel)
      // escape character '\'
      .replaceAll(/\\/g, "")
      // multi white spaces
      .replaceAll(/  +/g, " ")
  )
}

export function markdownToHtml(markdown?: string) {
  if (!markdown) {
    return markdown
  }
  return marked.parse(markdown)
}
